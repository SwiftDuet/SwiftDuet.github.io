import Foundation
import SwiftDuet

@Exposed("Frontend/RadioWindow.js")
final class RadioWindow: Window {
    @Tell var isRecording = false

    private let radio = Radio()

    @Invocable func toggleRecording() {
        isRecording.toggle()
    }

    // MARK: On and off

    override func didAttach() {
        radio.turnOn()
    }

    override func didClose() {
        radio.turnOff()
    }

    // MARK: Closing

    override func shouldClose() async -> Bool {
        !isRecording
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Kitchen radio", size: Size(width: 320, height: 200))
    }
}
