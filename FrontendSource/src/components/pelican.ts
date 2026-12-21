// The pose of the pelican on its bicycle, for a turn of the cranks. Pelican.astro draws the first pose, and its script
// draws the others as the pelican pedals: the legs follow the pedals, the wheels and the chainring turn, and bar lines go
// by on the stave under the wheels.

/** The turn of the cranks, in radians, that the drawing starts at and that it keeps without motion. */
export const restingTurn = 0.7

/** How long a turn of the cranks takes, in seconds. */
export const secondsPerTurn = 2.4

/** The bottom bracket, where the cranks turn, and the length of a crank. */
const crankCentre = { x: 226, y: 276 }
const crankLength = 31

/** The hip, where both legs start, and the lengths of the thigh and the shin. */
const hip = { x: 228, y: 182 }
const thigh = 58
const shin = 72

/** The bar lines that go by on the stave: how many there are, how far apart, and the ends of the stave. */
const barCount = 4
const barSpacing = 144
const staveStart = 24
const staveEnd = 456

interface Point { x: number; y: number }

/** What changes from one pose to the next: the `d` of the paths and the `transform` of the groups, by their names. */
export interface Pose {
  nearLeg: string
  farLeg: string
  nearFoot: string
  farFoot: string
  crank: string
  ring: string
  rearSpokes: string
  frontSpokes: string
  rider: string
  /** The `d` of each bar line, and `undefined` for one that's off the stave. */
  bars: (string | undefined)[]
}

const number = (value: number) => value.toFixed(1)

/** The knee between `from` and `to`: of the two places where the thigh and the shin meet, the one in front. */
function knee(from: Point, to: Point): Point {
  const dx = to.x - from.x, dy = to.y - from.y
  const distance = Math.min(Math.hypot(dx, dy), thigh + shin - 0.01)
  const along = (thigh * thigh - shin * shin + distance * distance) / (2 * distance)
  const across = Math.sqrt(Math.max(0, thigh * thigh - along * along))
  const middle = { x: from.x + along * dx / distance, y: from.y + along * dy / distance }
  const one = { x: middle.x - across * dy / distance, y: middle.y + across * dx / distance }
  const other = { x: middle.x + across * dy / distance, y: middle.y - across * dx / distance }
  return one.x > other.x ? one : other
}

/** The pose after `turn` radians of the cranks. */
export function pose(turn: number): Pose {
  const near = { x: crankCentre.x + crankLength * Math.cos(turn), y: crankCentre.y + crankLength * Math.sin(turn) }
  const far = { x: crankCentre.x - crankLength * Math.cos(turn), y: crankCentre.y - crankLength * Math.sin(turn) }
  // The pelican rises a little with each stroke of the pedals, twice a turn.
  const lift = 1.2 * Math.sin(2 * turn)
  const top = { x: hip.x, y: hip.y + lift }
  const leg = (pedal: Point) => {
    const bend = knee(top, pedal)
    return `M${number(top.x)} ${number(top.y)}L${number(bend.x)} ${number(bend.y)}L${number(pedal.x)} ${number(pedal.y)}`
  }
  const foot = (pedal: Point) =>
    `M${number(pedal.x - 10)} ${number(pedal.y + 3)}H${number(pedal.x + 10)}` +
    `M${number(pedal.x - 12)} ${number(pedal.y)}H${number(pedal.x + 12)}L${number(pedal.x + 2)} ${number(pedal.y - 10)}Z`
  const degrees = (radians: number) => number(radians * 180 / Math.PI)
  // The wheels turn twice for each turn of the cranks, and roll 60 units, their radius, for each radian they turn.
  const wheelTurn = 2 * turn
  const rolled = wheelTurn * 60
  const loop = barCount * barSpacing
  const bars = Array.from({ length: barCount }, (_, index) => {
    const x = staveStart + (((index * barSpacing - rolled) % loop) + loop) % loop
    return x <= staveEnd ? `M${number(x)} 328V352` : undefined
  })
  return {
    nearLeg: leg(near),
    farLeg: leg(far),
    nearFoot: foot(near),
    farFoot: foot(far),
    crank: `M${number(far.x)} ${number(far.y)}L${number(near.x)} ${number(near.y)}`,
    ring: `rotate(${degrees(turn)} ${crankCentre.x} ${crankCentre.y})`,
    rearSpokes: `rotate(${degrees(wheelTurn)} 128 268)`,
    frontSpokes: `rotate(${degrees(wheelTurn)} 352 268)`,
    rider: `translate(0 ${number(lift)})`,
    bars,
  }
}
