/// What the machine sells.
enum Soda: String, Codable {
    case cola, lemon, orange
}

/// Why the machine refuses an order.
enum PurchaseError: Error {
    case notEnoughMoney
}

extension VendingMachine {
    /// What every soda costs, in euros.
    var price: Int { 2 }

    /// Prints a receipt, if the customer wants one. Without an answer in ten seconds, there's none.
    func offerReceipt(for soda: Soda) async {
        if (try? await wantsReceipt()) == true {
            print("Receipt: \(soda.rawValue), €\(price)")
        }
    }
}
