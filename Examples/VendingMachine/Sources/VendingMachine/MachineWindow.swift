import Foundation
import SwiftDuet

// MARK: The errors

enum PurchaseError: Error {
    case soldOut
    case notEnoughMoney
}

// MARK: The machine

@Exposed("Frontend/MachineWindow.js")
final class MachineWindow: Window {
    @Tell var credit = 0        // in cents
    @Tell var cans = 3

    @Invocable func insertCoin() {
        credit += 50
    }

    @Invocable func buy() throws(PurchaseError) {
        guard cans > 0 else { throw .soldOut }
        guard credit >= 120 else { throw .notEnoughMoney }
        credit -= 120
        cans -= 1
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Vending machine", size: Size(width: 320, height: 260))
    }
}
