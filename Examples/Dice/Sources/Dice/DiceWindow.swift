import Foundation
import SwiftDuet

@Exposed("DiceWindow.js")
final class DiceWindow: Window {
    @Tell var value = 6

    @Invocable func roll() {
        value = Int.random(in: 1 ... 6)
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html")!)
    }

    // MARK: The window

    init() {
        super.init(title: "Dice", size: Size(width: 280, height: 220))
    }
}
