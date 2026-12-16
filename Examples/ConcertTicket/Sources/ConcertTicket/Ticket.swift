import Foundation

struct Ticket: Codable, Equatable {
    var artist: String
    var date: Date
    var zone: Zone
    var seat: Int?        // none on the floor
    var price: Int        // in cents
    var extras: [String]
}

enum Zone: String, Codable {
    case floor
    case balcony
}
