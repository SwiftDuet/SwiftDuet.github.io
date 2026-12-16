import { TubeWindow } from "./TubeWindow.js"

TubeWindow.listen("colour", colour => {
  document.body.style.background = colour
})
