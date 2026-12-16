import { SkyWindow } from "./SkyWindow.js"

const sky = document.getElementById("sky")
const add = document.getElementById("add")

SkyWindow.listen("stars", count => {
  sky.replaceChildren(...Array.from({ length: count }, (_, index) => {
    const star = document.createElement("span")
    star.style.left = `${(index * 61) % 100}%`
    star.style.top = `${(index * 37) % 100}%`
    return star
  }))
})
add.onclick = () => SkyWindow.addStar()
