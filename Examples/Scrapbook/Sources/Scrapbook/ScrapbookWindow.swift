import Foundation
import SwiftDuet

// MARK: The scrap

struct Scrap: Codable, Equatable {
    var text: String?
    var picture: Data?
}

@Exposed("Frontend/ScrapbookWindow.js")
final class ScrapbookWindow: Window {
    @Tell var scrap = Scrap(text: "Paste something here")

    // MARK: Pasting

    @Invocable func paste() {
        Task {
            if let files = await Clipboard.shared.fileURLs() {
                let names = files.map(\.lastPathComponent)
                scrap = Scrap(text: names.joined(separator: ", "))
            } else if let picture = await Clipboard.shared.pngImage() {
                scrap = Scrap(picture: picture)
            } else if let text = await Clipboard.shared.text() {
                scrap = Scrap(text: text)
            }
        }
    }

    // MARK: Copying

    @Invocable func copy() {
        if let picture = scrap.picture {
            Clipboard.shared.setPNGImage(picture)
        } else if let text = scrap.text {
            Clipboard.shared.setText(text)
        }
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Scrapbook", size: Size(width: 440, height: 340))
    }
}
