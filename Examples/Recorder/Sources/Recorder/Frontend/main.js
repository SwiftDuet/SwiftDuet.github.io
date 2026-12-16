import { RecorderWindow } from "./RecorderWindow.js"

const time = document.getElementById("time")
const toggle = document.getElementById("toggle")

RecorderWindow.listen("seconds", seconds => {
  time.textContent = `${seconds} s`
})
RecorderWindow.listen("isRecording", isRecording => {
  toggle.textContent = isRecording ? "Stop" : "Record"
})
toggle.onclick = () => RecorderWindow.toggle()
