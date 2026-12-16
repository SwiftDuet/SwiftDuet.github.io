import Foundation
import SwiftDuet

// MARK: The window

final class NoteWindow: Window {
    init() {
        super.init(
            title: "Sticky note",
            size: Size(width: 280, height: 280),
            position: .topRight,
            configuration: .normal
                .minimumSize(Size(width: 200, height: 160))
                .floating(true)
                .minimizable(false)
        )
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }
}
