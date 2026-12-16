const lamp = document.getElementById("lamp")
const button = document.getElementById("switch")

// MARK: The page's half

// Show the state when it changes
be.listen("isOn", isOn => {
  lamp.classList.toggle("on", isOn)
})

// Ask Swift to change it
button.onclick = () => {
  be.invoke("toggle")
}
