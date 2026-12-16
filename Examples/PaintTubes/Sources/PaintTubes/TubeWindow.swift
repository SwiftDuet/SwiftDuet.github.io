import Foundation
import SwiftDuet

@Exposed("Frontend/TubeWindow.js")
final class TubeWindow: Window {
    @Tell var colour: String

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init(colour: String) {
        self.colour = colour
        super.init(title: colour, size: Size(width: 160, height: 160), configuration: .tool)
    }
}
