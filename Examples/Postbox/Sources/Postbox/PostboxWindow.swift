import Foundation
import SwiftDuet

@Exposed("Frontend/PostboxWindow.js")
final class PostboxWindow: Window {
    @Tell var letters: [String] = []

    // MARK: A letter

    func receive(_ url: URL) {
        if url.isFileURL {
            let text = try? String(contentsOf: url, encoding: .utf8)
            letters.append(text ?? "This letter can't be read.")
        } else {
            // postbox://letter?text=Hello
            let query = URLComponents(url: url, resolvingAgainstBaseURL: false)?.queryItems
            letters.append(query?.first { $0.name == "text" }?.value ?? "An empty letter.")
        }
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Postbox", size: Size(width: 420, height: 320))
    }
}
