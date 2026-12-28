// The motion of the home page. The scroll is its only clock: a scene goes through its beats as the reader scrolls, and
// back if they scroll up, and the styles read the beats, as custom properties, and draw them. Only two things move by
// themselves: the hint of the first screen, which says that the page scrolls, and the emblem, where the swans float (in
// the styles) and the water moves (here), as does the lake that it opens into in a narrow window.
//
// There are four ways to move, which index.astro chooses before the page is drawn, in data-motion:
//
//   stage   a wide window: each scene stays on the screen while the reader scrolls through it
//   column  a narrow one, such as a phone's or that of a tablet held upright: the same, with scenes made for it, in column/
//   flow    a short one: the page scrolls as usual, and the drawings follow the scroll
//   still   everything is drawn and nothing moves, for a reader who asked for less motion, or without this script

import { ease, mix, part } from "./beats"
import { finale as narrowFinale } from "./column/finale"
import { overture as narrowOverture } from "./column/overture"
import { systems as narrowSystems } from "./column/systems"
import { tool as narrowTool } from "./column/tool"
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
  /** How many screens of scrolling it takes, which `measure` can change, or 0 if it passes with the page. */
  screens: number
  /** Measures what `draw` needs, whenever the window changes. */
  measure(): void
  /** Draws the scene after `at` screens of scrolling, on the stage. `scrolled` is how far the page is, in pixels, ahead of what follows it. */
  draw(at: number, scrolled: number): void
  /** Draws what's on the screen, where nothing stays on it. */
  flow?(follow: Follow): void
  /** Draws the water of the scene at a moment, in seconds, while its surface is on the screen. */
  sway?(seconds: number): void
  surface?: Element
  /** Takes the colours of the theme again, when it changes. */
  dye?(): void
  /** Takes away what the others left, so that the page is whole again. */
  reset(): void
}

export function startLanding(root: HTMLElement) {
  const water = readWater(root.querySelector(".overture__emblem")!.innerHTML)
  const find = (selector: string) => root.querySelector<HTMLElement>(selector)!
  const played = (scenes: Scene[]) => scenes.map(scene => ({ scene, at: undefined as number | undefined }))
  const wide = played([overture(find(".overture"), water), systems(find(".systems"))])
  const narrow = played([
    narrowOverture(find(".overture"), water), narrowSystems(find(".systems")), narrowTool(find(".tool"), water),
    narrowFinale(find(".finale"), water, find(".overture__emblem")),
  ])
  let plays = wide
  const drawings = [...root.querySelectorAll<HTMLElement>("[data-draw]")].map(element => ({ element, at: undefined as number | undefined }))
  const finale = find(".finale"), closing = closingWater(water)

  // The water of the emblem, whose three paths are the first of it, in the order of the voices
  const emblem = find(".overture__emblem"), closingSurface = finale.querySelector(".finale__water")!
  const surfaces = [...emblem.querySelectorAll<SVGPathElement>(".sd-emblem__art > svg > path")].slice(0, voices.length)
    .map((path, index) => ({ path, waves: water[voices[index]], still: path.getAttribute("d")! }))
  const inSight = new Set<Element>()

  let motion = "", width = 0, height = 0, stageTop = 0, stageHeight = 0, frame = 0, waving = 0
  /** The time of the water, in seconds, or nothing where it's still. */
  let seconds: number | undefined

  function layout() {
    // On a phone, the bars of the browser come and go as the page scrolls. They change only the height, and not by so much
    const isNudge = matchMedia("(pointer: coarse)").matches && innerWidth === width && Math.abs(innerHeight - height) < 160
    const chosen = window.chooseMotion(), next = isNudge && (motion === "flow" || motion === "column") && chosen !== "still" ? motion : chosen
    if (next === motion && innerWidth === width && (motion === "flow" || motion === "column" && plays[0].scene.stage.clientHeight === stageHeight)) return request()
    for (const { scene } of plays) scene.reset()
    motion = next
    width = innerWidth
    height = innerHeight
    root.dataset.motion = motion
    // The sections that stay tall are so all along: if the page were short for a moment, it would lose its place
    const isPinned = motion === "stage" || motion === "column", last = plays
    plays = motion === "column" ? narrow : wide
    for (const { scene: { section } } of last) if (!isPinned || !plays.some(({ scene }) => scene.section === section)) section.style.height = ""
    for (const play of plays) {
      const { scene } = play
      play.at = undefined
      if (!isPinned) continue
      scene.measure()
      if (scene.screens > 0) scene.section.style.height = `${(scene.screens + 1) * scene.stage.clientHeight}px`
    }
    stageTop = parseFloat(getComputedStyle(plays[0].scene.stage).top)
    stageHeight = plays[0].scene.stage.clientHeight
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
    for (const play of plays) {
      const { scene } = play
      if (motion === "flow") {
        scene.flow?.(follow)
        continue
      }
      const scrolled = stageTop - scene.section.getBoundingClientRect().top
      if (follow(play, scrolled / stageHeight, 0.0005)) scene.draw(play.at!, scrolled)
    }
    for (const drawing of drawings) {
      // From when its top comes into the window, to when it's past the middle
      const top = drawing.element.getBoundingClientRect().top
      if (!follow(drawing, part(innerHeight - top, innerHeight * 0.12, innerHeight * 0.62), 0.001)) continue
      drawing.element.style.setProperty("--drawn", drawing.at!.toFixed(4))
      if (drawing.element === finale && motion !== "column") drawWater(ease(drawing.at!))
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
    if (motion === "column") {
      for (const { scene } of plays) if (scene.surface && inSight.has(scene.surface)) scene.sway?.(seconds)
    } else if (inSight.has(emblem)) {
      // It calms down as the reader starts to scroll, so that it's still when it leaves the emblem to become the code
      const strength = motion === "stage" ? 1 - part(plays[0].at ?? 0, 0, 0.1) : 1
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
  for (const surface of [emblem, closingSurface, ...narrow.flatMap(({ scene }) => scene.surface ?? [])]) sight.observe(surface)

  addEventListener("scroll", request, { passive: true })
  addEventListener("resize", layout)
  matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", layout)
  new MutationObserver(() => {
    for (const play of plays) {
      play.scene.dye?.()
      play.at = undefined
    }
    request()
  }).observe(document.documentElement, { attributeFilter: ["data-theme"] })
  document.fonts.ready.then(() => { motion = ""; layout() })
  layout()
  // The scenes have just made the page longer, so a link to a part of it has to be followed again
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
}
