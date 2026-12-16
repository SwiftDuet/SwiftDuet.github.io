import Foundation
import SwiftDuet

// MARK: The list

@Exposed final class ShoppingWindow: Window {
    @Tell var items: [String] = []

    @Invocable func add(_ item: String) {
        items.append(item)
    }

    // Returns how many items were removed
    @Invocable func clear() -> Int {
        let count = items.count
        items = []
        return count
    }

    // MARK: Sending it

    @Tell var isSending = false

    @Invocable func send() {
        isSending = true
        Task {
            try? await Task.sleep(for: .seconds(2))    // Simulate a slow network call
            isSending = false
        }
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Shopping list", size: Size(width: 320, height: 400))
    }
}
