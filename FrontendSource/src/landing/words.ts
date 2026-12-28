// The code of the home page as the water sees it: words with a place on the stage, and the pieces of waves that become them.

import type { Wave } from "./water"

/** A word of the code, with its place on the stage. */
export interface Word { from: number; to: number; y: number; line: number }

/** A piece of a wave, from `start` to `end` along it, and the piece of a word that it becomes. */
export interface Piece { wave: Wave; start: number; end: number; word: Word; from: number; to: number }

/** The words of some lines of code, with the place of each from the corner of an element, such as the stage. */
export function readWords(lines: Iterable<Element>, stage: Element): Word[] {
  const origin = stage.getBoundingClientRect(), range = document.createRange()
  return [...lines].flatMap((element, line) => {
    const text = element.firstChild as Text
    return [...text.data.matchAll(/\S+/g)].map(word => {
      range.setStart(text, word.index)
      range.setEnd(text, word.index + word[0].length)
      const box = range.getBoundingClientRect()
      return { from: box.left - origin.left, to: box.right - origin.left, y: (box.top + box.bottom) / 2 - origin.top, line }
    })
  })
}

/** Cuts the waves and the words into pieces, in order, so that each piece of a wave has one of a word to become. */
export function pair(waves: Wave[], words: Word[]): Piece[] {
  const waveWidth = (wave: Wave) => wave[8].x - wave[0].x, wordWidth = (word: Word) => word.to - word.from
  const allWaves = waves.reduce((sum, wave) => sum + waveWidth(wave), 0), allWords = words.reduce((sum, word) => sum + wordWidth(word), 0)
  const pieces: Piece[] = []
  let i = 0, j = 0, start = 0, from = 0
  while (i < waves.length && j < words.length) {
    const step = Math.min((1 - start) * waveWidth(waves[i]) / allWaves, (1 - from) * wordWidth(words[j]) / allWords)
    const end = start + step * allWaves / waveWidth(waves[i]), to = from + step * allWords / wordWidth(words[j])
    pieces.push({ wave: waves[i], start, end, word: words[j], from, to })
    start = end
    from = to
    if (start > 1 - 1e-6) { i += 1; start = 0 }
    if (from > 1 - 1e-6) { j += 1; from = 0 }
  }
  return pieces
}
