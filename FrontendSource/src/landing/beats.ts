// The time of the home page, which is the scroll: how far the reader is, in screens, and the beats that it goes through.

/** Where a beat starts and where it ends, in screens of scrolling. */
export type Span = readonly [from: number, to: number]

/** Beats, by name. */
export type Beats<Name extends string = string> = Record<Name, Span>

/** How far each beat is, from 0 to 1. */
export type Progress<Name extends string = string> = Record<Name, number>

export const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value))
export const mix = (from: number, to: number, t: number) => from + (to - from) * t
export const part = (value: number, from: number, to: number) => clamp((value - from) / (to - from))

/** Starts and ends gently. */
export const ease = (t: number) => t * t * (3 - 2 * t)

/** The beats of a longer one, as parts of it: `within([4, 5], { coin: [0, 0.5] })` is `{ coin: [4, 4.5] }`. */
export function within<Name extends string>([from, to]: Span, beats: Beats<Name>): Beats<Name> {
  return map(beats, ([start, end]) => [mix(from, to, start), mix(from, to, end)] as const)
}

/** How far each beat is after `at` screens of scrolling. */
export function progress<Name extends string>(beats: Beats<Name>, at: number): Progress<Name> {
  return map(beats, ([from, to]) => part(at, from, to))
}

/** How many screens of scrolling the beats take. */
export const length = (beats: Beats) => Math.max(...Object.values(beats).map(([, to]) => to))

function map<Name extends string, Result>(beats: Beats<Name>, change: (span: Span) => Result): Record<Name, Result> {
  return Object.fromEntries(Object.entries<Span>(beats).map(([name, span]) => [name, change(span)])) as Record<Name, Result>
}
