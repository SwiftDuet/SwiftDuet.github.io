import { ScoreboardWindow } from "./ScoreboardWindow.js"

const output = document.getElementById("goals")

ScoreboardWindow.listen("goals", goals => {
  output.textContent = goals
})
