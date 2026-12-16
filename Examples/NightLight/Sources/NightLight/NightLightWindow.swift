import Foundation
import SwiftDuet

// MARK: The light

@Exposed("Frontend/NightLightWindow.js")
final class NightLightWindow: Window {
    @Tell var brightness = 50

    init() {
        super.init(title: "Night light", size: Size(width: 360, height: 240))
        if let saved = Desktop.shared.userSettings["brightness"]?.int {
            brightness = saved
        }
    }

    @Invocable func setBrightness(_ value: Int) {
        brightness = value
        Desktop.shared.userSettings["brightness"] = .int(value)
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }
}
