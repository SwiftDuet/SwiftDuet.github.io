/** What the vending machine sells, with the drawing of each label, for a can whose top is at 0, 0. */
export const sodas = [
  { name: "Cola", label: "M-25 44q12.5-9 25 0t25 0M-25 53q12.5-9 25 0t25 0" },
  { name: "Lemon", label: "M-15 47q4-10 15-10 10 0 14 8l3 2-3 2q-4 8-14 8-11 0-15-10zM-8 45q3-4 8-4.5" },
  { name: "Orange", label: "M11 47a11 11 0 0 1-22 0 11 11 0 0 1 22 0M0 36v22M-9.5 41.5l19 11M-9.5 52.5l19-11" },
]

/** What the display shows along the conversation, by the state in the stage's data-credit. */
export const credits = { 0: "€0", 1: "€1", 2: "€2", paid: "€0" }
