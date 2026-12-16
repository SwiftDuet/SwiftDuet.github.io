import { TicketWindow } from "./TicketWindow.js"

const [artist, date, seat, price, zone] =
  ["artist", "date", "seat", "price", "zone"].map(id => document.getElementById(id))

// MARK: Showing the ticket

TicketWindow.listen("ticket", ticket => {
  artist.textContent = ticket.artist
  date.textContent = new Date(ticket.date).toLocaleString("en")
  seat.textContent = ticket.seat === undefined ? "Standing" : `Seat ${ticket.seat}`
  price.textContent = `€${(ticket.price / 100).toFixed(2)}`
  zone.value = ticket.zone
})

zone.onchange = () => TicketWindow.move(zone.value)
