import Cassette
import SwiftDuet

final class FortuneWindow: Window {
    override var page: any Page {
        CassettePage(embedded: "Main")
    }

    init() {
        super.init(title: "Fortune cookie", size: Size(width: 420, height: 220))
    }
}
