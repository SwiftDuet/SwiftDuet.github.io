import Foundation
import SwiftDuet

@Exposed("Frontend/SafeWindow.js")
final class SafeWindow: Window {
    @Tell var message = "What's your secret word?"

    // MARK: Keeping

    @Invocable func keep(_ word: String) {
        Task {
            do {
                try await Desktop.shared.secrets.set(word, for: "word")
                message = "It's in the safe."
            } catch {
                message = "\(error)"
            }
        }
    }

    // MARK: Reading

    @Invocable func open() {
        Task {
            do {
                let word = try await Desktop.shared.secrets.string(for: "word")
                message = word ?? "The safe is empty."
            } catch {
                message = "\(error)"
            }
        }
    }

    // MARK: Removing

    @Invocable func empty() {
        Task {
            do {
                try await Desktop.shared.secrets.remove("word")
                message = "The safe is empty."
            } catch {
                message = "\(error)"
            }
        }
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Safe", size: Size(width: 400, height: 260))
    }
}
