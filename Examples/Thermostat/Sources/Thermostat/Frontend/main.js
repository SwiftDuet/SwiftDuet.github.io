import { ThermostatWindow } from "./ThermostatWindow.js"

const output = document.getElementById("output")
const slider = document.getElementById("slider")

ThermostatWindow.listen("target", target => {
  output.textContent = `${target} °C`
  slider.value = target
})

slider.oninput = () => ThermostatWindow.setTarget(slider.valueAsNumber)
