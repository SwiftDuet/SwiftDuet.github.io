import Foundation
import SDBundlerMailbox
import SwiftDuet

// MARK: The tag

@Exposed("Frontend/NameTagWindow.js")
final class NameTagWindow: Window {
    @Tell var name: String = AppIdentity.name
    @Tell var version: String = AppIdentity.version

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: AppIdentity.name, size: Size(width: 360, height: 240))
    }
}
