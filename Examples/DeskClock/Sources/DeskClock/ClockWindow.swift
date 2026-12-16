import Foundation
import SwiftDuet

final class ClockWindow: Window {
    // MARK: The window

    init() {
        super.init(
            title: "Clock",
            size: Size(width: 220, height: 96),
            configuration: .tool
                .resizable(false)
                .appKit { $0.hidesOnDeactivate = false }
                .win32 { $0.extendedStyle.insert(.topmost) }
        )
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }
}
