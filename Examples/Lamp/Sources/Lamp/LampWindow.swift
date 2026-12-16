import Foundation
import SwiftDuet

// MARK: The lamp

@Exposed final class LampWindow: Window {
    // State published to the page (read-only on the frontend)
    @Tell var isOn = false

    // Method the page can invoke to request a change
    @Invocable func toggle() {
        isOn.toggle()
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Lamp", size: Size(width: 320, height: 360))
    }
}
