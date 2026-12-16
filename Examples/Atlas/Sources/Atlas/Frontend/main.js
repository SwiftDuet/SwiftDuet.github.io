import { AtlasWindow } from "./AtlasWindow.js"

// MARK: The place of the map

const place = document.getElementById("map")

const measure = () => {
  const { x, y, width, height } = place.getBoundingClientRect()
  AtlasWindow.placeMap(x, y, width, height)
}
new ResizeObserver(measure).observe(place)

// MARK: The cities

for (const button of document.querySelectorAll("nav button")) {
  button.onclick = () => AtlasWindow.visit(Number(button.dataset.latitude), Number(button.dataset.longitude))
}
