import { JukeboxWindow } from "./JukeboxWindow.js"

const song = document.getElementById("song")
const play = document.getElementById("play")

JukeboxWindow.listen("song", name => {
  song.textContent = name
})
JukeboxWindow.listen("isPlaying", isPlaying => {
  play.textContent = isPlaying ? "Stop" : "Play"
})
play.onclick = () => JukeboxWindow.togglePlaying()
