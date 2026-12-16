const time = document.getElementById("time")

// Called now, and on every change
be.listen("secondsLeft", seconds => {
  const minutes = Math.floor(seconds / 60)
  const rest = String(seconds % 60).padStart(2, "0")
  time.textContent = `${minutes}:${rest}`
})
