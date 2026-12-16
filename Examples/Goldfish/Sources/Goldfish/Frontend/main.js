import { GoldfishWindow } from "./GoldfishWindow.js"

const [name, meals, feed, rename] =
  ["name", "meals", "feed", "rename"].map(id => document.getElementById(id))

GoldfishWindow.listen("name", value => {
  name.textContent = value
})
GoldfishWindow.listen("meals", count => {
  meals.textContent = `Meals today: ${count}`
})
feed.onclick = () => GoldfishWindow.feed()
rename.onclick = () => GoldfishWindow.rename()
