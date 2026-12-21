/** The tagline in pieces that never break across lines. */
export const taglineChunks = ["Native desktop apps", "with Swift", "for your logic", "and web technologies", "for your UI."]

/** What SwiftDuet is, in a sentence. */
export const tagline = taglineChunks.join(" ")

/** The version of SwiftDuet that the site is written for, which the examples depend on. */
export const swiftDuetVersion = "1.2.0"

/** The application that the home page offers to try, by its repository on GitHub. */
export const sample = { name: "DuetPaint", repository: "SwiftDuet/DuetPaint" }

/** The addresses outside this site. */
export const links = {
  documentation: "https://swiftduet.github.io/SwiftDuet/",
  samples: "https://github.com/SwiftDuet/SwiftDuet/blob/main/Documentation/SampleApps.md",
  skills: "https://github.com/SwiftDuet/SwiftDuet/tree/main/skills",
  skillsSh: "https://skills.sh",
  gitHub: "https://github.com/SwiftDuet/SwiftDuet",
  releases: "https://github.com/SwiftDuet/SwiftDuet/releases",
  assistant: "https://github.com/SwiftDuet/CreateAppAssistant",
  assistantDownload: "https://github.com/SwiftDuet/CreateAppAssistant/releases/latest",
  source: "https://github.com/SwiftDuet/SwiftDuet.github.io",
}

/** The address of a page of this site, such as `href("Learn/lessons/the-two-halves/")`, under the path where it's published. */
export function href(path = ""): string {
  return `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${path}`
}
