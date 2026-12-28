// The tape of the cassette in sd-cli's drawing, as it's wound on its reel. Its places are in the units of that drawing, and
// a place along the tape is how much of it is wound before.

/** The drawing's size, where the reel that takes the tape is, from which radius it's wound, and how thick it is. */
export const cassette = { width: 320, height: 204, reel: { x: 216, y: 112 }, from: 20, thickness: 2.7 }

const radiusAt = (tape: number) => Math.sqrt(cassette.from ** 2 + tape * cassette.thickness / Math.PI)

/** How many times the reel has turned when there's so much tape on it. */
export const turnsAt = (tape: number) => (radiusAt(tape) - cassette.from) / cassette.thickness

/** Where a place of the tape is when there's so much on the reel: what arrives does it on the right, and turns from there. */
export function wind(place: number, tape: number) {
  const angle = (turnsAt(tape) - turnsAt(place)) * 2 * Math.PI, radius = radiusAt(place)
  return { x: cassette.reel.x + radius * Math.cos(angle), y: cassette.reel.y + radius * Math.sin(angle) }
}
