import { NightLightWindow } from "./NightLightWindow.js"

const slider = document.getElementById("slider")

NightLightWindow.listen("brightness", brightness => {
  slider.value = brightness
  document.body.style.opacity = 0.2 + 0.8 * brightness / 100
})
slider.onchange = () => NightLightWindow.setBrightness(slider.valueAsNumber)
