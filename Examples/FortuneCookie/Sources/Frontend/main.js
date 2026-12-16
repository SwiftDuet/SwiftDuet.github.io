const fortunes = [
  "The bug is in the last place you changed.",
  "A short function will bring you peace.",
  "Today, the tests pass the first time.",
]
const fortune = document.getElementById("fortune")
const another = document.getElementById("another")

let next = 0
another.onclick = () => {
  fortune.textContent = fortunes[next++ % fortunes.length]
}
another.click()
