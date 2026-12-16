import { PostboxWindow } from "./PostboxWindow.js"

const list = document.getElementById("letters")

PostboxWindow.listen("letters", letters => {
  list.replaceChildren(...letters.map(letter => {
    const line = document.createElement("li")
    line.textContent = letter
    return line
  }))
})
