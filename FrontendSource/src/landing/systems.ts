// The same window on the three systems. Two edges cross it, one after the other, and change the screenshot: the
// frame is each system's own, and the page inside is the same.

import { ease, length, part, progress, type Beats } from "./beats"
import type { Scene } from "./motion"

const beats = { windows: [0.45, 1.15], linux: [1.55, 2.25], rest: [2.25, 2.6] } satisfies Beats

export function systems(section: HTMLElement): Scene {
  const find = (selector: string) => section.querySelector<HTMLElement>(selector)!
  const stage = find(".systems__stage"), track = find(".systems__track"), windows = find(".systems__windows")
  const pass = { at: undefined as number | undefined }

  function draw(at: number) {
    const now = progress(beats, at)
    stage.style.setProperty("--windows", ease(now.windows).toFixed(4))
    stage.style.setProperty("--linux", ease(now.linux).toFixed(4))
    stage.dataset.system = now.linux > 0.5 ? "linux" : now.windows > 0.5 ? "windows" : "macos"
  }

  return {
    section, stage, screens: length(beats), draw,
    measure() {},
    flow(follow) {
      const box = track.getBoundingClientRect(), top = parseFloat(getComputedStyle(windows).top)
      if (follow(pass, part(top - box.top, 0, box.height - windows.offsetHeight) * length(beats), 0.0005)) draw(pass.at!)
    },
    reset() {
      pass.at = undefined
      stage.removeAttribute("style")
      delete stage.dataset.system
    },
  }
}
