const time = document.getElementById("time")

function show() {
  time.textContent = new Date().toLocaleTimeString()
}
show()
setInterval(show, 1000)
