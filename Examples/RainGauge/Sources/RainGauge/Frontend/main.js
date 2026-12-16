import { RainGaugeWindow } from "./RainGaugeWindow.js"

const [gauge, level, rain, empty] =
  ["gauge", "level", "rain", "empty"].map(id => document.getElementById(id))

RainGaugeWindow.listen("millimetres", millimetres => {
  gauge.value = millimetres
  level.textContent = `${millimetres} mm`
})
rain.onclick = () => RainGaugeWindow.rain()
empty.onclick = () => RainGaugeWindow.empty()
