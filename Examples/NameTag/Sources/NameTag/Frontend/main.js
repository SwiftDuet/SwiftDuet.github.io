import { NameTagWindow } from "./NameTagWindow.js"

const name = document.getElementById("name")
const version = document.getElementById("version")

NameTagWindow.listen("name", value => {
  name.textContent = value
})
NameTagWindow.listen("version", value => {
  version.textContent = `Version ${value}`
})
