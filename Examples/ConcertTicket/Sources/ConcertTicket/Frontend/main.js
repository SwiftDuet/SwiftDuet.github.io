import { TicketWindow } from "./TicketWindow.js"

const [artist, date, seat, gate, zone] =
  ["artist", "date", "seat", "gate", "zone"].map(id => document.getElementById(id))

// MARK: Showing the ticket

TicketWindow.listen("ticket", ticket => {
  artist.textContent = ticket.artist
  date.textContent = new Date(ticket.date).toLocaleString("en")
  seat.textContent = ticket.seat === undefined ? "Standing" : `Seat ${ticket.seat}`
  gate.textContent = `Gate ${ticket.gate}`
  zone.value = ticket.zone
})

zone.onchange = () => TicketWindow.move(zone.value)
