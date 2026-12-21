import { TicketWindow } from "./TicketWindow.js"

const [artist, date, seat, gate, status, zone, scan, refund] =
  ["artist", "date", "seat", "gate", "status", "zone", "scan", "refund"].map(id => document.getElementById(id))

// MARK: Telling the cases apart

function describe(status) {
  if ("scanned" in status) return `Scanned at gate ${status.scanned.gate}`
  if ("refunded" in status) return `Refunded ${(status.refunded.cents / 100).toFixed(2)}`
  return "Valid"
}

// MARK: Showing the ticket

TicketWindow.listen("ticket", ticket => {
  artist.textContent = ticket.artist
  date.textContent = new Date(ticket.date).toLocaleString("en")
  seat.textContent = ticket.seat === undefined ? "Standing" : `Seat ${ticket.seat}`
  gate.textContent = `Gate ${ticket.gate}`
  status.textContent = describe(ticket.status)
  zone.value = ticket.zone
})

zone.onchange = () => TicketWindow.move(zone.value)
scan.onclick = () => TicketWindow.scan()
refund.onclick = () => TicketWindow.refund()
