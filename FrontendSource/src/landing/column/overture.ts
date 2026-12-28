// The opening of the home page in a narrow window. The headline leaves as in any page, but the swans stop at the top, and
// their lake fills the window. Its waves become the Swift code, on a sheet under the swans; the sheet turns over, and it's
// the web's; it turns again, and it's the window that the two make. Then the machine works: what Swift says rises through
// the water to the page, and what the page says sinks to Swift.

import { clamp, ease, length, mix, part, progress, type Beats, type Progress, type Span } from "../beats"
import { conversation, conversationBeats, type Places, type Times } from "../conversation"
import type { Scene } from "../motion"
import { emblem as drawing, pointOn, type Voice, type Wave } from "../water"
import { pair, readWords } from "../words"
import { Ink } from "./ink"
import { chance, lake, swansMiddle, type LakeWave } from "./lake"
import { propertiesOf } from "./properties"
import { splash, type Splash } from "./splash"

const times: Times = { tell: [4.3, 5.3], invoke: [5.3, 6.7], ask: [6.7, 8.1], end: 8.4 }

/** In screens of scrolling, from when the swans stop. */
const beats = {
  sink: [0.08, 0.95], // the waves become the words
  open: [0.3, 0.75], // the sheet opens
  swift: [0.8, 1.25], // why Swift, and its code
  turn: [1.65, 2.35], // the sheet turns over
  web: [2.2, 2.65], // why the web, and its code
  bridge: [2.65, 2.85], // what joins them
  change: [3.25, 4], // the swans swim away, and the sheet is the window
  ...conversationBeats(times),
  rest: [8.1, times.end],
} satisfies Beats

type Beat = keyof typeof beats

/** Where the swans are: their middle, the water under them, and their scale. */
interface Place { middle: number; horizon: number; scale: number }

/** What the window leaves to the scene: how high it is, how wide what it says can be, and the space over it and between its parts. */
interface Room { height: number; inner: number; top: number; gap: number }

/** How much of the emblem is over the water, in its units. */
const aboveWater = drawing.horizon - drawing.y
const highest = (elements: HTMLElement[]) => Math.max(...elements.map(element => element.offsetHeight))

/** A line of the water, with its points in each of the shapes that it takes. */
interface Strand {
  voice: Voice
  /** In the lake, from the horizon. */
  lake: Wave
  /** In a word of the code, from the corner of the sheet. */
  word?: Wave
  /** In the water that the messages cross, from its surface, or nothing if there's no place for it there. */
  strait?: Wave
  /** When it goes, from 0 to 1. */
  wait: number
  /** Whether it stays under the swans. */
  isSurface: boolean
}

