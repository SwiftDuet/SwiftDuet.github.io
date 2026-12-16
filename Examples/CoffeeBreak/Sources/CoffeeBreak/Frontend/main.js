import { CoffeeWindow } from "./CoffeeWindow.js"

const status = document.getElementById("status")

CoffeeWindow.listen("isOnBreak", isOnBreak => {
  status.textContent = isOnBreak ? "Enjoy your coffee." : "Time to work."
})
