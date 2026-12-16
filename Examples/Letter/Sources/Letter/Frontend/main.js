import { LetterWindow } from "./LetterWindow.js"

const letter = document.getElementById("letter")
const dialog = document.getElementById("dialog")

// MARK: Answering

LetterWindow.answer("canDiscard", async () => {
  if (letter.value === "") return true

  dialog.returnValue = ""
  dialog.showModal()
  await new Promise(closed => { dialog.onclose = closed })
  return dialog.returnValue === "discard"
})
