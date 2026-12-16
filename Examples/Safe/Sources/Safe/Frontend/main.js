import { SafeWindow } from "./SafeWindow.js"

const [message, form, word, open, empty] =
  ["message", "form", "word", "open", "empty"].map(id => document.getElementById(id))

SafeWindow.listen("message", text => {
  message.textContent = text
})
form.onsubmit = event => {
  event.preventDefault()
  SafeWindow.keep(word.value)
  form.reset()
}
open.onclick = () => SafeWindow.open()
empty.onclick = () => SafeWindow.empty()