export function overture(section: HTMLElement, water: Record<Voice, Wave[]>): Scene {
  const find = (selector: string) => section.querySelector<HTMLElement>(selector)!
  const findAll = (selector: string) => [...section.querySelectorAll<HTMLElement>(selector)]
  const stage = find(".overture__stage"), emblem = find(".overture__emblem"), title = find(".overture__title")
  const bridge = find(".sd-duet__bridge"), ways = findAll(".talk__way"), coins = findAll(".lane__coin")
  const sheets = (["secondo", "primo"] as const).map(voice => ({
    voice,
    reason: find(voice === "secondo" ? ".overture__reason--swift" : ".overture__reason--web"),
    pane: find(`.sd-duet__pane--${voice}`),
    code: find(`.sd-duet__pane--${voice} .sd-duet__code`),
    text: section.querySelectorAll(`.sd-duet__pane--${voice} .overture__line`),
    height: 0, codeTop: 0, codeHeight: 1,
  }))
  const ink = new Ink(section.querySelector<HTMLCanvasElement>(".overture__lake")!)
  const places: Places = {
    messages: { first: [0, 100], second: [0, 100], buy: [100, 0], paid: [0, 100], asks: [0, 100], yes: [100, 0] },
    pointer: { start: [300, 262], cola: [54, 178], yes: [240, 150] },
  }
  const talk = conversation(section, times, places)
  const { set, clear } = propertiesOf(stage)

  const scene: Scene = { section, stage, surface: emblem, screens: length(beats), measure, draw, sway, dye: () => ink.measure(), reset }
  let strands: Strand[] = []
  let first: Place = { middle: 0, horizon: 0, scale: 1 }, open = first, last = first
  let corner = { x: 0, y: 0 }, middle = 0, margin = 0
  let sheetTop = 0, axes = [0, 0, 0], shallows = [0, 0], surface = 0, strait = 0
  /** Where the credit, the button of the cola and the question are, from the left. */
  let columns = { credit: 0, cola: 0, question: 0 }
  /** How many screens of scrolling it takes the swans to stop. */
  let rise = 0
  let seconds = 0, drawn: (() => void) | undefined

  function measure() {
    const width = stage.clientWidth, height = stage.clientHeight, isWide = width >= 600
    const inner = Math.min(width - (isWide ? 96 : 48), 640)
    middle = width / 2
    margin = (width - inner) / 2
    set("inner", `${inner}px`)
    set("margin", `${margin}px`)
    stage.dataset.tall = String(height >= 560)
    stage.dataset.measuring = ""
    ink.measure()

    const room = { height, inner, top: isWide ? 40 : height < 560 ? 12 : 20, gap: isWide ? 20 : 12 }
    measureSwans(height)
    measureSheets(room, isWide ? 13 : 11)
    const swiftLines = measureMachine(room)

    const words = sheets.map(sheet => {
      sheet.codeTop = sheet.code.offsetTop
      sheet.codeHeight = sheet.code.offsetHeight
      return readWords(sheet.text, sheet.pane)
    })
    const shore = { middle, width, scale: first.scale }
    // The water of the machine makes way for the lines of Swift, which are in it
    const straits = lake(water, { ...shore, depth: ink.height - surface })
      .filter(({ wave }) => wave[4].y < strait - 2 || wave[4].y > strait + swiftLines + 2 * room.gap)
    strands = weave(lake(water, { ...shore, depth: ink.height - open.horizon + 40 }), straits, words, first.scale)
    delete stage.dataset.measuring
  }

  /** The swans start where the styles put them, and rise with the page until their lake fills the window. */
  function measureSwans(height: number) {
    const scale = emblem.offsetWidth / drawing.width, above = aboveWater * scale
    corner = { x: emblem.offsetLeft, y: emblem.offsetTop }
    first = { middle: corner.x + (swansMiddle - drawing.x) * scale, horizon: corner.y + above, scale }
    open = { middle, horizon: Math.min(first.horizon, Math.max(above + 20, height * 0.34)), scale }
    rise = (first.horizon - open.horizon) / height
    scene.screens = rise + length(beats)
  }

  /**
   * The reasons are at the top; then the swans, as large as they can be, on their water; and then the sheet, whose code is
   * as large as it can be with every word whole, and with room for the swans.
   */
  function measureSheets({ height, top, gap }: Room, largest: number) {
    const reason = highest(sheets.map(sheet => sheet.reason)), foot = bridge.offsetHeight + 8
    let left = 0
    for (let size = largest; size >= 8.5; size -= 0.5) {
      set("code", `${size}px`)
      for (const sheet of sheets) sheet.height = sheet.pane.offsetHeight
      left = height - top - reason - Math.max(sheets[0].height, sheets[1].height + foot) - 3 * gap
      if (left >= 72 && sheets.every(({ code }) => code.scrollWidth <= code.clientWidth)) break
    }
    const swans = clamp(left, 48, Math.min(height * 0.32, aboveWater * first.scale)), spare = Math.max(0, left - swans) * 0.4
    last = { middle, horizon: top + spare + reason + gap + swans, scale: swans / aboveWater }
    sheetTop = last.horizon + gap
    shallows = [sheetTop + sheets[0].height + gap, sheetTop + sheets[1].height + foot + gap]
    set("reasons", `${top + spare}px`)
    set("bridge-top", `${sheetTop + sheets[1].height + 8}px`)
  }

  /**
   * The window takes the place of the swans, and the water that the messages cross is between the lines of each side. The
   * numbers of the places in the window are those of its drawing. Returns how high the lines of Swift are.
   */
  function measureMachine({ height, inner, top, gap }: Room): number {
    const webLines = highest(findAll(".talk__line--primo")), swiftLines = highest(findAll(".talk__line--secondo")), pad = gap * 0.75
    const windowTop = top + highest(ways) + gap, left = height - windowTop - webLines - swiftLines - 5 * pad
    const across = Math.min(inner, 520, (left - clamp(height * 0.1, 50, 110)) * 360 / 322), down = across * 322 / 360
    strait = Math.min(left - down, 150)
    const loose = (left - down - strait) / 2, webTop = windowTop + loose + down + pad
    surface = webTop + webLines + pad
    axes = [sheetTop + sheets[0].height / 2, sheetTop + sheets[1].height / 2, windowTop + loose + down / 2]
    set("caption", `${top}px`)
    set("window", `${across}px`)
    set("web-lines", `${webTop}px`)
    set("surface", `${surface}px`)
    set("strait", `${strait}px`)
    set("swift-lines", `${surface + strait + pad}px`)

    // What Swift says goes to what it changes in the window, and what the page says leaves from what was pressed
    const x = (place: number) => middle + (place / 360 - 0.5) * across
    const y = (place: number) => (surface + strait - (windowTop + loose + place / 322 * down)) / strait * 100
    columns = { credit: x(298), cola: x(52.5), question: x(180) }
    for (const [name, place] of Object.entries(columns)) set(`${name}-x`, `${place}px`)
    const credit = y(89), question = y(154)
    places.messages = { first: [0, credit], second: [0, credit], buy: [y(203), 0], paid: [0, credit], asks: [0, question], yes: [y(175), 0] }
    return swiftLines
  }

  /** The place of the swans after `scrolled` pixels, on the way up. */
  function placeOf(now: Progress<Beat>, scrolled: number): Place {
    const move = ease(part(now.sink, 0, 0.8))
    const horizon = Math.max(first.horizon - Math.max(0, scrolled), open.horizon), t = ease(part(first.horizon - horizon, 0, first.horizon - open.horizon || 1))
    return {
      middle: mix(mix(first.middle, open.middle, t), last.middle, move),
      horizon: mix(horizon, last.horizon, move),
      scale: mix(first.scale, last.scale, move),
    }
  }

  function draw(at: number, scrolled: number) {
    const now = progress(beats, at - rise)
    for (const [name, value] of Object.entries(now)) set(name, value.toFixed(4))

    const place = placeOf(now, scrolled), away = ease(part(now.change, 0, 0.8)), { scale } = place
    const x = place.middle - (swansMiddle - drawing.x) * scale - corner.x + away * middle * 2.4, y = place.horizon - aboveWater * scale - corner.y
    emblem.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${(scale / first.scale).toFixed(5)})`
    emblem.style.visibility = away === 1 ? "hidden" : ""
    title.style.transform = `translateY(${-Math.max(0, scrolled).toFixed(2)}px)`
    title.style.visibility = scrolled > first.horizon ? "hidden" : ""

    // The two turns of the sheet are one: half a turn from Swift to the web, and another half to the window
    const turned = ease(now.turn), changed = ease(part(now.change, 0.1, 0.9)), angle = 180 * (turned + changed)
    const axis = mix(mix(axes[0], axes[1], turned), axes[2], changed)
    stage.dataset.face = angle < 90 ? "swift" : angle < 270 ? "web" : "window"
    set("angle", `${angle.toFixed(2)}deg`)
    set("axis", `${axis.toFixed(2)}px`)
    set("edge", clamp(1 - Math.abs(Math.cos(angle * Math.PI / 180)) * 5).toFixed(3))
    // The code goes back to being water as the sheet leaves
    set("swift-code", (now.swift - part(now.turn, 0, 0.14)).toFixed(4))
    set("web-code", (now.web - part(now.change, 0.06, 0.2)).toFixed(4))

    drawWays(at - rise)
    drawCoins(now)
    talk.draw(now, at - rise)
    drawn = () => drawLake(now, place, angle, axis, at)
    drawn()
  }

  /** Each way comes from below as the one before it leaves, with its lines of code. */
  function drawWays(at: number) {
    for (const [index, [from, to]] of [times.tell, times.invoke, times.ask].entries()) {
      const here = part(at, from - 0.1, from + 0.05), gone = index === 2 ? 0 : part(at, to - 0.24, to - 0.1)
      ways[index].style.setProperty("--shown", Math.min(here, 1 - gone).toFixed(3))
      ways[index].style.setProperty("--roll", (1 - here - gone).toFixed(3))
    }
    set("head", Math.min(part(at, 3.75, 3.95), 1 - part(at, times.tell[0] - 0.24, times.tell[0] - 0.1)).toFixed(3))
  }

  /** The coins fall as things do, faster and faster, and spin. */
  function drawCoins(now: Progress<Beat>) {
    for (const [index, coin] of coins.entries()) {
      const t = now[index === 0 ? "coin-1" : "coin-2"], spin = Math.cos(t * t * Math.PI * 3)
      coin.style.transform = `translateY(${(t * t * (surface + 90)).toFixed(1)}px) scaleX(${Math.max(0.06, Math.abs(spin)).toFixed(3)})`
      coin.style.visibility = t === 0 || t === 1 ? "hidden" : ""
    }
  }

  /** What has just fallen in the water that the messages cross, or come out of it. */
  function splashesAt(now: Progress<Beat>, at: number): Splash[] {
    const since = (beat: Span, along: number, screens = 0.3) => part(at, mix(beat[0], beat[1], along), mix(beat[0], beat[1], along) + screens)
    return ([
      { x: columns.credit, t: since(beats["coin-1"], 0.9), force: 1, voice: "secondo" },
      { x: columns.credit, t: since(beats["coin-2"], 0.9), force: 1, voice: "secondo" },
      { x: columns.credit, t: since(beats.first, 0.35), force: 0.45, voice: "secondo" },
      { x: columns.credit, t: since(beats.second, 0.35), force: 0.45, voice: "secondo" },
      { x: columns.credit, t: since(beats.paid, 0.35), force: 0.45, voice: "secondo" },
      { x: columns.cola, t: since(beats.buy, 0.62), force: 0.6, voice: "primo" },
      { x: columns.question, t: since(beats.asks, 0.35), force: 0.45, voice: "secondo" },
      { x: columns.question, t: since(beats.yes, 0.62), force: 0.6, voice: "primo" },
      { x: columns.credit, t: since(beats.receipt, 0, 0.4), force: 0.7, voice: "rule" },
    ] satisfies Splash[]).filter(({ t }) => t > 0 && t < 1)
  }

  function drawLake(now: Progress<Beat>, place: Place, angle: number, axis: number, at: number) {
    const lean = Math.cos(angle * Math.PI / 180), fade = 1 - now.rest
    const drift = (row: number) => 0.6 * place.scale * Math.sin(seconds * 0.6 + row * 0.7)
    const shown = [now.swift - part(now.turn, 0, 0.14), now.web - part(now.change, 0.06, 0.2)].map(value => value * 1.25)
    const waves = splashesAt(now, at - rise).map(splash)

    for (const strand of strands) {
      const { voice, lake, word, strait, wait, isSurface } = strand, face = voice === "secondo" ? 0 : 1
      const sink = ease(part(now.sink, wait * 0.4, wait * 0.4 + 0.6)), changed = ease(part(now.change, wait * 0.35, wait * 0.35 + 0.65))
      const turned = ease(part(now.turn, wait * 0.35, wait * 0.35 + 0.65))
      if (changed === 1 && strait === undefined) continue
      // How much it is in its word: the Swift ones until the sheet turns, and the web's from then
      const written = word === undefined ? 0 : face === 0 ? sink * (1 - turned) : turned
      const left = word === undefined || written < 0.5 ? 1
        : 1 - clamp((shown[face] - (word[0].y - sheets[face].codeTop) / sheets[face].codeHeight) / 0.25)
      if (left <= 0.01 && changed === 0) continue
      const low = isSurface ? place.horizon : mix(mix(place.horizon, shallows[0], sink), shallows[1], turned)
      if (written === 0 && changed === 0 && low + lake[0].y > ink.height + 12) continue
      const flying = Math.sin(Math.PI * written) + Math.sin(Math.PI * changed), sway = drift(lake[0].y)
      ink.brush(voice, lake.map((point, index) => {
        let x = point.x + sway, y = low + point.y, thickness = point.thickness
        if (word !== undefined && written > 0) {
          const target = word[index], top = axis + (sheetTop + target.y - axes[face]) * Math.abs(lean)
          x = mix(x, margin + target.x, written)
          y = mix(y, top, written)
          thickness = mix(thickness, target.thickness, written)
        }
        thickness *= mix(left, 1, part(changed, 0, 0.1))
        if (changed > 0) {
          const target = strait?.[index]
          x = mix(x, (target?.x ?? x) + 10 * Math.sin(at * 2.4 + lake[0].y), changed)
          y = mix(y, surface + (target?.y ?? point.y * 0.4), changed)
          for (const { rise } of waves) y -= rise(x, y - surface)
          thickness = target === undefined ? thickness * (1 - changed) : mix(thickness, target.thickness * (y > stage.clientHeight ? fade : 1), changed)
        }
        return { x, y: y + 6 * flying * Math.sin(x / 50 + lake[0].y), thickness }
      }))
    }
    for (const { draw } of waves) draw(ink, surface)
    ink.paint()
  }

  /** Moves the water of the lake, at a moment in seconds, while the swans are on it. */
  function sway(time: number) {
    seconds = time
    drawn?.()
  }

  function reset() {
    clear()
    for (const element of [emblem, title, ...ways, ...coins]) element.removeAttribute("style")
    for (const name of ["tall", "face"]) delete stage.dataset[name]
    drawn = undefined
    talk.reset()
    ink.paint(true)
  }

  return scene
}

/** Gives each wave of the lake a word to become, or a part of one, and a place in the last lake. */
function weave(waves: LakeWave[], straits: LakeWave[], words: ReturnType<typeof readWords>[], scale: number): Strand[] {
  const places = { rule: [] as Wave[], primo: [] as Wave[], secondo: [] as Wave[] }
  for (const { voice, wave } of straits) places[voice].push(wave)
  const isSurface = (wave: LakeWave) => wave.wave[4].y < 5 * scale

  return (["rule", "primo", "secondo"] as const).flatMap(voice => {
    const own = waves.filter(wave => wave.voice === voice), free = own.filter(wave => !isSurface(wave)).map(({ wave }) => wave)
    const straitOf = new Map(own.map(({ wave }, index) => [wave, places[voice][index]]))
    const still: Strand[] = own.filter(wave => isSurface(wave) || voice === "rule")
      .map(wave => ({ voice, lake: wave.wave, strait: straitOf.get(wave.wave), wait: chance(wave.wave[0].x, wave.wave[0].y), isSurface: isSurface(wave) }))
    if (voice === "rule") return still

    const text = words[voice === "secondo" ? 0 : 1], lines = text.at(-1)!.line + 1
    return [...still, ...pair(free, text).map(({ wave, start, end, word, from, to }) => {
      // Each piece goes a little over the next one, or the wave would show where it's cut
      const over = 1 / (wave[8].x - wave[0].x)
      const cut = (whole: Wave) => Array.from({ length: 6 }, (_, index) => pointOn(whole, clamp(mix(start - over, end + over, index / 5))))
      const strait = straitOf.get(wave)
      return {
        voice, lake: cut(wave), strait: strait && cut(strait), isSurface: false,
        word: Array.from({ length: 6 }, (_, index) => ({ x: mix(word.from, word.to, mix(from, to, index / 5)), y: word.y, thickness: 0.6 })),
        wait: 0.7 * word.line / lines + 0.3 * chance(word.from, word.y),
      }
    })]
  })
}
