import UIKit
import WebKit

/* The one screen of the app: a web view showing Estudiamos, plus the few things a web page can't do by itself on iPhone
   (saving files, opening other websites, question boxes, listening for Say it!). */
final class WebController: UIViewController, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler, WKDownloadDelegate {
    private var web: WKWebView!
    private var barIsDark = false
    private var saved: [ObjectIdentifier: URL] = [:]
    private let pc = PCLink()
    private lazy var store = Store { [weak self] full in self?.tell("__estStore", full) }
    private lazy var listener = Listener { [weak self] function, value in self?.tell(function, value) }

    /* Runs before the page. Say it! already knows how to talk to the Android app's recognizer, so the iPhone's answers to
       the same names. The last part reports the color of the top bar, so the strip behind the clock matches it. */
    private static let bridge = """
    window.IosApp = true;
    window.AndroidSpeech = {
      start(lang) { webkit.messageHandlers.ios.postMessage({ do: 'listen', lang: String(lang || '') }); },
      stop() { webkit.messageHandlers.ios.postMessage({ do: 'stop' }); }
    };
    (() => { let last = ''; const look = () => {
      if (!document.body) return;
      const hex = getComputedStyle(document.body).getPropertyValue('--bg').trim();      // the page's color, like #f5f4f0
      const c = /^#[0-9a-f]{6}$/i.test(hex) ? [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(',') : '';
      if (c && c !== last) { last = c; webkit.messageHandlers.ios.postMessage({ do: 'color', color: c }); }
    }; addEventListener('load', look); setInterval(look, 1000); })();
    """

    override var preferredStatusBarStyle: UIStatusBarStyle { barIsDark ? .lightContent : .darkContent }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(named: "Paper")      // the app's own background until the page is there, not a white flash
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(AppFiles(), forURLScheme: AppFiles.scheme)
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []
        config.userContentController.addUserScript(WKUserScript(source: WebController.bridge, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        config.userContentController.add(self, name: "ios")
        pc.host = self
        config.userContentController.addScriptMessageHandler(pc, contentWorld: .page, name: "pc")
        config.userContentController.addScriptMessageHandler(store, contentWorld: .page, name: "store")
        web = WKWebView(frame: .zero, configuration: config)
        web.navigationDelegate = self
        web.uiDelegate = self
        web.allowsLinkPreview = false
        web.isOpaque = false
        web.backgroundColor = .clear
        web.scrollView.contentInsetAdjustmentBehavior = .never      // the page leaves room for the home bar itself
        web.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(web)
        NSLayoutConstraint.activate([
            web.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor),
            web.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            web.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            web.trailingAnchor.constraint(equalTo: view.trailingAnchor),
        ])
        web.load(URLRequest(url: AppFiles.home))
    }

    // MARK: talking with the page

