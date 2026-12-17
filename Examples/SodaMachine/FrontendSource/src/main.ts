import { askCustomer, cola, lemon, orange, showCredit, showError } from "./front.js"

// MARK: The page's half

import { VendingMachine } from "./VendingMachine.js"

VendingMachine.listen("credit", euros => showCredit(euros))

cola.onclick = () =>
  VendingMachine.buy("cola").catch(showError)

VendingMachine.answer("wantsReceipt", () =>
  askCustomer("Do you want a receipt?"))

// MARK: The other sodas

lemon.onclick = () => VendingMachine.buy("lemon").catch(showError)
orange.onclick = () => VendingMachine.buy("orange").catch(showError)
