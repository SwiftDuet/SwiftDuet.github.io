// sd-cli in a narrow window: its three steps are one line of work, which the scroll moves. The declarations of Swift go up
// through a bridge, and come out of it in TypeScript. The files of the page are wound into a cassette, which the way back of
// the scroll rewinds. The cassette falls into a box, which closes, and is one for each system.

import { ease, length, mix, part, progress, type Beats, type Progress } from "../beats"
import type { Scene } from "../motion"
import { pointOn, type Voice, type Wave } from "../water"
import { pair, readWords, type Piece } from "../words"
import { boxParts } from "./box"
import { Ink } from "./ink"
import { chance, shapesOf, stretch } from "./lake"
import { propertiesOf } from "./properties"
import { cassette, turnsAt, wind } from "./reel"

/** When each step starts, and when the last one ends, in screens of scrolling from when the headline has left. */
const steps = [0, 1.4, 3.35, 5.7]

const beats = {
  // The command is written, and the declarations cross the bridge
  type1: [0, 0.35], cross: [0.2, 1.15],
  // The words melt into the threads of the files, the cassette comes, the tape is wound, and the cassette is full
  melt: [1.4, 1.9], type2: [1.5, 2], open: [1.55, 2], wind: [2, 2.9], full: [2.8, 3],
  // The box comes, the cassette falls in it, it closes, takes its label, and is three
  type3: [3.45, 3.8], box: [3.4, 3.8], drop: [3.75, 4.3], close: [4.2, 4.65], label: [4.65, 4.85], split: [5, 5.45],
  rest: [5.45, steps[3]],
} satisfies Beats

type Beat = keyof typeof beats

/** Where a drawing is: its corner, and its scale. */
interface Place { x: number; y: number; scale: number }

/** A thread of the text that becomes one of a file, and then goes into the tape, from `start` to `end` along it. */
interface Thread { piece: Piece; start: number; end: number }

/** How far over the reel the tape starts to go down to it, in pixels. */
const feed = 130

