import { MachineWindow } from "./MachineWindow.js"

const [credit, coin, soda, display] =
  ["credit", "coin", "soda", "display"].map(id => document.getElementById(id))

MachineWindow.listen("credit", cents => {
  credit.textContent = `€${(cents / 100).toFixed(2)}`
})
coin.onclick = () => MachineWindow.insertCoin()

// MARK: Buying

soda.onclick = async () => {
  try {
    await MachineWindow.buy()
    display.textContent = "Here's your soda."
  } catch (error) {
    display.textContent = error.message === "notEnoughMoney"
      ? "Insert another coin."
      : "There's none left."
  }
}
