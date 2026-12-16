import Foundation
import SwiftDuet

@Exposed("/FrontendSource/src/SkyWindow.js")
final class SkyWindow: Window {
    @Tell var stars = 3

    @Invocable func addStar() {
        stars += 1
    }

    // MARK: The page

    override var page: any Page {
        #if HotReloadable
            ExternalPage(url: URL(string: "http://localhost:5173/")!)
        #else
            LocalPage(index: Bundle.module.url(
                forResource: "index", withExtension: "html", subdirectory: "Frontend"
            )!)
        #endif
    }

    // MARK: The window

    init() {
        super.init(title: "Night sky", size: Size(width: 480, height: 320))
    }
}