export function tool(section: HTMLElement, water: Record<Voice, Wave[]>): Scene {
  const find = <Kind extends Element = HTMLElement>(selector: string) => section.querySelector<Kind>(selector)!
  const findAll = <Kind extends Element = HTMLElement>(selector: string) => [...section.querySelectorAll<Kind>(selector)]
  const stage = find(".tool__stage"), head = find(".tool__head"), texts = findAll(".tool__text"), commands = findAll(".tool__command")
  const line = find(".line"), list = find(".line__list"), files = findAll(".line__files li"), page = find(".line__page"), caret = find(".line__caret")
  const hubs = findAll<SVGElement>(".line__hub"), tape = find<SVGElement>(".line__cassette"), wound = find<SVGElement>(".line__wound")
  const boxes = findAll<SVGElement>(".line__box"), parcels = findAll<SVGElement>(".line__parcel")
  const partOf = Object.fromEntries(findAll<SVGElement>("[data-part]").map(element => [element.dataset.part!, element]))
  const ink = new Ink(find<HTMLCanvasElement>(".line__strokes"))
  const { set, clear } = propertiesOf(stage)

  const scene: Scene = { section, stage, screens: length(beats), measure, draw, dye: () => ink.measure(), reset }
  /** How many pixels the headline takes to leave. */
  let rise = 0
  /** The room of the drawing. */
  let width = 0, height = 0, inner = 0, margin = 0
  /** Where the declarations come from, under the bridge, and where they stop, over it. */
  let climb = { from: 0, to: 0 }
  let threads: Thread[] = [], tapeLength = 0
  const nowhere: Place = { x: 0, y: 0, scale: 1 }
  /** The cassette as the tape is wound, when it's full, over the box, and in it; and the box. */
  let places = { winding: nowhere, full: nowhere, over: nowhere, boxed: nowhere, box: nowhere }
  /** How large each of the three boxes is in the end. */
  let small = 1
  /** The width of each line of each command. */
  let typed: number[][] = []

  function measure() {
    const isWide = stage.clientWidth >= 600, tall = stage.clientHeight
    width = stage.clientWidth
    inner = Math.min(width - (isWide ? 96 : 48), 560)
    margin = (width - inner) / 2
    set("inner", `${inner}px`)
    set("margin", `${margin}px`)
    stage.dataset.tall = String(tall >= 560)
    rise = head.offsetHeight + 24
    scene.screens = rise / tall + length(beats)

    // The words are at the top, the command at the bottom, and the drawing has the rest, or the middle of it if it's too much
    const highest = (elements: HTMLElement[]) => Math.max(...elements.map(element => element.offsetHeight))
    const top = isWide ? 40 : tall < 560 ? 12 : 20, gap = 18, terminal = highest(commands) + 24
    const start = top + highest(texts) + gap, rest = tall - start - gap - terminal - (isWide ? 40 : 16)
    height = Math.min(rest, isWide ? 620 : 460)
    const zone = start + (rest - height) / 2
    set("caption", `${top}px`)
    set("zone-top", `${zone}px`)
    set("zone", `${height}px`)
    set("terminal-top", `${zone + height + gap}px`)
    set("terminal", `${terminal}px`)
    ink.measure()
    typed = commands.map(readLines)

    const deck = Math.min(Math.max(list.offsetHeight + 12, height * 0.5), height - 30)
    climb = { from: deck + 24, to: Math.max(2, deck - list.offsetHeight - 60) }
    set("deck", `${deck}px`)
    measureThreads()
    measureDrawings()
  }

  /** The threads are what the words are made of. They become the lines of the files, and then the tape. */
  function measureThreads() {
    const top = line.getBoundingClientRect().top, shapes = shapesOf(water)
    const lines = files.flatMap((file, index) => {
      const box = file.getBoundingClientRect(), y = box.top - top
      // Each file has a line after its name, and another under it, which isn't as long
      const rows = [[box.width + 12, inner, y + box.height * 0.28], [0, inner * mix(0.6, 0.98, chance(index, 3)), y + box.height * 0.8]]
      return rows.flatMap(([from, to, level], row) => {
        const waves: Wave[] = []
        for (let x = from, step = 0; x < to - 8; step += 1) {
          const long = Math.min(to - x, mix(14, 62, chance(index * 2 + row, step)))
          waves.push(stretch(shapes[Math.floor(chance(step, index + row) * shapes.length)], margin + x, level, long, 0))
          x += long + 7
        }
        return waves
      })
    })
    tapeLength = 0
    threads = pair(lines, readWords(section.querySelectorAll(".line__side--web .line__type--web"), list)).map(piece => {
      const start = tapeLength, end = start + (piece.wave[8].x - piece.wave[0].x) * (piece.end - piece.start)
      // There's a gap where a thread ends
      tapeLength = end + (piece.end > 1 - 1e-6 ? 4 : 0)
      return { piece, start, end }
    })
    wound.setAttribute("d", threads.map(({ start, end }) => {
      return `M${along(start, end).map(place => wind(place, tapeLength)).map(({ x, y }) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L")}`
    }).join(""))
  }

  /** The cassette is under the files, then in the middle, over the line that plays it, and then over the box and in it. */
  function measureDrawings() {
    const underFiles = files.at(-1)!.getBoundingClientRect().bottom - line.getBoundingClientRect().top + 14
    const fit = (room: number) => Math.min(inner / cassette.width, room / cassette.height, 1.5)
    const at = (scale: number, y: number): Place => ({ x: (width - cassette.width * scale) / 2, y, scale })
    const winding = fit(height - underFiles), full = fit(height - page.offsetHeight - 40)
    const middle = (height - cassette.height * full - page.offsetHeight - 18) / 2

    const room = height - 64, unit = Math.min(inner / 44, room / 37, 11), boxed = unit * 14.5 / cassette.width
    const box = { x: width / 2 - 24 * unit, y: height - 46.5 * unit - Math.max(0, (room - 37 * unit) / 2), scale: unit }
    places = {
      winding: at(winding, height - cassette.height * winding - 4),
      full: at(full, middle),
      over: at(boxed, Math.max(4, box.y + 9 * unit - cassette.height * boxed)),
      boxed: at(boxed, box.y + 33 * unit),
      box,
    }
    small = Math.min(inner / 3 / 34, 5)
    set("page-top", `${middle + cassette.height * full + 18}px`)
    set("small", small)
    for (const element of boxes) element.style.transform = transformOf(box)
  }

  function draw(at: number, scrolled: number) {
    const time = at - rise / stage.clientHeight, now = progress(beats, time)
    for (const [name, value] of Object.entries(now)) set(name, value.toFixed(4))
    // The headline leaves with the page, and the rest stops when it's in its place
    const up = Math.min(rise, Math.max(0, scrolled))
    set("gone", `${-up.toFixed(2)}px`)
    set("rise", `${(rise - up).toFixed(2)}px`)

    drawWords(now, time)
    drawTape(now)
    for (const [name, path] of Object.entries(boxParts(now.close))) partOf[name].setAttribute("d", path)
    drawParcels(now)
  }

  /** Each step comes from below as the one before it leaves, and its command is written. */
  function drawWords(now: Progress<Beat>, time: number) {
    let seen = 0
    for (const [index, text] of texts.entries()) {
      const here = index === 0 ? 1 : part(time, steps[index], steps[index] + 0.15), gone = index === 2 ? 0 : part(time, steps[index + 1] - 0.15, steps[index + 1])
      const shown = Math.min(here, 1 - gone)
      text.style.setProperty("--shown", shown.toFixed(3))
      text.style.setProperty("--roll", (1 - here - gone).toFixed(3))
      seen = Math.max(seen, shown)
      write(index, now[(["type1", "type2", "type3"] as const)[index]], shown > 0)
    }
    caret.style.opacity = seen.toFixed(2)
    set("climb", `${mix(climb.from, climb.to, now.cross).toFixed(2)}px`)
    // The name of a file leaves with the last of its threads
    for (const [index, file] of files.entries()) {
      file.style.opacity = Math.min(part(now.melt, 0.7, 1), 1 - part(now.wind, (index + 0.7) * 0.27, (index + 1) * 0.27)).toFixed(3)
    }
  }

  /** Writes a part of a command, line after line, with the caret after it if it's the one on the screen. */
  function write(index: number, share: number, isHere: boolean) {
    const lines = typed[index]
    let left = share * lines.reduce((sum, width) => sum + width, 0), row = 0
    while (row < lines.length - 1 && left >= lines[row]) { left -= lines[row]; row += 1 }
    for (const element of isHere ? [commands[index], caret] : [commands[index]]) {
      element.style.setProperty("--row", String(row))
      element.style.setProperty("--typed", `${left.toFixed(1)}px`)
    }
  }

  function cassetteAt(now: Progress<Beat>): Place {
    const { winding, full, over, boxed } = places, grows = ease(now.full), shrinks = ease(now.box)
    const mixed = (key: keyof Place) => mix(mix(winding[key], full[key], grows), over[key], shrinks)
    // It comes from behind the command, and falls as things do
    return { x: mixed("x"), y: mix(mixed("y") + 90 * (1 - ease(now.open)), boxed.y, now.drop ** 2), scale: mixed("scale") }
  }

  function drawTape(now: Progress<Beat>) {
    const place = cassetteAt(now), onStage = (point: { x: number; y: number }) => ({ x: place.x + point.x * place.scale, y: place.y + point.y * place.scale })
    // The tape goes down to the reel, and round it. `pulled` is how much of it has left the files
    const pulled = now.wind * (tapeLength + feed), onReel = Math.max(0, pulled - feed), isFull = now.wind === 1
    tape.style.transform = transformOf(place)
    tape.classList.toggle("is-full", isFull)
    for (const hub of hubs) hub.style.setProperty("--turned", `${(turnsAt(onReel) * 360).toFixed(1)}deg`)
    // Once it's all in, it's a part of the drawing of the cassette
    if (isFull || now.melt === 0) return ink.paint(true)

    const contact = onStage(wind(onReel, onReel))
    for (const { piece, start, end } of threads) {
      const { wave, word, from, to } = piece, late = 0.35 * chance(start, 1), melt = ease(part(now.melt, late, late + 0.65))
      // The words turn into threads from the first line to the last
      if (now.melt * 1.25 <= word.y / list.offsetHeight * 0.4) continue
      ink.thread("primo", along(start, end).map((tapePlace, index, all) => {
        const gone = pulled - tapePlace, share = index / (all.length - 1)
        if (gone >= feed) return onStage(wind(tapePlace, onReel))
        const file = pointOn(wave, mix(piece.start, piece.end, share)), text = { x: margin + mix(word.from, word.to, mix(from, to, share)), y: climb.to + word.y }
        const still = { x: mix(text.x, file.x, melt), y: mix(text.y, file.y, melt) + 10 * Math.sin(Math.PI * melt) * Math.sin(start) }
        const pull = ease(part(gone, 0, feed * 0.8))
        return { x: mix(still.x, contact.x, pull), y: mix(still.y, contact.y - (feed - gone), pull) }
      }))
    }
    ink.paint()
  }

  /** The closed box is three, which go each to its place, over the others as they pass. */
  function drawParcels(now: Progress<Beat>) {
    const split = ease(now.split), { box } = places
    stage.dataset.boxes = now.split > 0 ? "three" : "one"
    for (const [index, parcel] of parcels.entries()) {
      const side = index - 1, over = 26 * Math.sin(Math.PI * split) * side ** 2
      parcel.style.transform = transformOf({
        x: mix(box.x + 24 * box.scale, width / 2 + side * inner / 3, split), y: mix(box.y + 32 * box.scale, height / 2, split) - over, scale: mix(box.scale, small, split),
      })
    }
  }

  function reset() {
    clear()
    for (const element of [caret, tape, ...texts, ...commands, ...files, ...hubs, ...boxes, ...parcels]) {
      for (const name of [...element.style]) if (name !== "--x") element.style.removeProperty(name)
    }
    for (const name of ["tall", "boxes"]) delete stage.dataset[name]
    ink.paint(true)
  }

  return scene
}

const transformOf = ({ x, y, scale }: Place) => `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${scale.toFixed(4)})`

/** Places along the tape, close enough to bend with it. */
const along = (start: number, end: number) => Array.from({ length: 8 }, (_, index) => mix(start, end, index / 7))

/** The width of each line of a text, as the browser breaks it. */
function readLines(text: HTMLElement): number[] {
  const range = document.createRange(), lines = new Map<number, number>(), left = text.getBoundingClientRect().left
  range.selectNodeContents(text)
  for (const box of range.getClientRects()) {
    const row = Math.round(box.top / 4)
    lines.set(row, Math.max(lines.get(row) ?? 0, box.right - left))
  }
  return [...lines.entries()].sort(([a], [b]) => a - b).map(([, width]) => width)
}
