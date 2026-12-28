// What a thing does to the water when it falls in it, or comes out of it: rings that open, drops that jump, and the water
// that goes down and up around it.

import { mix, part } from "../beats"
import type { Voice, Wave } from "../water"
import type { Ink } from "./ink"

/** A splash at `x`, `t` of the way through, from 0 to 1. */
export interface Splash { x: number; t: number; force: number; voice: Voice }

export function splash({ x, t, force, voice }: Splash) {
  /** How much higher the water is at a place, `depth` under the surface. */
  function rise(at: number, depth: number): number {
    const reach = 26 + 70 * t, away = (at - x) / reach
    if (Math.abs(away) > 3) return 0
    return 15 * force * Math.sin(t * 11) * Math.exp(-3.4 * t) * Math.exp(-away * away) * Math.exp(-Math.max(0, depth) / 60)
  }

  function draw(ink: Ink, surface: number) {
    for (let ring = 0; ring < 3; ring += 1) {
      const open = part(t, ring * 0.14, 0.72 + ring * 0.14)
      if (open === 0 || open === 1) continue
      const radius = (14 + 92 * force) * (1 - (1 - open) ** 2.4), thickness = 1.15 * (1 - open) * mix(1, 0.6, ring / 2)
      for (const side of [-1, 1]) ink.brush(voice, arc(x, surface + 5, radius, side * radius * 0.2, thickness))
    }
    if (force < 1 || t > 0.62) return
    // Seven drops go up and to the sides, and fall back
    for (let drop = -3; drop <= 3; drop += 1) {
      const fly = part(t, 0, 0.42 + 0.06 * ((drop + 9) % 3)), high = 52 - 9 * Math.abs(drop) + 7 * ((drop + 9) % 2)
      if (fly === 1) continue
      const left = x + drop * (4 + 15 * fly), top = surface - 4 * high * fly * (1 - fly), size = 2.1 - 0.2 * Math.abs(drop)
      ink.brush(voice, [{ x: left - size, y: top, thickness: 0 }, { x: left, y: top, thickness: size * 1.4 }, { x: left + size, y: top, thickness: 0 }])
    }
  }

  return { rise, draw }
}

/** Half of an ellipse, from its left end to its right one, thicker in the middle. */
function arc(x: number, y: number, across: number, down: number, thickness: number): Wave {
  return Array.from({ length: 15 }, (_, index) => {
    const angle = Math.PI * (1 - index / 14)
    return { x: x + across * Math.cos(angle), y: y + down * Math.sin(angle), thickness: thickness * (0.25 + 0.75 * Math.sin(angle)) }
  })
}
