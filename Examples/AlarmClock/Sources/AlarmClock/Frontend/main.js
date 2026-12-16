import { AlarmWindow } from "./AlarmWindow.js"

const alarm = document.getElementById("alarm")

AlarmWindow.listen("isSet", isSet => {
  alarm.textContent = isSet ? "Turn off the alarm" : "Set the alarm"
})
alarm.onclick = () => AlarmWindow.toggle()
