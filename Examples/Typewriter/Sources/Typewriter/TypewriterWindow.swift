import Foundation
import SwiftDuet

@Exposed("Frontend/TypewriterWindow.js")
final class TypewriterWindow: Window {
    // Sent each time, because the page may have changed its own copy
    @Tell(emit: .always) var text = ""

    private let textFiles = FileType("Text", extensions: ["txt", "md"])

    // MARK: Opening

    @Invocable func open() {
        Task {
            guard let file = await present(.openFile.types([textFiles])) else {
                return    // the user cancelled
            }
            do {
                text = try String(contentsOf: file, encoding: .utf8)
            } catch {
                await show(error)
            }
        }
    }

    // MARK: Saving

    @Invocable func save(_ text: String) {
        Task {
            let dialog = FileDialog.saveFile(name: "Poem.txt").types([textFiles])
            guard let file = await present(dialog) else { return }
            do {
                try Data(text.utf8).write(to: file)
            } catch {
                await show(error)
            }
        }
    }

    // MARK: Errors

    private func show(_ error: any Error) async {
        await present(.acknowledgement(title: "That didn't work", message: error.localizedDescription))
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Typewriter", size: Size(width: 520, height: 380))
    }
}
