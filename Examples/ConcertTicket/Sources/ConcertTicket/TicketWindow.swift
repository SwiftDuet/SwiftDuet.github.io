import Foundation
import SwiftDuet

// MARK: The window

@Exposed("Frontend/TicketWindow.js")
final class TicketWindow: Window {
    @Tell var ticket = Ticket(
        artist: "The Paper Boats",
        date: try! Date("2027-05-08T20:00:00Z", strategy: .iso8601),
        zone: .floor,
        price: 3500,
        extras: ["Programme"]
    )

    @Invocable func move(to zone: Zone) {
        var changed = ticket
        changed.zone = zone
        changed.seat = zone == .balcony ? 12 : nil
        ticket = changed
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Ticket", size: Size(width: 380, height: 300))
    }
}
