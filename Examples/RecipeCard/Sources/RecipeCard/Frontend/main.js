import { RecipeWindow } from "./RecipeWindow.js"

const [title, steps, print] = ["title", "steps", "print"].map(id => document.getElementById(id))

RecipeWindow.listen("recipe", recipe => {
  title.textContent = recipe.title
  steps.replaceChildren(...recipe.steps.map(step => {
    const line = document.createElement("li")
    line.textContent = step
    return line
  }))
})
print.onclick = () => RecipeWindow.printCard()
