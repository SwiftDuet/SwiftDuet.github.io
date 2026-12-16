/** The version of SwiftDuet that the lessons are written for, which the examples depend on. */
export const swiftDuetVersion = "1.0.0"

/** The addresses outside this site. */
export const links = {
  documentation: "https://swiftduet.github.io/SwiftDuet/",
  samples: "https://github.com/SwiftDuet/SwiftDuet/blob/main/Documentation/SampleApps.md",
  gitHub: "https://github.com/SwiftDuet/SwiftDuet",
  releases: "https://github.com/SwiftDuet/SwiftDuet/releases",
  assistant: "https://github.com/SwiftDuet/CreateAppAssistant",
  source: "https://github.com/SwiftDuet/Learn",
}

/** The address of a page of this site, such as `href("lessons/the-two-halves/")`, under the path where it's published. */
export function href(path = ""): string {
  return `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${path}`
}
