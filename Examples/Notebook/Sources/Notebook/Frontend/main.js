import { NotebookWindow } from "./NotebookWindow.js"

const name = document.getElementById("name")
const content = document.getElementById("content")

NotebookWindow.listen("fileName", value => {
  name.textContent = value
})

NotebookWindow.listen("content", value => {
  content.textContent = value
})
