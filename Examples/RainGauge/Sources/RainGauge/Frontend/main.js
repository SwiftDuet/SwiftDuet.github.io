import { RainGaugeWindow } from "./RainGaugeWindow.js"

const [gauge, level, rain, empty] =
  ["gauge", "level", "rain", "empty"].map(id => document.getElementById(id))

RainGaugeWindow.listen("millimeters", millimeters => {
  gauge.value = millimeters
  level.textContent = `${millimeters} mm`
})
rain.onclick = () => RainGaugeWindow.rain()
empty.onclick = () => RainGaugeWindow.empty()
