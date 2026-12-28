/** The theme of the site, which Layout.astro defines before the page is drawn. */
interface Window {
  theme: {
    /** "auto", "light" or "dark". */
    choice: string
    /** Applies a choice and keeps it for the next visit. */
    choose(choice: string): void
  }
  /** The way in which the home page moves in this window, which index.astro defines before the page is drawn. */
  chooseMotion(): "stage" | "column" | "flow" | "still"
}
