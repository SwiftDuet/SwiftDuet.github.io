import { ClubWindow } from "./ClubWindow.js"

const [message, login, site] = ["message", "login", "site"].map(id => document.getElementById(id))

ClubWindow.listen("message", text => {
  message.textContent = text
})
ClubWindow.listen("isWaiting", isWaiting => {
  login.disabled = isWaiting
})
login.onclick = () => ClubWindow.logIn()
site.onclick = () => ClubWindow.visitSite()
