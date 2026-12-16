import Foundation
import SwiftDuet

// MARK: The letter

@Exposed("Frontend/LetterWindow.js")
final class LetterWindow: Window {
    // Disable the timeout because waiting on a human takes an unpredictable amount of time
    @Ask(timeout: nil) func canDiscard() async throws(AskError) -> Bool

    override func shouldClose() async -> Bool {
        do {
            return try await canDiscard()
        } catch {
            return true    // If the page cannot respond, allow the window to close
        }
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Letter", size: Size(width: 480, height: 360))
    }
}
