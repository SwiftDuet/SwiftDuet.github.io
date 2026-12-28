// The box of sd-cli's last step, drawn from above, in the units of the design system's drawing of it: a cardboard box with
// four flaps, which fold on the edges of its opening.

import { ease, mix, part } from "../beats"

type Point = readonly [x: number, y: number]

/** The corners of the opening, how high the box is under them, and how long the flaps are when they're up. */
const corners = { left: [9, 24.5], back: [24, 17], right: [39, 24.5], front: [24, 32] } satisfies Record<string, Point>
const high = 14, flap = 8.4

/** The edge on which each flap folds, how far it reaches over the opening once it's closed, and how open it is at first, in degrees. */
const flaps: { name: string; edge: [keyof typeof corners, keyof typeof corners]; reach: Point; open: number }[] = [
  { name: "back-left", edge: ["left", "back"], reach: [7.5, 3.75], open: 127 },
  { name: "back-right", edge: ["back", "right"], reach: [-7.5, 3.75], open: 127 },
  { name: "front-left", edge: ["left", "front"], reach: [7.5, -3.75], open: 213 },
  { name: "front-right", edge: ["front", "right"], reach: [-7.5, -3.75], open: 213 },
]

const outline = (...points: Point[]) => `M${points.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L")}Z`
const under = ([x, y]: Point): Point => [x, y + high]

/** The path of each part of the box, by its name in `data-part`, when it's closed so much, from 0 to 1. */
export function boxParts(close: number): Record<string, string> {
  const { left, back, right, front } = corners
  const parts: Record<string, string> = {
    inside: `${outline(left, back, right, front)}M${back.join(" ")}v${high}`,
    left: outline(left, front, under(front), under(left)),
    right: outline(front, right, under(right), under(front)),
  }
  for (const { name, edge, reach, open } of flaps) {
    // Those of the back close first, and those of the front over them
    const t = ease(name.startsWith("back") ? part(close, 0, 0.6) : part(close, 0.4, 1)), angle = mix(open, 0, t) * Math.PI / 180
    const [from, to] = edge.map((name): Point => corners[name])
    const end = ([x, y]: Point): Point => [x + reach[0] * Math.cos(angle), y + reach[1] * Math.cos(angle) - flap * Math.sin(angle)]
    parts[name] = outline(from, to, end(to), end(from))
  }
  return parts
}
