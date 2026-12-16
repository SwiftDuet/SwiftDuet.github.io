import { RadioWindow } from "./RadioWindow.js"

const status = document.getElementById("status")
const record = document.getElementById("record")

RadioWindow.listen("isRecording", isRecording => {
  status.textContent = isRecording ? "Recording" : "Playing"
  record.textContent = isRecording ? "Stop recording" : "Record"
})
record.onclick = () => RadioWindow.toggleRecording()
