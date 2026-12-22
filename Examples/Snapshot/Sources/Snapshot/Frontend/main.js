import { SnapshotWindow } from "./SnapshotWindow.js"

const button = document.getElementById("share")

// MARK: Sharing

button.onclick = () => SnapshotWindow.share()

// MARK: Availability

SnapshotWindow.listen("canShare", canShare => {
  button.hidden = !canShare
})
