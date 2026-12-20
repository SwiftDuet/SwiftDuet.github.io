import SwiftDuet

/// The application delegate: opens a single auction lot window on launch.
@MainActor
final class AppDelegate: DesktopDelegate {
    private var window: AuctionWindow?

    func didFinishLaunching() {
        let window = AuctionWindow(lotTitle: "First-edition atlas", openingPrice: 100)
        self.window = window
        Desktop.shared.attach(window)
    }
}

@main
struct AuctionHouse {
    @MainActor
    static func main() {
        Desktop.shared.delegate = AppDelegate()
        Desktop.shared.run()
    }
}