    private func tell(_ function: String, _ value: Any) {
        guard let data = try? JSONSerialization.data(withJSONObject: value, options: .fragmentsAllowed), let json = String(data: data, encoding: .utf8) else { return }
        web.evaluateJavaScript("window.\(function) && window.\(function)(\(json)); null", completionHandler: nil)
    }

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.frameInfo.isMainFrame, message.frameInfo.securityOrigin.protocol == AppFiles.scheme,
              let body = message.body as? [String: Any] else { return }
        switch body["do"] as? String {
        case "listen": listener.start(body["lang"] as? String ?? "")
        case "stop": listener.stop()
        case "color": paintBar(body["color"] as? String ?? "")
        default: break
        }
    }

    private func paintBar(_ css: String) {
        let n = css.components(separatedBy: CharacterSet(charactersIn: "0123456789.").inverted).compactMap { Double($0) }
        guard n.count >= 3 else { return }
        view.backgroundColor = UIColor(red: n[0] / 255, green: n[1] / 255, blue: n[2] / 255, alpha: 1)
        barIsDark = n[0] * 0.299 + n[1] * 0.587 + n[2] * 0.114 < 140
        setNeedsStatusBarAppearanceUpdate()
    }

    // MARK: pages, links and saved files

    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let url = action.request.url else { return decisionHandler(.cancel) }
        if action.shouldPerformDownload { return decisionHandler(.download) }
        if action.targetFrame?.isMainFrame == false { return decisionHandler(.allow) }
        if url.scheme == AppFiles.scheme && action.targetFrame != nil { return decisionHandler(.allow) }
        openOutside(url)
        decisionHandler(.cancel)
    }

    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration, for action: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = action.request.url { openOutside(url) }
        return nil
    }

    /// Other websites open in the phone's own browser
    private func openOutside(_ url: URL) {
        if ["https", "http", "mailto"].contains(url.scheme?.lowercased() ?? "") { UIApplication.shared.open(url) }
    }

    func webView(_ webView: WKWebView, navigationAction: WKNavigationAction, didBecome download: WKDownload) { download.delegate = self }
    func webView(_ webView: WKWebView, navigationResponse: WKNavigationResponse, didBecome download: WKDownload) { download.delegate = self }

    func download(_ download: WKDownload, decideDestinationUsing response: URLResponse, suggestedFilename: String, completionHandler: @escaping (URL?) -> Void) {
        let folder = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString, isDirectory: true)
        do { try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true) } catch { return completionHandler(nil) }
        let name = suggestedFilename.replacingOccurrences(of: "/", with: "-")
        let file = folder.appendingPathComponent(name.isEmpty ? "Estudiamos file" : name)
        saved[ObjectIdentifier(download)] = file
        completionHandler(file)
    }

    /// Backups and exports: ask where to put the file (Files, AirDrop, Mail…)
    func downloadDidFinish(_ download: WKDownload) {
        guard let file = saved.removeValue(forKey: ObjectIdentifier(download)) else { return }
        let sheet = UIActivityViewController(activityItems: [file], applicationActivities: nil)
        sheet.popoverPresentationController?.sourceView = view
        sheet.popoverPresentationController?.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.midY, width: 1, height: 1)
        sheet.popoverPresentationController?.permittedArrowDirections = []
        sheet.completionWithItemsHandler = { _, _, _, _ in try? FileManager.default.removeItem(at: file.deletingLastPathComponent()) }
        present(sheet, animated: true)
    }

    func download(_ download: WKDownload, didFailWithError error: Error, resumeData: Data?) {
        saved[ObjectIdentifier(download)] = nil
        let box = UIAlertController(title: "The file couldn’t be saved", message: error.localizedDescription, preferredStyle: .alert)
        box.addAction(UIAlertAction(title: "OK", style: .default))
        present(box, animated: true)
    }

    /// iOS can close the page to free memory while the app is in the background: open it again instead of showing a blank screen
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { webView.load(URLRequest(url: AppFiles.home)) }

    // MARK: question boxes and the microphone

    private func ask(_ message: String, _ setUp: (UIAlertController) -> Void, otherwise: () -> Void) {
        guard presentedViewController == nil else { return otherwise() }     // only one box can be open
        let box = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        setUp(box)
        present(box, animated: true)
    }

    func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
        ask(message, { $0.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler() }) }, otherwise: completionHandler)
    }

    func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
        ask(message, {
            $0.addAction(UIAlertAction(title: "Cancel", style: .cancel) { _ in completionHandler(false) })
            $0.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler(true) })
        }, otherwise: { completionHandler(false) })
    }

    func webView(_ webView: WKWebView, runJavaScriptTextInputPanelWithPrompt prompt: String, defaultText: String?, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (String?) -> Void) {
        ask(prompt, { box in
            box.addTextField { $0.text = defaultText }
            box.addAction(UIAlertAction(title: "Cancel", style: .cancel) { _ in completionHandler(nil) })
            box.addAction(UIAlertAction(title: "OK", style: .default) { [weak box] _ in completionHandler(box?.textFields?.first?.text ?? "") })
        }, otherwise: { completionHandler(nil) })
    }

    func webView(_ webView: WKWebView, requestMediaCapturePermissionFor origin: WKSecurityOrigin, initiatedByFrame frame: WKFrameInfo, type: WKMediaCaptureType, decisionHandler: @escaping (WKPermissionDecision) -> Void) {
        decisionHandler(origin.protocol == AppFiles.scheme ? .grant : .deny)      // iOS still asks the person the first time
    }

    // MARK: automatic checks (test builds only)

    #if DEBUG
    private var tested = false
    /// The build on GitHub starts the app with a script in EST_JS; what it returns is written to Documents/test.json
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        guard !tested, let script = ProcessInfo.processInfo.environment["EST_JS"] else { return }
        tested = true
        webView.callAsyncJavaScript(script, arguments: [:], in: nil, in: .page) { result in
            var out: Any
            switch result {
            case .success(let value): out = value
            case .failure(let error): out = ["error": String(describing: error)]
            }
            if !JSONSerialization.isValidJSONObject(out) { out = ["value": String(describing: out)] }
            let file = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0].appendingPathComponent("test.json")
            try? JSONSerialization.data(withJSONObject: out, options: [.prettyPrinted, .sortedKeys]).write(to: file)
        }
    }
    #endif
}
