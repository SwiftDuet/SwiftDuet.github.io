// The end of the home page in a narrow window: the lines of a stave are the lake again, and the swans come back to it.

import { ease, mix, part } from "../beats"
import type { Scene } from "../motion"
import { emblem as drawing, ripple, type Voice, type Wave } from "../water"
import { Ink } from "./ink"
import { lake, swansMiddle, type LakeWave } from "./lake"

export function finale(section: HTMLElement, water: Record<Voice, Wave[]>, emblem: HTMLElement): Scene {
  const stage = section.querySelector<HTMLElement>(".finale__lake")!, swans = stage.querySelector<HTMLElement>(".finale__swans")!
  const canvas = stage.querySelector("canvas")!, ink = new Ink(canvas)
  let waves: LakeWave[] = [], width = 0, scale = 1, horizon = 0, seconds = 0, last = 0, isDrawn = false

  function measure() {
    // They are the swans of the opening, whose drawing is too large to be twice in the page. What clips their lines has
    // other names here, because that of the opening is hidden by now
    if (swans.childElementCount === 0) {
      swans.innerHTML = emblem.querySelector(".sd-emblem__art > svg")!.outerHTML.replaceAll("#sde-", "#finale-").replaceAll('id="sde-', 'id="finale-')
      for (const path of [...swans.querySelectorAll("svg > path")].slice(0, 3)) path.remove()
    }
    width = stage.clientWidth
    scale = Math.min(width * 0.8 / 285, 1.9)
    horizon = (drawing.horizon - drawing.y) * scale + 8
    swans.style.width = `${drawing.width * scale}px`
    stage.style.height = `${horizon + 88 * scale}px`
    ink.measure()
    waves = lake(water, { middle: width / 2, width, depth: 88 * scale, scale })
  }

  /** `at` is how far the lake is from the top of the window, from -1, when it's about to come in at the bottom, to 0. */
  function draw(at: number) {
    const comes = ease(part(at, -0.72, -0.14))
    const x = width / 2 - (swansMiddle - drawing.x) * scale - (1 - comes) * width * 0.95
    swans.style.transform = `translate(${x.toFixed(2)}px, ${(horizon - (drawing.horizon - drawing.y) * scale).toFixed(2)}px)`
    last = at
    isDrawn = true
    drawLake()
  }

  function drawLake() {
    const drawn = part(last, -0.98, -0.72), t = ease(part(last, -0.8, -0.4)), pitch = 6
    for (const [index, { voice, wave }] of waves.entries()) {
      // Each wave comes from a place of its own in one of the five lines
      const line = horizon + 30 * scale + ((index * 7) % 5 - 2) * pitch, middle = ((index * 0.618) % 1) * width * 1.1 - width * 0.05
      if (middle > drawn * width * 1.1) continue
      ink.brush(voice, ripple(wave, seconds, t * scale).map((point, step) => ({
        x: mix(middle + (step / 8 - 0.5) * 34, point.x, t), y: mix(line, horizon + point.y, t), thickness: mix(0.4, point.thickness, t),
      })))
    }
    ink.paint()
  }

  function sway(time: number) {
    seconds = time
    if (isDrawn) drawLake()
  }

  function reset() {
    isDrawn = false
    swans.replaceChildren()
    for (const element of [stage, swans]) element.removeAttribute("style")
    ink.paint(true)
  }

  return { section, stage, surface: canvas, screens: 0, measure, draw, sway, dye: () => ink.measure(), reset }
}
