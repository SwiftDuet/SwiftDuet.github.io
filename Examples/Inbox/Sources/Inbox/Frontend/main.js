const list = document.getElementById("items")
const preview = document.getElementById("preview")

document.getElementById("clear").addEventListener("click", () => {
  be.invoke("clear")
})

be.listen("items", (items) => {
  list.replaceChildren(...items.map((text) => {
    const li = document.createElement("li")
    li.textContent = text
    return li
  }))
})

be.listen("preview", (url) => {
  preview.hidden = url === null
  if (url !== null) preview.src = url
})
