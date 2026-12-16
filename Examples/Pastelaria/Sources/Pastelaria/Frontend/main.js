import { PastelariaWindow } from "./PastelariaWindow.js"

const cakes = document.getElementById("cakes")
const offer = document.getElementById("offer")

PastelariaWindow.listen("cakes", count => {
  cakes.textContent = `Pastéis de nata: ${count}`
})
offer.onclick = () => PastelariaWindow.offer()
