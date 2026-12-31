import Foundation
import SwiftDuet

@Exposed("Frontend/TubeWindow.js")
final class TubeWindow: Window {
    @Tell var color: String

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init(color: String) {
        self.color = color
        super.init(title: color, size: Size(width: 160, height: 160), configuration: .tool)
    }
}
