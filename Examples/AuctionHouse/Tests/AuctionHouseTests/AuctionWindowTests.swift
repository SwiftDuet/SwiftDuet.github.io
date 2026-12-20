@testable import AuctionHouse
import SwiftDuetTesting
import Testing

@MainActor
struct AuctionWindowTests {
    // MARK: State and invocations

    @Test func placingBidsUpdatesStateAndHistory() throws {
        let window = AuctionWindow(lotTitle: "First-edition atlas", openingPrice: 100)
        let page = try TestPage(for: window)

        #expect(try page.state.highestBid == 100)
        #expect(try page.state.status == .open)

        let nextMinimum = try page.invoke.placeBid(amount: 150, bidder: "Ana")
        #expect(nextMinimum == 160)

        _ = try page.invoke.placeBid(amount: 220, bidder: "Bruno")

        #expect(try page.state.highestBidder == "Bruno")
        #expect(try page.history.highestBid == [100, 150, 220])
    }

    // MARK: Business errors

    @Test func bidBelowMinimumThrowsBeError() throws {
        let page = try TestPage(for: AuctionWindow(lotTitle: "Brass compass", openingPrice: 100))

        #expect(throws: BeError(type: "BidError", message: "Bid must be at least 110.")) {
            try page.invoke.placeBid(amount: 105, bidder: "Ana")
        }
        #expect(try page.state.highestBid == 100)
    }

    // MARK: Automatic answers

    @Test func confirmedHammerMarksLotAsSold() async throws {
        let page = try TestPage(for: AuctionWindow(lotTitle: "Pocket watch", openingPrice: 100))
        page.answer.confirmHammer { _, amount in
            amount >= 150
        }

        _ = try page.invoke.placeBid(amount: 180, bidder: "Clara")
        try page.invoke.callHammer()

        try await page.wait { try $0.status == .sold }
    }

    // MARK: Held questions and timeouts

    @Test func expiredConfirmationReopensBidding() async throws {
        let page = try TestPage(for: AuctionWindow(lotTitle: "Oil painting", openingPrice: 100))
        let confirmation = page.question.confirmHammer()

        _ = try page.invoke.placeBid(amount: 200, bidder: "Diogo")
        try page.invoke.callHammer()

        let details = try await confirmation.asked()
        #expect(details.bidder == "Diogo")
        #expect(details.amount == 200)
        #expect(try page.state.status == .awaitingConfirmation)

        confirmation.expire()

        try await page.wait { try $0.status == .open }
    }

    // MARK: Page reloads

    @Test func reloadingDuringConfirmationReopensBidding() async throws {
        let page = try TestPage(for: AuctionWindow(lotTitle: "Porcelain vase", openingPrice: 100))
        let confirmation = page.question.confirmHammer()

        _ = try page.invoke.placeBid(amount: 140, bidder: "Eva")
        try page.invoke.callHammer()
        try await confirmation.asked()

        page.reload()

        try await page.wait { try $0.status == .open }
        #expect(!confirmation.isPending)
    }
}
