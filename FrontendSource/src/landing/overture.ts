// The opening of the home page. The emblem's water becomes the code of a vending machine, with the reasons for each side
// beside the swans; then the swans swim away, and the machine works: its messages cross from one side to the other.

import { clamp, ease, length, mix, part, progress, within, type Beats, type Progress, type Span } from "./beats"
import type { Follow, Scene } from "./motion"
import { brush, emblem as drawing, type Voice, type Wave } from "./water"

const tell: Span = [4.2, 5.2], invoke: Span = [5.2, 6.6], ask: Span = [6.6, 8]

const beats = {
  leave: [0, 0.3], // the headline goes
  water: [0.1, 1.7], // the waves become the words
  frame: [0.9, 1.6], // the panes open
  swift: [1.6, 2.2], // why Swift, and its code
  web: [2.3, 2.9], // why the web, and its code
  bridge: [2.9, 3.1], // what joins them
  change: [3.3, 4.2], // the swans swim away, and the window opens
  ...within(tell, { "coin-1": [0, 0.28], first: [0.26, 0.48], "coin-2": [0.5, 0.78], second: [0.76, 0.98] }),
  ...within(invoke, { point: [0, 0.2], "press-cola": [0.2, 0.24], buy: [0.24, 0.48], paid: [0.58, 0.82], can: [0.82, 1] }),
  ...within(ask, { asks: [0.04, 0.28], question: [0.28, 0.4], answer: [0.4, 0.56], "press-yes": [0.56, 0.6], yes: [0.6, 0.82], receipt: [0.82, 1] }),
  rest: [8, 8.3],
} satisfies Beats

type Beat = keyof typeof beats

/** From which side to which each message goes, in hundredths of the way between the two ends. */
const messages = {
  first: [25, 75], second: [25, 75], buy: [75, 25], paid: [25, 75], asks: [25, 75], yes: [75, 25],
} satisfies Partial<Record<Beat, Span>>

/** A word of the code, with its place on the stage. */
interface Word { from: number; to: number; y: number; line: number }

/** A piece of a wave, from `start` to `end` along it, and the piece of a word that it becomes. */
interface Piece { wave: Wave; start: number; end: number; word: Word; from: number; to: number }

/** Where the emblem is: its corner, and its scale. */
interface Place { x: number; y: number; scale: number }

