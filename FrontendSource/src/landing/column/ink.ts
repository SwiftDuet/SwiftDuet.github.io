// What draws the water of a narrow window: a canvas, which takes hundreds of waves at every frame in its stride, where an
// SVG would have to read them from a text each time.

import { voices, type Voice, type Wave } from "../water"

const colours: Record<Voice, string> = { rule: "--rule-strong", primo: "--primo", secondo: "--secondo" }

export class Ink {
  readonly canvas: HTMLCanvasElement
  height = 0
  #context: CanvasRenderingContext2D
  #inks: Record<Voice, string> = { rule: "", primo: "", secondo: "" }
  /** What is filled, and what is only a line. */
  #lines!: Record<Voice, Path2D>
  #threads!: Record<Voice, Path2D>
  #isBlank = true

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    this.#context = canvas.getContext("2d")!
    this.#clear()
  }

  /** Takes the size of the canvas's box, and the colours of the theme. */
  measure() {
    // More than twice the pixels of the page is more than the eye sees in lines that move
    const { clientWidth, clientHeight } = this.canvas, density = Math.min(2, devicePixelRatio)
    this.height = clientHeight
    this.canvas.width = Math.round(clientWidth * density)
    this.canvas.height = Math.round(clientHeight * density)
    this.#context.scale(density, density)
    this.#context.lineWidth = 1.2
    this.#context.lineCap = "round"
    const style = getComputedStyle(this.canvas)
    for (const voice of voices) this.#inks[voice] = style.getPropertyValue(colours[voice])
    this.#isBlank = true
  }

  /** Adds a line through the points, as thick at each as it says. */
  brush(voice: Voice, points: Wave) {
    const path = this.#lines[voice], last = points.length - 1
    path.moveTo(points[0].x, points[0].y - points[0].thickness)
    this.#side(path, points, 1, last, -1)
    path.lineTo(points[last].x, points[last].y + points[last].thickness)
    this.#side(path, points, last - 1, 0, 1)
    path.closePath()
  }

  /** Adds a line through the points, of the same thickness in all of it, in whatever direction it goes. */
  thread(voice: Voice, points: { x: number; y: number }[]) {
    const path = this.#threads[voice], last = points.length - 1
    path.moveTo(points[0].x, points[0].y)
    for (let index = 1; index < last; index += 1) {
      const point = points[index], next = points[index + 1]
      path.quadraticCurveTo(point.x, point.y, (point.x + next.x) / 2, (point.y + next.y) / 2)
    }
    path.lineTo(points[last].x, points[last].y)
  }

  /** Goes along one side of a line, from the point after its first to its last, in curves whose joints are half way between the points. */
  #side(path: Path2D, points: Wave, from: number, to: number, sign: 1 | -1) {
    const step = Math.sign(to - from) || 1
    for (let index = from; index !== to; index += step) {
      const point = points[index], next = points[index + step]
      const y = point.y + sign * point.thickness
      path.quadraticCurveTo(point.x, y, (point.x + next.x) / 2, (y + next.y + sign * next.thickness) / 2)
    }
    path.lineTo(points[to].x, points[to].y + sign * points[to].thickness)
  }

  /** Paints the lines that were added since the last time, in the place of those that there were. */
  paint(isEmpty = false) {
    if (isEmpty && this.#isBlank) return
    const { width, height } = this.canvas
    this.#context.save()
    this.#context.resetTransform()
    this.#context.clearRect(0, 0, width, height)
    this.#context.restore()
    for (const voice of voices) {
      this.#context.fillStyle = this.#context.strokeStyle = this.#inks[voice]
      this.#context.fill(this.#lines[voice])
      this.#context.stroke(this.#threads[voice])
    }
    this.#isBlank = isEmpty
    this.#clear()
  }

  #clear() {
    const blank = () => ({ rule: new Path2D(), primo: new Path2D(), secondo: new Path2D() })
    this.#lines = blank()
    this.#threads = blank()
  }
}
