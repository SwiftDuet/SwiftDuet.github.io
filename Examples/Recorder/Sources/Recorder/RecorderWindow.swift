import Foundation
import SwiftDuet

// MARK: The recorder

@Exposed("Frontend/RecorderWindow.js")
final class RecorderWindow: Window {
    @Tell var isRecording = false
    @Tell var seconds = 0

    private var clock: Task<Void, any Error>?

    @Invocable func toggle() {
        isRecording.toggle()
    }

    // MARK: The lifecycle

    // The window exists: start the clock
    override func didAttach() {
        clock = Task {
            while true {
                try await Task.sleep(for: .seconds(1))
                if isRecording { seconds += 1 }
            }
        }
    }

    // The user wants to close it: not while it records
    override func shouldClose() async -> Bool {
        !isRecording
    }

    // The window is gone: stop the clock
    override func didClose() {
        clock?.cancel()
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Recorder", size: Size(width: 320, height: 200))
    }
}
