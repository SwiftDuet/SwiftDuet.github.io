/** Sets the custom properties of an element, and only when they change, because each change makes the browser look again at everything inside it. */
export function propertiesOf(element: HTMLElement) {
  const last = new Map<string, string>()
  return {
    set(name: string, value: number | string) {
      const text = String(value)
      if (last.get(name) === text) return
      last.set(name, text)
      element.style.setProperty(`--${name}`, text)
    },
    clear() {
      last.clear()
      element.removeAttribute("style")
    },
  }
}
