import Foundation
import SwiftDuet

// MARK: The window

final class NoticeWindow: Window {
    init() {
        super.init(title: "Notice board", size: Size(width: 420, height: 280))
        contentSecurityPolicy = """
        default-src 'self'; object-src 'none'; base-uri 'self'
        """
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }
}
