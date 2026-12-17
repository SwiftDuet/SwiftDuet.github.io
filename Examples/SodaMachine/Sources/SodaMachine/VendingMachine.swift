import Cassette
import SwiftDuet

// MARK: The machine

@Exposed("/FrontendSource/src/VendingMachine.ts")
final class VendingMachine: Window {
    override var page: any Page { CassettePage() }
    @Tell var credit = 0
    @Ask func wantsReceipt() async throws(AskError) -> Bool

    @Invocable func buy(soda: Soda) throws(PurchaseError) {
        guard credit >= price else { throw .notEnoughMoney }
        credit -= price
        Task { await offerReceipt(for: soda) }
    }
}
