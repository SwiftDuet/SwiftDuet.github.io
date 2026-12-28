// The three systems in a narrow window. The window lies down and comes apart: the page rises from the web engine, and the
// web engine from the window. The two at the bottom change for those of the next system, the page stays, and the three
// come together again, as an application of that system.

import { ease, length, mix, part, progress, type Beats } from "../beats"
import type { Scene } from "../motion"
import { propertiesOf } from "./properties"

/** In screens of scrolling, from when the text has left and the window stops. */
const beats = {
  part1: [0.05, 0.6], change1: [0.7, 1.3], join1: [1.4, 1.95],
  part2: [2.1, 2.65], change2: [2.75, 3.35], join2: [3.45, 4],
  rest: [4, 4.3],
} satisfies Beats

/** How the window lies, in degrees: how far back, and how much to a side. */
const lying = { back: 57, side: 42 }

export function systems(section: HTMLElement): Scene {
  const find = (selector: string) => section.querySelector<HTMLElement>(selector)!
  const stage = find(".systems__stage"), track = find(".systems__track"), table = find(".systems__table")
  const parts = [...section.querySelectorAll<HTMLElement>(".system")]
  const { set, clear } = propertiesOf(stage)

  const scene: Scene = { section, stage, screens: length(beats), measure, draw, reset }
  /** How many pixels the text takes to leave, how far apart the parts go, and how large they are then. */
  let rise = 0, lift = 0, zoom = 1

  function measure() {
    const width = stage.clientWidth, height = stage.clientHeight, isWide = width >= 600
    const window = Math.min(width - (isWide ? 96 : 48), 560), tall = window * 792 / 1116
    set("margin", `${(width - window) / 2}px`)
    set("window", `${window}px`)
    const room = height - table.offsetHeight - (isWide ? 40 : 16)
    set("room", `${room}px`)
    rise = track.offsetTop
    scene.screens = rise / height + length(beats)

    // As large as the room lets them be, with the parts as far from each other as the rest of it does
    const [sin, cos] = [Math.sin(lying.side * Math.PI / 180), Math.cos(lying.side * Math.PI / 180)]
    const flat = Math.cos(lying.back * Math.PI / 180), deep = Math.sin(lying.back * Math.PI / 180)
    zoom = Math.min(1, (width - 20) / (window * cos + tall * sin), room * 0.56 / ((window * sin + tall * cos) * flat))
    lift = Math.min(150, (room - 28 - (window * sin + tall * cos) * flat * zoom) / (2 * deep * zoom))
  }

  function draw(at: number, scrolled: number) {
    const now = progress(beats, at - rise / stage.clientHeight)
    const isSecond = now.join1 === 1, apart = isSecond ? ease(now.part2) - ease(now.join2) : ease(now.part1) - ease(now.join1)
    set("rise", `${-Math.min(rise, Math.max(0, scrolled)).toFixed(2)}px`)
    // It lies down before it comes apart, and gets up after it's together
    const lies = ease(part(apart, 0, 0.75))
    set("back", `${(lying.back * lies).toFixed(2)}deg`)
    set("side", `${((isSecond ? 1 : -1) * lying.side * lies).toFixed(2)}deg`)
    set("zoom", mix(1, zoom, lies).toFixed(4))
    set("lift", `${(lift * ease(part(apart, 0.3, 1))).toFixed(2)}px`)
    set("apart", part(apart, 0.3, 0.5).toFixed(3))
    stage.dataset.side = isSecond ? "right" : "left"
    stage.dataset.system = now.change2 > 0.5 ? "linux" : now.change1 > 0.5 ? "windows" : "macos"

    for (const [index, element] of parts.entries()) {
      const comes = index === 0 ? 1 : index === 1 ? now.change1 : now.change2, goes = index === 0 ? now.change1 : index === 1 ? now.change2 : 0
      const slide = (from: number, to: number) => 1.7 * (ease(part(goes, from, to)) - 1 + ease(part(comes, from, to)))
      element.style.setProperty("--window-slide", slide(0, 0.75).toFixed(4))
      element.style.setProperty("--engine-slide", slide(0.25, 1).toFixed(4))
      // The page of the next system appears over the same page of the last one
      element.style.setProperty("--page", part(comes, 0.35, 0.65).toFixed(3))
      element.style.visibility = comes === 0 || goes === 1 ? "hidden" : ""
    }
  }

  function reset() {
    clear()
    for (const part of parts) for (const name of [...part.style]) if (name !== "--bar") part.style.removeProperty(name)
    for (const name of ["system", "side"]) delete stage.dataset[name]
  }

  return scene
}
