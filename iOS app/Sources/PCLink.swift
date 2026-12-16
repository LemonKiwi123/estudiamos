import AVFoundation
import UIKit
import WebKit

/* Talks to Estudiamos on the person's own PC for the page (syncAppFetch in sync.js): the page asks, this sends the request
   and gives back the answer. Only addresses under /api/ can be asked for, and only by the app's own pages. */
final class PCLink: NSObject, WKScriptMessageHandlerWithReply, URLSessionTaskDelegate {
    weak var host: UIViewController?

    private static func settings(patient: Bool) -> URLSessionConfiguration {
        let c = URLSessionConfiguration.ephemeral
        c.urlCache = nil
        c.httpShouldSetCookies = false
        // the first time, iPhone asks whether the app may use the local network: wait for that answer instead of giving up
        c.waitsForConnectivity = patient
        c.timeoutIntervalForResource = patient ? 30 : 120
        return c
    }
    private lazy var quick = URLSession(configuration: PCLink.settings(patient: false), delegate: self, delegateQueue: .main)
    private lazy var patient = URLSession(configuration: PCLink.settings(patient: true), delegate: self, delegateQueue: .main)

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage, replyHandler: @escaping (Any?, String?) -> Void) {
        guard message.frameInfo.isMainFrame, message.frameInfo.securityOrigin.protocol == AppFiles.scheme,
              let ask = message.body as? [String: Any] else { return replyHandler(nil, "Not allowed") }
        switch ask["do"] as? String {
        case "fetch": fetch(ask, replyHandler)
        case "scan": scan(replyHandler)
        default: replyHandler(nil, "Unknown request")
        }
    }

    private func fetch(_ ask: [String: Any], _ reply: @escaping (Any?, String?) -> Void) {
        guard let base = ask["base"] as? String, let path = ask["path"] as? String, path.hasPrefix("/api/"),
              let url = URL(string: base + path), ["http", "https"].contains(url.scheme ?? ""), url.host != nil else { return reply(nil, "Bad address") }
        var request = URLRequest(url: url)
        request.httpMethod = ask["method"] as? String ?? "GET"
        request.timeoutInterval = ask["seconds"] as? Double ?? 15
        for (name, value) in ask["headers"] as? [String: String] ?? [:] { request.setValue(value, forHTTPHeaderField: name) }
        if let text = ask["text"] as? String { request.httpBody = Data(text.utf8) }
        if let data = ask["data"] as? String { request.httpBody = Data(base64Encoded: data) }

        // leaving the app sends the last changes: ask for the few seconds that takes
        var time = UIBackgroundTaskIdentifier.invalid
        let done: () -> Void = { if time != .invalid { UIApplication.shared.endBackgroundTask(time); time = .invalid } }
        time = UIApplication.shared.beginBackgroundTask(expirationHandler: done)
        let session = ask["patient"] as? Bool == true ? patient : quick
        session.dataTask(with: request) { data, response, error in
            defer { done() }
            guard let response = response as? HTTPURLResponse, let data = data else { return reply(nil, error?.localizedDescription ?? "No answer") }
            let type = response.value(forHTTPHeaderField: "Content-Type") ?? ""
            var answer: [String: Any] = ["status": response.statusCode, "type": type]
            if type.hasPrefix("application/json") { answer["text"] = String(decoding: data, as: UTF8.self) } else { answer["data"] = data.base64EncodedString() }
            reply(answer, nil)
        }.resume()
    }

    /// The PC never sends the app somewhere else, and the device's key must not follow along to another address
    func urlSession(_ session: URLSession, task: URLSessionTask, willPerformHTTPRedirection response: HTTPURLResponse, newRequest: URLRequest, completionHandler: @escaping (URLRequest?) -> Void) {
        completionHandler(nil)
    }

    private func scan(_ reply: @escaping (Any?, String?) -> Void) {
        let no = "Estudiamos can’t use the camera. Allow it in iPhone Settings → Apps → Estudiamos, or type the address and code."
        guard let camera = AVCaptureDevice.default(for: .video) else { return reply(nil, "There is no camera here. Type the address and code instead.") }
        AVCaptureDevice.requestAccess(for: .video) { ok in
            DispatchQueue.main.async {
                guard ok, let input = try? AVCaptureDeviceInput(device: camera) else { return reply(nil, no) }
                guard let host = self.host, host.presentedViewController == nil else { return reply(nil, "Another window is open.") }
                host.present(CodeScanner(input) { text in reply(text.map { $0 as Any } ?? NSNull(), nil) }, animated: true)
            }
        }
    }
}

