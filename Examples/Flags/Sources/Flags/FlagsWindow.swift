import SwiftDuet

final class FlagsWindow: Window {
    override var page: any Page {
        FlagsPage()
    }

    init() {
        super.init(title: "Flags", size: Size(width: 480, height: 320))
    }
}
