import Foundation
import SwiftDuet

// MARK: The timer

@Exposed final class TimerWindow: Window {
    @Tell var secondsLeft = 180

    // Start the countdown once the window is attached
    override func didAttach() {
        Task {
            while secondsLeft > 0 {
                try? await Task.sleep(for: .seconds(1))
                secondsLeft -= 1
            }
        }
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Tea timer", size: Size(width: 320, height: 200))
    }
}
