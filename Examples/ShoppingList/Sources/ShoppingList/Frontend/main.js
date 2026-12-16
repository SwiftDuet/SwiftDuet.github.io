const form = document.getElementById("form")
const field = document.getElementById("field")
const list = document.getElementById("list")
const clear = document.getElementById("clear")
const send = document.getElementById("send")
const note = document.getElementById("note")

// MARK: Showing the list

be.listen("items", items => {
  list.replaceChildren(...items.map(item => {
    const line = document.createElement("li")
    line.textContent = item
    return line
  }))
})

// MARK: Asking for changes

form.onsubmit = async event => {
  event.preventDefault()
  await be.invoke("add", { item: field.value })
  field.value = ""
}

clear.onclick = async () => {
  const count = await be.invoke("clear")
  note.textContent = `Removed: ${count}`
}

// MARK: Sending it

send.onclick = () => be.invoke("send")
be.listen("isSending", isSending => {
  send.disabled = isSending
})
