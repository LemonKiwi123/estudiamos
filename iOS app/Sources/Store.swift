import StoreKit
import WebKit

/* The one-time "full version" purchase (iphone.js shows it): the page asks for the price, to buy, or to restore.
   Apple keeps the record of who bought it, so it also works on the person's other iPhones and iPads. */
@MainActor
final class Store: NSObject, WKScriptMessageHandlerWithReply {
    static let product = "com.lemonkiwi.estudiamos.full"      // the same name as in App Store Connect
    private let changed: (Bool) -> Void
    private var updates: Task<Void, Never>?

    init(changed: @escaping (Bool) -> Void) {
        self.changed = changed
        super.init()
        // approved later by a parent, bought on another device, or refunded
        updates = Task { [weak self] in
            for await update in Transaction.updates {
                if case .verified(let transaction) = update { await transaction.finish() }
                let full = await Store.owned()
                self?.changed(full)
            }
        }
    }

    deinit { updates?.cancel() }

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage, replyHandler: @escaping (Any?, String?) -> Void) {
        guard message.frameInfo.isMainFrame, message.frameInfo.securityOrigin.protocol == AppFiles.scheme,
              let ask = message.body as? [String: Any], let what = ask["do"] as? String else { return replyHandler(nil, "Not allowed") }
        Task {
            do {
                switch what {
                case "status":
                    let full = await Store.owned()
                    let price = (try? await Product.products(for: [Store.product]))?.first?.displayPrice ?? ""
                    replyHandler(["full": full, "price": price], nil)
                case "buy":
                    let state = try await self.buy()
                    replyHandler(["full": await Store.owned(), "state": state], nil)
                case "restore":
                    try await AppStore.sync()
                    replyHandler(["full": await Store.owned(), "state": "none"], nil)
                default: replyHandler(nil, "Unknown request")
                }
            } catch StoreKitError.userCancelled {
                replyHandler(["full": await Store.owned(), "state": "cancelled"], nil)
            } catch { replyHandler(nil, error.localizedDescription) }
        }
    }

    private func buy() async throws -> String {
        guard let product = try await Product.products(for: [Store.product]).first else { throw StoreKitError.unknown }
        switch try await product.purchase() {
        case .success(let result):
            guard case .verified(let transaction) = result else { throw StoreKitError.unknown }
            await transaction.finish()
            return "bought"
        case .pending: return "pending"
        case .userCancelled: return "cancelled"
        @unknown default: return "cancelled"
        }
    }

    /// Bought and not refunded. iOS remembers this, so it also works with no connection.
    private static func owned() async -> Bool {
        for await entitlement in Transaction.currentEntitlements {
            if case .verified(let transaction) = entitlement, transaction.productID == product, transaction.revocationDate == nil { return true }
        }
        return false
    }
}
