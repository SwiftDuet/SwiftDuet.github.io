import Foundation
import SwiftDuet

@Exposed("Frontend/AlarmWindow.js")
final class AlarmWindow: Window {
    @Tell var isSet = false

    @Invocable func toggle() {
        isSet.toggle()
    }

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Alarm clock", size: Size(width: 320, height: 200))
    }
}