export function overture(section: HTMLElement, water: Record<Voice, Wave[]>): Scene {
  const find = (selector: string) => section.querySelector<HTMLElement>(selector)!
  const stage = find(".overture__stage"), emblem = find(".overture__emblem"), title = find(".overture__title"), hint = find(".overture__hint"), duet = find(".sd-duet")
  const ways = [...section.querySelectorAll<HTMLElement>(".talk__way")]
  const lines = [...duet.querySelectorAll<HTMLElement>("[data-moment]")]
  const tags = Object.fromEntries(Object.keys(messages).map(name => [name, find(`[data-message="${name}"]`)]))
  const panes = ([["secondo", "swift", 0], ["primo", "web", 0.08]] as const).map(([voice, beat, wait]) => ({
    beat, wait,
    waves: water[voice],
    path: find(`.overture__water [data-voice="${voice}"]`),
    code: find(`.sd-duet__pane--${voice} .sd-duet__code`),
    top: 0, height: 1, lines: 1, pieces: [] as Piece[],
    at: undefined as number | undefined,
  }))
  const play = { at: undefined as number | undefined }
  const set = (name: string, value: number | string) => stage.style.setProperty(`--${name}`, String(value))

  let width = 0
  let first: Place = { x: 0, y: 0, scale: 1 }, last = first
  let lit = ""

  function measure() {
    const height = stage.clientHeight, inner = Math.min(stage.clientWidth - 48, 1072), floor = clamp((height - 620) / 2.1, 24, 320)
    width = stage.clientWidth
    set("inner", `${inner}px`)
    set("margin", `${(width - inner) / 2}px`)
    set("floor", `${floor}px`)

    // The swans start where the styles put them, and stop on the top of the panes, which is the water line
    const horizon = height - floor - duet.offsetHeight
    first = { x: (width - emblem.offsetWidth) / 2, y: emblem.offsetTop, scale: emblem.offsetWidth / drawing.width }
    const scale = Math.min(first.scale, Math.min(horizon - 40, 290) / (drawing.horizon - drawing.y), 600 / drawing.width)
    last = { x: (width - drawing.width * scale) / 2, y: horizon - (drawing.horizon - drawing.y) * scale, scale }
    const window = Math.min(520, (horizon - 48) * 540 / 336)
    set("horizon", `${horizon}px`)
    set("reason", `${(inner - drawing.width * scale) / 2 - 8}px`)
    set("window", `${window}px`)
    set("hair", (540 / window).toFixed(3))
    stage.dataset.tall = String(horizon > 370)

    const top = stage.getBoundingClientRect().top
    for (const pane of panes) {
      const box = pane.code.getBoundingClientRect(), words = readWords(pane.code, stage)
      Object.assign(pane, { top: box.top - top, height: box.height, lines: words.at(-1)!.line + 1, pieces: pair(pane.waves, words) })
    }
  }

  /** The emblem, its water on the way to the code, and the swans that swim away. */
  function drawOpening(now: Progress<Beat>) {
    const move = ease(part(now.water, 0.05, 0.75)), away = ease(part(now.change, 0.05, 0.85))
    const place = { x: mix(first.x, last.x, move), y: mix(first.y, last.y, move), scale: mix(first.scale, last.scale, move) }
    emblem.style.transform = `translate(${(place.x - first.x + away * width * 0.62).toFixed(2)}px, ${(place.y - first.y).toFixed(2)}px) scale(${(place.scale / first.scale).toFixed(5)})`
    emblem.style.opacity = String(1 - part(away, 0.55, 1))
    emblem.style.visibility = away === 1 ? "hidden" : ""
    for (const element of [title, hint]) element.style.visibility = now.leave === 1 ? "hidden" : ""

    const isFree = now.water > 0
    stage.dataset.water = isFree ? "free" : "still"
    for (const pane of panes) {
      const shown = now[pane.beat] * 1.25
      pane.path.setAttribute("d", !isFree || shown >= 1.25 ? "" : pane.pieces.map(piece => {
        // The lowest rows go first, so that the water opens as it falls
        const wait = pane.wait + 0.32 * (1 - piece.word.line / pane.lines)
        const t = ease(part(now.water, wait, wait + 0.6))
        return drawPiece(piece, place, t, 1 - clamp((shown - (piece.word.y - pane.top) / pane.height) / 0.25))
      }).join(""))
    }
  }

  /** The machine at work, the messages, and the lines of code that send them and take them. */
  function drawConversation(now: Progress<Beat>, at: number) {
    stage.dataset.way = at < tell[0] || at > ask[1] + 0.1 ? "" : at < invoke[0] ? "tell" : at < ask[0] ? "invoke" : "ask"
    stage.dataset.credit = now.paid === 1 ? "paid" : now.second === 1 ? "2" : now.first === 1 ? "1" : "0"
    for (const [name, [from, to]] of Object.entries(messages)) {
      const t = now[name as keyof typeof messages]
      tags[name].style.setProperty("--at", mix(from, to, ease(t)).toFixed(2))
      tags[name].style.setProperty("--seen", Math.min(part(t, 0, 0.12), 1 - part(t, 0.88, 1)).toFixed(3))
    }
    const there = ease(now.point), back = ease(now.answer)
    set("pointer", Math.min(part(now.point, 0, 0.3), 1 - part(now.yes, 0.4, 0.9)))
    set("pointer-x", `${mix(mix(430, 90, there), 332, back).toFixed(1)}px`)
    set("pointer-y", `${mix(mix(300, 230, there), 174, back).toFixed(1)}px`)
    set("pressed-cola", now["press-cola"] > 0 && now.buy < 0.4 ? 1 : 0)
    set("pressed-yes", now["press-yes"] > 0 ? 1 : 0)
    set("asked", Math.min(now.question, 1 - part(now.yes, 0.3, 0.6)))
    light(...momentsAt(now, at))
  }

  /** What each side is doing, by the name that its lines have in `data-moment`. */
  function momentsAt(now: Progress<Beat>, at: number): [swift: string, web: string] {
    if (at < tell[0] || at >= beats.rest[1]) return ["", ""]
    if (at < invoke[0]) return [now["coin-1"] > 0.9 ? "tell" : "", now.first > 0.8 ? "tell" : ""]
    if (at < ask[0]) return now.paid > 0 ? ["tell", "tell"] : [now.buy > 0.8 ? "order" : "", now["press-cola"] > 0 ? "request" : ""]
    return [now.yes > 0.8 ? "receipt" : "ask", now.asks > 0.8 ? "ask" : ""]
  }

  function light(swift: string, web: string) {
    if (lit === `${swift} ${web}`) return
    lit = `${swift} ${web}`
    for (const line of lines) line.classList.toggle("is-lit", line.dataset.moment === (line.closest(".sd-duet__pane--secondo") ? swift : web))
  }

  function draw(at: number) {
    const now = progress(beats, at)
    for (const [name, value] of Object.entries(now)) set(name, value.toFixed(4))
    drawOpening(now)
    drawConversation(now, at)
  }

  /** In a narrow or a short window, the code comes out of its lines as each pane arrives, and the ways play as they pass. */
  function flow(follow: Follow) {
    const origin = stage.getBoundingClientRect()
    for (const pane of panes) {
      const box = pane.code.getBoundingClientRect()
      if (!follow(pane, part(innerHeight - box.top, innerHeight * 0.2, innerHeight * 0.2 + box.height * 1.1), 0.001)) continue
      pane.code.style.setProperty("--shown", pane.at!.toFixed(4))
      const end = box.right - origin.left - 16
      pane.path.setAttribute("d", readWords(pane.code, stage).filter(word => word.from < end).map(word => {
        const thickness = 0.6 * (1 - clamp((pane.at! * 1.25 - (word.y + origin.top - box.top) / box.height) / 0.25))
        return thickness > 0.01 ? brush([word.from, Math.min(word.to, end)].map(x => ({ x, y: word.y, thickness }))) : ""
      }).join(""))
    }

    // A way is read from when it comes into the room that the window leaves it, to when it's about to leave
    const scene = find(".overture__scene").getBoundingClientRect(), isBeside = scene.left > ways[0].getBoundingClientRect().left + 40
    const reading = isBeside ? innerHeight * 0.8 : mix(scene.bottom, innerHeight, 0.8)
    const at = [tell, invoke, ask].reduce((sum, [from, to], index) => {
      const box = ways[index].getBoundingClientRect()
      return sum + part(reading, box.top, box.bottom) * (to - from)
    }, tell[0])
    if (!follow(play, at, 0.0005)) return
    const now = progress(beats, play.at!)
    set("can", now.can.toFixed(4))
    drawConversation(now, play.at!)
  }

  function reset() {
    for (const element of [stage, emblem, title, hint]) element.removeAttribute("style")
    for (const name of ["credit", "way", "water", "tall"]) delete stage.dataset[name]
    for (const pane of panes) {
      pane.at = undefined
      pane.path.setAttribute("d", "")
      pane.code.style.removeProperty("--shown")
    }
    play.at = undefined
    light("", "")
  }

  return { section, stage, screens: length(beats), measure, draw, flow, reset }
}

