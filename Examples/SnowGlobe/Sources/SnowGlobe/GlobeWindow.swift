import Foundation
import SwiftDuet

final class GlobeWindow: Window {
    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Snow Globe", size: Size(width: 320, height: 380))
    }
}
