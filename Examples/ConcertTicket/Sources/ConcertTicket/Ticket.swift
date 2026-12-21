import Foundation

struct Ticket: Codable, Equatable {
    var artist: String
    var date: Date
    var zone: Zone
    var seat: Int?    // none on the floor
    var gate: Int
    var extras: [String]
    var status: Status
}

enum Zone: String, Codable {
    case floor
    case balcony
}

/// What has happened to the ticket. Each case carries what that case needs.
enum Status: Codable, Equatable {
    case valid
    case scanned(gate: Int)
    case refunded(cents: Int)
}
