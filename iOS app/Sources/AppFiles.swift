import Foundation
import WebKit

/* Serves the web app that ships inside the iPhone app. Pages come from estudiamos://app/ (not file://), so saving
   (IndexedDB), fetch and workers behave as they do on a website. Nothing outside the www folder can be read. */
final class AppFiles: NSObject, WKURLSchemeHandler {
    static let scheme = "estudiamos"
    static let host = "app"
    static let home = URL(string: "estudiamos://app/index.html")!

    private let root = Bundle.main.resourceURL!.appendingPathComponent("www", isDirectory: true).standardizedFileURL
    private static let types: [String: String] = [
        "html": "text/html; charset=utf-8", "js": "text/javascript; charset=utf-8", "css": "text/css; charset=utf-8",
        "json": "application/json; charset=utf-8", "webmanifest": "application/manifest+json", "txt": "text/plain; charset=utf-8",
        "md": "text/plain; charset=utf-8", "png": "image/png", "jpg": "image/jpeg", "svg": "image/svg+xml", "ico": "image/x-icon",
        "wasm": "application/wasm", "mp3": "audio/mpeg", "wav": "audio/wav",
    ]

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url else { return task.didFailWithError(URLError(.badURL)) }
        let name = url.path.isEmpty || url.path == "/" ? "index.html" : String(url.path.dropFirst())
        let file = root.appendingPathComponent(name).standardizedFileURL
        let inside = url.host == AppFiles.host && file.path.hasPrefix(root.path + "/")
        let data = inside ? try? Data(contentsOf: file, options: .mappedIfSafe) : nil
        let headers = [
            "Content-Type": data == nil ? "text/plain" : AppFiles.types[file.pathExtension.lowercased()] ?? "application/octet-stream",
            "Content-Length": String(data?.count ?? 0), "Cache-Control": "no-cache",
        ]
        task.didReceive(HTTPURLResponse(url: url, statusCode: data == nil ? 404 : 200, httpVersion: "HTTP/1.1", headerFields: headers)!)
        task.didReceive(data ?? Data())
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}   // every answer is sent in one go, so there is nothing to stop
}
