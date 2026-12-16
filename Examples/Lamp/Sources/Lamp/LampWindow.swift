import Foundation
import SwiftDuet

// MARK: The lamp

@Exposed final class LampWindow: Window {
    // The state: the page can read it
    @Tell var isOn = false

    // A request that the page can make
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
