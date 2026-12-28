// The motion of the home page. The scroll is its only clock: a scene goes through its beats as the reader scrolls, and
// back if they scroll up, and the styles read the beats, as custom properties, and draw them. Only two things move by
// themselves: the hint of the first screen, which says that the page scrolls, and the emblem, where the swans float (in
// the styles) and the water moves (here).
//
// There are three ways to move, which index.astro chooses before the page is drawn, in data-motion:
//
//   stage   a wide window: each scene stays on the screen while the reader scrolls through it
//   flow    a narrow or a short one: the page scrolls as usual, and the drawings follow the scroll
//   still   everything is drawn and nothing moves, for a reader who asked for less motion, or without this script

import { ease, mix, part } from "./beats"
import { overture } from "./overture"
import { systems } from "./systems"
import { brush, closingWater, readWater, ripple, voices, type Voice } from "./water"

/** Takes `thing` towards `target`, and says if it moved. */
export type Follow = (thing: { at: number | undefined }, target: number, closeness: number) => boolean

/** A part of the page that the scroll plays. */
export interface Scene {
  /** The element that's as tall as the scrolling that the scene takes. */
  section: HTMLElement
  /** The part of it that stays on the screen. */
  stage: HTMLElement
  /** How many screens of scrolling it takes. */
  screens: number
  /** Measures what `draw` needs, whenever the window changes. */
  measure(): void
  /** Draws the scene after `at` screens of scrolling, on the stage. */
  draw(at: number): void
  /** Draws what's on the screen, where nothing stays on it. */
  flow(follow: Follow): void
  /** Takes away what the others left, so that the page is whole again. */
  reset(): void
}

export function startLanding(root: HTMLElement) {
  const water = readWater(root.querySelector(".overture__emblem")!.innerHTML)
  const scenes = [overture(root.querySelector<HTMLElement>(".overture")!, water), systems(root.querySelector<HTMLElement>(".systems")!)]
    .map(scene => ({ ...scene, at: undefined as number | undefined }))
  const drawings = [...root.querySelectorAll<HTMLElement>("[data-draw]")].map(element => ({ element, at: undefined as number | undefined }))
  const finale = root.querySelector<HTMLElement>(".finale")!, closing = closingWater(water)

  // The water of the emblem, whose three paths are the first of it, in the order of the voices
  const emblem = root.querySelector<HTMLElement>(".overture__emblem")!, closingSurface = finale.querySelector(".finale__water")!
  const surfaces = [...emblem.querySelectorAll<SVGPathElement>(".sd-emblem__art > svg > path")].slice(0, voices.length)
    .map((path, index) => ({ path, waves: water[voices[index]], still: path.getAttribute("d")! }))
  const inSight = new Set<Element>()

  let motion = "", width = 0, frame = 0, waving = 0
  /** The time of the water, in seconds, or nothing where it's still. */
  let seconds: number | undefined

  function layout() {
    const next = window.chooseMotion()
    // On a phone, the bars of the browser come and go as the page scrolls, and change only the height
    if (next === motion && motion === "flow" && innerWidth === width) return request()
    motion = next
    width = innerWidth
    root.dataset.motion = motion
    for (const scene of scenes) {
      scene.reset()
      scene.at = undefined
      scene.section.style.height = motion === "stage" ? `${(scene.screens + 1) * scene.stage.clientHeight}px` : ""
      if (motion === "stage") scene.measure()
    }
    for (const drawing of drawings) {
      drawing.at = undefined
      drawing.element.style.removeProperty("--drawn")
    }
    seconds = undefined
    for (const { path, still } of surfaces) path.setAttribute("d", still)
    drawWater(1)
    request()
    flowWater()
  }

  function request() {
    if (frame === 0) frame = requestAnimationFrame(tick)
  }

  // The wheel of a mouse goes in jumps, so everything follows the scroll a little behind it
  const follow: Follow = (thing, target, closeness) => {
    const last = thing.at ?? target
    const at = Math.abs(target - last) < closeness ? target : mix(last, target, 0.22)
    if (at !== target) request()
    const isNew = at !== thing.at
    thing.at = at
    return isNew
  }

  function tick() {
    frame = 0
    if (motion === "still") return
    for (const scene of scenes) {
      if (motion === "flow") {
        scene.flow(follow)
        continue
      }
      const top = parseFloat(getComputedStyle(scene.stage).top) - scene.section.getBoundingClientRect().top
      if (follow(scene, top / scene.stage.clientHeight, 0.0005)) scene.draw(scene.at!)
    }
    for (const drawing of drawings) {
      // From when its top comes into the window, to when it's past the middle
      const top = drawing.element.getBoundingClientRect().top
      if (!follow(drawing, part(innerHeight - top, innerHeight * 0.12, innerHeight * 0.62), 0.001)) continue
      drawing.element.style.setProperty("--drawn", drawing.at!.toFixed(4))
      if (drawing.element === finale) drawWater(ease(drawing.at!))
    }
  }

  function drawWater(t: number) {
    const paths = closing.draw(t, seconds)
    for (const path of finale.querySelectorAll<SVGPathElement>("[data-voice]")) path.setAttribute("d", paths[path.dataset.voice as Voice])
  }

  function flowWater() {
    if (waving === 0 && motion !== "still" && inSight.size > 0) waving = requestAnimationFrame(move)
  }

  /** Moves the water that's on the screen, for as long as some of it is. */
  function move(time: number) {
    waving = 0
    if (motion === "still") return
    seconds = time / 1000
    if (inSight.has(emblem)) {
      // It calms down as the reader starts to scroll, so that it's still when it leaves the emblem to become the code
      const strength = motion === "stage" ? 1 - part(scenes[0].at ?? 0, 0, 0.1) : 1
      for (const { path, waves, still } of surfaces) {
        path.setAttribute("d", strength === 0 ? still : waves.map(wave => brush(ripple(wave, seconds!, strength))).join(""))
      }
    }
    if (inSight.has(closingSurface)) drawWater(ease(drawings.find(drawing => drawing.element === finale)!.at ?? 1))
    flowWater()
  }

  const sight = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) inSight[isIntersecting ? "add" : "delete"](target)
    flowWater()
  })
  sight.observe(emblem)
  sight.observe(closingSurface)

  addEventListener("scroll", request, { passive: true })
  addEventListener("resize", layout)
  matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", layout)
  document.fonts.ready.then(() => { motion = ""; layout() })
  layout()
  // The scenes have just made the page longer, so a link to a part of it has to be followed again
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
}
