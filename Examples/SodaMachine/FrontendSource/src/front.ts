// The front of the machine: its buttons, and what it shows.

const find = <Found extends HTMLElement>(id: string) => document.getElementById(id) as Found

export const cola = find<HTMLButtonElement>("cola")
export const lemon = find<HTMLButtonElement>("lemon")
export const orange = find<HTMLButtonElement>("orange")

const credit = find<HTMLOutputElement>("credit")
const message = find("message")
const question = find<HTMLDialogElement>("question")

export function showCredit(euros: number) {
  credit.textContent = `€${euros}`
  message.textContent = ""
}

export function showError(error: Error) {
  message.textContent = error.message === "notEnoughMoney" ? "Every soda costs €2." : error.message
}

/** Shows a question, and waits for the customer's answer. */
export function askCustomer(text: string): Promise<boolean> {
  question.querySelector("p")!.textContent = text
  question.showModal()
  return new Promise(resolve => {
    const answer = (isYes: boolean) => {
      question.close()
      resolve(isYes)
    }
    find("yes").onclick = () => answer(true)
    find("no").onclick = () => answer(false)
    question.oncancel = () => resolve(false)
  })
}
