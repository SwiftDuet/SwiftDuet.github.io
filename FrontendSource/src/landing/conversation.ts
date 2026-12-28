// The machine at work, in the opening of the home page: the three ways in which the two sides talk, with the messages that
// cross from one to the other, the window, and the lines of code that send them and take them.

import { ease, mix, part, within, type Beats, type Progress, type Span } from "./beats"

/** What happens in each way, in parts of it. */
const ways = {
  tell: { "coin-1": [0, 0.28], first: [0.26, 0.48], "coin-2": [0.5, 0.78], second: [0.76, 0.98] },
  invoke: { point: [0, 0.2], "press-cola": [0.2, 0.24], buy: [0.24, 0.48], paid: [0.58, 0.82], can: [0.82, 1] },
  ask: { asks: [0.04, 0.28], question: [0.28, 0.4], answer: [0.4, 0.56], "press-yes": [0.56, 0.6], yes: [0.6, 0.82], receipt: [0.82, 1] },
} satisfies Record<string, Beats>

/** When each way happens, and when the conversation is over, in screens of scrolling. */
export interface Times { tell: Span; invoke: Span; ask: Span; end: number }

/** The beats of the conversation. */
export const conversationBeats = ({ tell, invoke, ask }: Times) =>
  ({ ...within(tell, ways.tell), ...within(invoke, ways.invoke), ...within(ask, ways.ask) })

type Beat = keyof ReturnType<typeof conversationBeats>

/** The messages. */
export type Message = "first" | "second" | "buy" | "paid" | "asks" | "yes"

type Point = readonly [x: number, y: number]

/** Where things are, which isn't the same in a wide window and in a narrow one. */
export interface Places {
  /** From where to where each message goes, in hundredths of the way between the two sides. */
  messages: Record<Message, Span>
  /** Where the pointer is in the drawing of the window: at first, on the button of the cola, and on the one that says yes. */
  pointer: { start: Point; cola: Point; yes: Point }
}

export function conversation(section: HTMLElement, times: Times, places: Places) {
  const stage = section.querySelector<HTMLElement>(".overture__stage")!
  const lines = [...section.querySelectorAll<HTMLElement>(".sd-duet [data-moment]")]
  const tags = Object.fromEntries(Object.keys(places.messages).map(name => [name, section.querySelector<HTMLElement>(`[data-message="${name}"]`)!]))
  const set = (name: string, value: number | string) => stage.style.setProperty(`--${name}`, String(value))
  const { tell, invoke, ask, end } = times
  let lit = ""

  /** Draws the machine, the messages, and the lines of code that send them and take them. */
  function draw(now: Progress<Beat>, at: number) {
    stage.dataset.way = at < tell[0] || at > ask[1] + 0.1 ? "" : at < invoke[0] ? "tell" : at < ask[0] ? "invoke" : "ask"
    stage.dataset.credit = now.paid === 1 ? "paid" : now.second === 1 ? "2" : now.first === 1 ? "1" : "0"
    for (const [name, [from, to]] of Object.entries(places.messages)) {
      const t = now[name as Message]
      tags[name].style.setProperty("--at", mix(from, to, ease(t)).toFixed(2))
      tags[name].style.setProperty("--seen", Math.min(part(t, 0, 0.12), 1 - part(t, 0.88, 1)).toFixed(3))
    }
    const { start, cola, yes } = places.pointer, there = ease(now.point), back = ease(now.answer)
    set("pointer", Math.min(part(now.point, 0, 0.3), 1 - part(now.yes, 0.4, 0.9)))
    set("pointer-x", `${mix(mix(start[0], cola[0], there), yes[0], back).toFixed(1)}px`)
    set("pointer-y", `${mix(mix(start[1], cola[1], there), yes[1], back).toFixed(1)}px`)
    set("pressed-cola", now["press-cola"] > 0 && now.buy < 0.4 ? 1 : 0)
    set("pressed-yes", now["press-yes"] > 0 ? 1 : 0)
    set("asked", Math.min(now.question, 1 - part(now.yes, 0.3, 0.6)))
    light(...momentsAt(now, at))
  }

  /** What each side is doing, by the name that its lines have in `data-moment`. */
  function momentsAt(now: Progress<Beat>, at: number): [swift: string, web: string] {
    if (at < tell[0] || at >= end) return ["", ""]
    if (at < invoke[0]) return [now["coin-1"] > 0.9 ? "tell" : "", now.first > 0.8 ? "tell" : ""]
    if (at < ask[0]) return now.paid > 0 ? ["tell", "tell"] : [now.buy > 0.8 ? "order" : "", now["press-cola"] > 0 ? "request" : ""]
    return [now.yes > 0.8 ? "receipt" : "ask", now.asks > 0.8 ? "ask" : ""]
  }

  function light(swift: string, web: string) {
    if (lit === `${swift} ${web}`) return
    lit = `${swift} ${web}`
    stage.dataset.busy = [swift && "swift", web && "web"].filter(Boolean).join(" ")
    for (const line of lines) line.classList.toggle("is-lit", line.dataset.moment === (line.closest(".sd-duet__pane--secondo") ? swift : web))
  }

  function reset() {
    light("", "")
    for (const name of ["credit", "way", "busy"]) delete stage.dataset[name]
  }

  return { draw, reset }
}
