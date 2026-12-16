import { ScrapbookWindow } from "./ScrapbookWindow.js"

const [text, picture, paste, copy] =
  ["text", "picture", "paste", "copy"].map(id => document.getElementById(id))

// MARK: Showing the scrap

ScrapbookWindow.listen("scrap", scrap => {
  text.textContent = scrap.text ?? ""
  picture.hidden = scrap.picture === undefined
  if (scrap.picture) picture.src = `data:image/png;base64,${scrap.picture}`
})

// MARK: The buttons

paste.onclick = () => ScrapbookWindow.paste()
copy.onclick = () => ScrapbookWindow.copy()
