import { DiceWindow } from "./DiceWindow.js"

const output = document.getElementById("value")
const roll = document.getElementById("roll")

DiceWindow.listen("value", value => {
  output.textContent = value
})
roll.onclick = () => DiceWindow.roll()
