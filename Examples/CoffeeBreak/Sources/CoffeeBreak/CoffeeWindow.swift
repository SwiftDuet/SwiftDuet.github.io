import Foundation
import SwiftDuet

/// The window under the icon.
@Exposed("Frontend/CoffeeWindow.js")
final class CoffeeWindow: Window {
    @Tell var isOnBreak = false

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Coffee break", size: Size(width: 240, height: 120))
    }
}
