import Foundation
import SwiftDuet

@Exposed("Frontend/MoonWindow.js")
final class MoonWindow: Window {
    // MARK: The window

    init() {
        super.init(
            title: "Moon",
            size: Size(width: 240, height: 240),
            configuration: .normal.frameless(true).resizable(false)
        )
    }

    // MARK: The shape

    override func shape(for size: Size) -> WindowShape {
        .path(ShapePath { path in
            path.addEllipse(in: Rect(x: 0, y: 0, width: size.width, height: size.height))
        })
    }

    // MARK: Closing

    @Invocable func leave() {
        close()
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }
}
