import { TypewriterWindow } from "./TypewriterWindow.js"

const [paper, open, save] = ["paper", "open", "save"].map(id => document.getElementById(id))

TypewriterWindow.listen("text", text => {
  paper.value = text
})
open.onclick = () => TypewriterWindow.open()
save.onclick = () => TypewriterWindow.save(paper.value)
