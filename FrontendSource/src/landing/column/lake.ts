// The lake of a narrow window: the emblem's water, which goes on under the swans as far as the reader's feet, and from
// one side of the window to the other. Its waves are the emblem's own, longer and further apart the nearer they are.

import { mix } from "../beats"
import type { Voice, Wave } from "../water"

/** A wave of the lake, and how near it is: 0 under the swans, 1 at the reader's feet. */
export interface LakeWave { voice: Voice; near: number; wave: Wave }

/** Where the lake is: the swans' middle, its width and its depth, all in pixels, and how large the swans are. */
export interface Shore { middle: number; width: number; depth: number; scale: number }

/** Where each swan's body meets the water, in the emblem's units. */
const swans = { secondo: [30, 221], primo: [221, 308] } as const
export const swansMiddle = (swans.secondo[0] + swans.primo[1]) / 2

/** A number from 0 to 1 that looks random and is always the same, so that the lake is the same in every visit. */
export function chance(a: number, b: number): number {
  const value = Math.sin(a * 127.1 + b * 311.7) * 43758.5453
  return value - Math.floor(value)
}

/** The waves of the lake, in the order in which a text is read. Their heights are from the first row. */
export function lake(water: Record<Voice, Wave[]>, { middle, width, depth, scale }: Shore): LakeWave[] {
  const shapes = shapesOf(water), waves: LakeWave[] = []
  for (let y = 0, row = 0; y < depth; row += 1) {
    const near = y / depth
    const reach = mix(1, 3.4, Math.sqrt(near)) * scale
    let x = -chance(row, 0) * 20 * reach
    for (let index = 1; x < width; index += 1) {
      const shape = shapes[Math.floor(chance(row, index) * shapes.length)]
      const long = 14 * reach * mix(0.5, 1.5, chance(index, row + 7))
      const voice = voiceAt((x + long / 2 - middle) / scale + swansMiddle, near, chance(row + 3, index))
      waves.push({ voice, near, wave: stretch(shape, x, y, long, mix(0.42, 1.05, near) * Math.sqrt(scale)) })
      x += long + reach * mix(2, 9, chance(index + 5, row))
    }
    y += mix(3.1, 13, near ** 0.8) * scale
  }
  return waves
}

/** The longest of the emblem's waves, which have the most of its hand. */
export const shapesOf = (water: Record<Voice, Wave[]>) => [...water.secondo, ...water.primo].filter(wave => wave[8].x - wave[0].x > 13)

/** Whose reflection there is at `x`, in the emblem's units: they widen, and break up, as the water comes nearer. */
function voiceAt(x: number, near: number, luck: number): Voice {
  const spread = 26 * near, edge = swans.secondo[1] + (luck - 0.5) * 60 * near
  if (luck > 1 - 0.45 * near) return "rule"
  if (x < swans.secondo[0] - spread || x > swans.primo[1] + spread) return "rule"
  return x < edge ? "secondo" : "primo"
}

/** A wave with the shape of another, from `x`, and as long as `long`. */
export function stretch(shape: Wave, x: number, y: number, long: number, thickness: number): Wave {
  const from = shape[0].x, factor = long / (shape[8].x - from), level = (shape[0].y + shape[8].y) / 2
  const thickest = Math.max(...shape.map(point => point.thickness))
  return shape.map(point => ({
    x: x + (point.x - from) * factor,
    y: y + (point.y - level) * factor,
    thickness: point.thickness / thickest * thickness,
  }))
}
