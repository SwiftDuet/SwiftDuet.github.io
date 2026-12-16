import Foundation
import SwiftDuet

final class SiteWindow: Window {
    override var page: any Page {
        WebSitePage(url: URL(string: "https://www.swift.org")!)
    }

    init() {
        super.init(title: "Swift", size: Size(width: 960, height: 640))
    }
}
