import Foundation
import SwiftDuet

// MARK: Errors

enum BidError: Error, LocalizedError {
    case auctionClosed
    case tooLow(minimum: Int)

    var errorDescription: String? {
        switch self {
        case .auctionClosed:
            "Bidding is not open right now."
        case let .tooLow(minimum):
            "Bid must be at least \(minimum)."
        }
    }
}

// MARK: The window

@Exposed
final class AuctionWindow: Window {
    enum Status: String, Codable {
        case open
        case awaitingConfirmation
        case sold
        case passed
    }

    static let minimumIncrement = 10

    @Tell var lotTitle: String
    @Tell var highestBid: Int
    @Tell var highestBidder: String? = nil
    @Tell var status: Status = .open

    override var page: any Page {
        LiteralPage(html: "<h1>\(lotTitle)</h1>")
    }

    init(lotTitle: String, openingPrice: Int) {
        self.lotTitle = lotTitle
        highestBid = openingPrice
        super.init(title: lotTitle, size: Size(width: 480, height: 320))
    }

    // MARK: Taking bids

    @Invocable
    func placeBid(amount: Int, bidder: String) throws -> Int {
        guard status == .open else {
            throw BidError.auctionClosed
        }
        let minimum = highestBid + Self.minimumIncrement
        guard amount >= minimum else {
            throw BidError.tooLow(minimum: minimum)
        }
        highestBid = amount
        highestBidder = bidder
        return amount + Self.minimumIncrement
    }

    // MARK: Calling the hammer

    @Ask(timeout: 15)
    func confirmHammer(bidder: String, amount: Int) async throws(AskError) -> Bool

    @Invocable
    func callHammer() {
        guard status == .open else {
            return
        }
        guard let winner = highestBidder else {
            status = .passed
            return
        }
        let winningBid = highestBid
        status = .awaitingConfirmation
        Task {
            do {
                let confirmed = try await confirmHammer(bidder: winner, amount: winningBid)
                status = confirmed ? .sold : .open
            }
            catch {
                status = .open
            }
        }
    }
}
