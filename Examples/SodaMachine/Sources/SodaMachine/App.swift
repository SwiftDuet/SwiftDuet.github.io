import SwiftDuet

/// The application: it opens the window when it starts, and ends when the window closes.
@MainActor
final class AppDelegate: DesktopDelegate {
    let machine = VendingMachine(title: "Vending machine", size: Size(width: 540, height: 340))

    func didFinishLaunching() {
        Desktop.shared.attach(machine)
        Task { await takeCoins() }
    }

    /// The slot of the coins. It has no coins to take, so it pretends that someone puts in €1 every three seconds.
    private func takeCoins() async {
        while true {
            try? await Task.sleep(for: .seconds(3))
            if machine.credit < 9 { machine.credit += 1 }
        }
    }
}

@main
struct SodaMachine {
    @MainActor
    static func main() {
        Desktop.shared.delegate = AppDelegate()
        Desktop.shared.run()
    }
}