/* The camera picture with a Cancel button. Gives back the text of the first QR code it sees, or nil when closed. */
final class CodeScanner: UIViewController, AVCaptureMetadataOutputObjectsDelegate, UIAdaptivePresentationControllerDelegate {
    private let session = AVCaptureSession()
    private let picture: AVCaptureVideoPreviewLayer
    private var answer: ((String?) -> Void)?

    init(_ input: AVCaptureDeviceInput, answer: @escaping (String?) -> Void) {
        picture = AVCaptureVideoPreviewLayer(session: session)
        self.answer = answer
        super.init(nibName: nil, bundle: nil)
        let output = AVCaptureMetadataOutput()
        if session.canAddInput(input) { session.addInput(input) }
        if session.canAddOutput(output) { session.addOutput(output) }
        output.setMetadataObjectsDelegate(self, queue: .main)
        if output.availableMetadataObjectTypes.contains(.qr) { output.metadataObjectTypes = [.qr] }
    }

    required init?(coder: NSCoder) { fatalError("not used") }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .black
        presentationController?.delegate = self
        picture.videoGravity = .resizeAspectFill
        view.layer.addSublayer(picture)
        let label = UILabel()
        label.text = "Point the camera at the QR code on your PC"
        label.textColor = .white
        label.numberOfLines = 0
        label.textAlignment = .center
        label.font = .preferredFont(forTextStyle: .headline)
        let cancel = UIButton(type: .system, primaryAction: UIAction(title: "Cancel") { [weak self] _ in self?.finish(nil) })
        cancel.titleLabel?.font = .preferredFont(forTextStyle: .headline)
        cancel.tintColor = .white
        for v in [label, cancel] { v.translatesAutoresizingMaskIntoConstraints = false; view.addSubview(v) }
        NSLayoutConstraint.activate([
            label.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor, constant: 24),
            label.leadingAnchor.constraint(equalTo: view.leadingAnchor, constant: 24),
            label.trailingAnchor.constraint(equalTo: view.trailingAnchor, constant: -24),
            cancel.bottomAnchor.constraint(equalTo: view.safeAreaLayoutGuide.bottomAnchor, constant: -24),
            cancel.centerXAnchor.constraint(equalTo: view.centerXAnchor),
        ])
        let session = self.session
        DispatchQueue.global(qos: .userInitiated).async { session.startRunning() }
    }

    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        picture.frame = view.bounds
        if let way = view.window?.windowScene?.interfaceOrientation, let line = picture.connection, line.isVideoOrientationSupported {
            line.videoOrientation = AVCaptureVideoOrientation(rawValue: way.rawValue) ?? .portrait
        }
    }

    func metadataOutput(_ output: AVCaptureMetadataOutput, didOutput objects: [AVMetadataObject], from connection: AVCaptureConnection) {
        if let text = (objects.first as? AVMetadataMachineReadableCodeObject)?.stringValue { finish(text) }
    }

    func presentationControllerDidDismiss(_ presentationController: UIPresentationController) { finish(nil, closed: true) }

    private func finish(_ text: String?, closed: Bool = false) {
        guard let answer = answer else { return }
        self.answer = nil
        let session = self.session
        DispatchQueue.global(qos: .userInitiated).async { session.stopRunning() }
        if closed { answer(text) } else { dismiss(animated: true) { answer(text) } }
    }
}
