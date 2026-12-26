import Foundation
import SwiftDuet

@Exposed("Frontend/NotebookWindow.js")
final class NotebookWindow: Window {
    @Tell var fileName: String = ""
    @Tell var content: String = ""

    // MARK: Opening a file

    func open(file url: URL) {
        fileName = url.lastPathComponent
        content = (try? String(contentsOf: url, encoding: .utf8)) ?? "This file can't be read."
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Notebook", size: Size(width: 460, height: 360))
    }
}