/** The words of a piece of code, with the place of each on the stage. */
function readWords(code: HTMLElement, stage: HTMLElement): Word[] {
  const origin = stage.getBoundingClientRect(), range = document.createRange()
  return [...code.querySelectorAll(".overture__line")].flatMap((element, line) => {
    const text = element.firstChild as Text
    return [...text.data.matchAll(/\S+/g)].map(word => {
      range.setStart(text, word.index)
      range.setEnd(text, word.index + word[0].length)
      const box = range.getBoundingClientRect()
      return { from: box.left - origin.left, to: box.right - origin.left, y: (box.top + box.bottom) / 2 - origin.top, line }
    })
  })
}

/** Cuts the waves and the words into pieces, in order, so that each piece of a wave has one of a word to become. */
function pair(waves: Wave[], words: Word[]): Piece[] {
  const waveWidth = (wave: Wave) => wave[8].x - wave[0].x, wordWidth = (word: Word) => word.to - word.from
  const allWaves = waves.reduce((sum, wave) => sum + waveWidth(wave), 0), allWords = words.reduce((sum, word) => sum + wordWidth(word), 0)
  const pieces: Piece[] = []
  let i = 0, j = 0, start = 0, from = 0
  while (i < waves.length && j < words.length) {
    const step = Math.min((1 - start) * waveWidth(waves[i]) / allWaves, (1 - from) * wordWidth(words[j]) / allWords)
    const end = start + step * allWaves / waveWidth(waves[i]), to = from + step * allWords / wordWidth(words[j])
    pieces.push({ wave: waves[i], start, end, word: words[j], from, to })
    start = end
    from = to
    if (start > 1 - 1e-6) { i += 1; start = 0 }
    if (from > 1 - 1e-6) { j += 1; from = 0 }
  }
  return pieces
}

/** A piece on its way from the water of the emblem, at 0, to its word, at 1. `left` is how much of its thickness it still has. */
function drawPiece({ wave, start, end, word, from, to }: Piece, place: Place, t: number, left: number): string {
  if (left <= 0.01) return ""
  // It's a wave for most of the way, a little higher in the middle of it, and only lies down as it arrives
  const row = (wave[0].y + wave[8].y) / 2, height = (1 - t ** 4) * (1 + 0.9 * Math.sin(Math.PI * t)), swell = 7 * Math.sin(Math.PI * t)
  return brush(Array.from({ length: 6 }, (_, index) => {
    const along = index / 5, at = mix(start, end, along) * 8, step = Math.min(7, Math.floor(at)), between = at - step
    const near = wave[step], far = wave[step + 1]
    const x = mix(place.x + (mix(near.x, far.x, between) - drawing.x) * place.scale, mix(word.from, word.to, mix(from, to, along)), t)
    const level = mix(place.y + (row - drawing.y) * place.scale, word.y, t)
    return {
      x,
      y: level + (mix(near.y, far.y, between) - row) * place.scale * height + swell * Math.sin(x / 60 + row),
      thickness: mix(mix(near.thickness, far.thickness, between) * place.scale, 0.6, t) * left,
    }
  }))
}
