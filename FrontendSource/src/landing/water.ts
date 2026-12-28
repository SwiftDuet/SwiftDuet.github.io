// The emblem's water, which becomes the code of the home page, and closes the page.
//
// It's made of short waves, in rows, each a polygon of 18 points: nine along one side, and nine back along the other.

import { mix } from "./beats"

/** The emblem's drawing: its corner, its width, and the height of the first row of water, where the swans float. */
export const emblem = { x: -8, y: 13.18, width: 347.9, horizon: 154.4 }

/** Whose reflection a wave is: Swift's, the web's, or nobody's. */
export type Voice = "rule" | "primo" | "secondo"

/** The order of the three paths of the water, which are the first of the emblem. */
export const voices: Voice[] = ["rule", "primo", "secondo"]

/** The middle of a wave at nine points along it, and half of its thickness at each. */
export type Wave = { x: number; y: number; thickness: number }[]

/** The water of the emblem, from the text of its SVG. */
export function readWater(svg: string): Record<Voice, Wave[]> {
  const paths = svg.slice(svg.indexOf("</defs>")).matchAll(/<path style="[^"]*" d="([^"]*)"/g)
  return Object.fromEntries(voices.map(voice => [voice, readWaves(paths.next().value![1])])) as Record<Voice, Wave[]>
}

/** The waves of a path, in the order in which a text is read. */
export function readWaves(data: string): Wave[] {
  return data.split("M").filter(Boolean).map(polygon => {
    const numbers = polygon.match(/-?\d*\.?\d+/g)!.map(Number)
    const point = (index: number) => ({ x: numbers[index * 2], y: numbers[index * 2 + 1] })
    return Array.from({ length: 9 }, (_, index) => {
      const near = point(index), far = point(17 - index)
      return { x: (near.x + far.x) / 2, y: (near.y + far.y) / 2, thickness: Math.abs(near.y - far.y) / 2 }
    })
  }).sort((a, b) => Math.round(a[0].y / 3) - Math.round(b[0].y / 3) || a[0].x - b[0].x)
}

/** The point of a wave at a part of its length, from 0 to 1. */
export function pointOn(wave: Wave, along: number): Wave[number] {
  const at = along * 8, step = Math.min(7, Math.floor(at)), between = at - step, near = wave[step], far = wave[step + 1]
  return { x: mix(near.x, far.x, between), y: mix(near.y, far.y, between), thickness: mix(near.thickness, far.thickness, between) }
}

/** Draws a line of some thickness through the points, as the data of a path. */
export function brush(points: Wave): string {
  const side = (sign: number) => points.map(({ x, y, thickness }) => `${x.toFixed(2)} ${(y + sign * thickness).toFixed(2)}`)
  return `M${side(-1).join(" ")} ${side(1).reverse().join(" ")}Z`
}

/** A wave at a moment: it drifts to and fro along its row. A `strength` of 0 leaves it still. */
export function ripple(wave: Wave, seconds: number, strength: number): Wave {
  const drift = strength * 0.6 * Math.sin(seconds * 0.6 + wave[0].y * 0.7)
  return wave.map(point => ({ ...point, x: point.x + drift }))
}

/** The water at the end of the page, as wide as it, in the emblem's units: five lines of a stave that go back to being waves. */
export function closingWater(water: Record<Voice, Wave[]>) {
  const waves = voices.flatMap(voice => water[voice].map(wave => ({ voice, wave })))
  const rows = waves.map(({ wave }) => wave[0].y)
  const top = Math.min(...rows) - 1.5, height = Math.max(...rows) - top + 1.5

  return {
    width: emblem.width,
    height,
    /** The paths at `t`, from the stave, 0, to the waves, 1. With `seconds`, the water moves, and the stave doesn't. */
    draw(t: number, seconds?: number): Record<Voice, string> {
      const paths = { rule: "", primo: "", secondo: "" }
      for (const [index, { voice, wave }] of waves.entries()) {
        // Each wave comes from a place of its own in one of the five lines
        const line = height / 2 + ((index * 7) % 5 - 2) * 1.45
        const middle = ((index * 0.618) % 1) * emblem.width * 1.1 - emblem.width * 0.05
        const moving = seconds === undefined ? wave : ripple(wave, seconds, t)
        paths[voice] += brush(moving.map((point, step) => ({
          x: mix(middle + (step / 8 - 0.5) * emblem.width * 0.09, point.x - emblem.x, t),
          y: mix(line, point.y - top, t),
          thickness: mix(0.12, point.thickness / 2, t),
        })))
      }
      return paths
    },
  }
}
