import Foundation
import SwiftDuet

/// A window that accepts files and non-file images dropped on its page's drop zones.
final class InboxWindow: Window {
    // MARK: Enabling drop zones
    @Tell var items: [String] = []
    @Tell var preview: String?

    private var files: [URL] = []

    override var page: any Page {
        LocalPage(bundle: .module, directory: "Frontend")
    }

    init() {
        super.init(
            title: "Inbox",
            size: Size(width: 480, height: 420),
            configuration: .normal.acceptsFileDrops(true)
        )
    }

    // MARK: Dropped files
    override func didDropFiles(_ urls: [URL], on zone: String) {
        guard zone == "attachments" else { return }
        files.append(contentsOf: urls)
        items = urls.map { "\(zone): \($0.lastPathComponent)" } + items
    }

    // MARK: Dropped images
    override func didDropImage(_ data: Data, type: String, on zone: String) {
        guard zone == "images" else { return }
        items = ["\(zone): \(type) (\(data.count) bytes)"] + items
        preview = "data:\(type);base64,\(data.base64EncodedString())"
    }

    // MARK: Clearing
    @Invocable func clear() {
        files.removeAll()
        items = []
        preview = nil
    }
}
