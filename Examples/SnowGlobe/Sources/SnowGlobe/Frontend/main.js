const snow = document.getElementById("snow")
const shake = document.getElementById("shake")

shake.onclick = () => {
  snow.replaceChildren(...Array.from({ length: 24 }, (_, index) => {
    const flake = document.createElementNS("http://www.w3.org/2000/svg", "circle")
    flake.setAttribute("cx", 44 + (index * 47) % 112)
    flake.setAttribute("cy", 40 + (index * 29) % 100)
    flake.setAttribute("r", 2)
    flake.style.animationDelay = `${index * 60}ms`
    return flake
  }))
}
shake.click()
