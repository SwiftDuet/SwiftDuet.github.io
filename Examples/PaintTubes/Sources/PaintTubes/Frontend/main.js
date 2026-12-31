import { TubeWindow } from "./TubeWindow.js"

TubeWindow.listen("color", color => {
  document.body.style.background = color
})
