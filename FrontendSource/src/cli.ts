import { href } from "./site"

export interface CliPage {
  /** URL slug under `/CLI-Tools/<slug>/`, matching the MDX filename in `src/content/cli/`. */
  slug: string
  /** Short label shown in the sidebar and page index. */
  navTitle: string
  /** Full page heading. */
  title: string
  /** One-sentence summary for cards and meta descriptions. */
  summary: string
  /** Optional CLI command or filename badge shown above the title. */
  kicker: string
  /** Resolved URL path. */
  href: string
}

export interface CliGroup {
  name: string
  description: string
  pages: CliPage[]
}

const rawGroups: { name: string; description: string; pages: Omit<CliPage, "href">[] }[] = [
  {
    name: "Overview",
    description: "How to run sd-cli, inspect its version, and choose between direct CLI invocations and SwiftPM plugins.",
    pages: [
      {
        slug: "overview",
        navTitle: "Getting started",
        title: "Getting started with sd-cli",
        kicker: "sd-cli",
        summary: "Run `sd-cli` through SwiftPM, see what each subcommand does, and decide when to use the SwiftPM plugins.",
      },
    ],
  },
  {
    name: "Code Generation",
    description: "Generate typed JavaScript, TypeScript, and SwiftDuetTesting bindings directly from your @Exposed window classes.",
    pages: [
      {
        slug: "generate",
        navTitle: "sd-cli generate",
        title: "Generating frontend bindings and test helpers",
        kicker: "sd-cli generate",
        summary: "Generate typed TypeScript or JavaScript frontend bindings and `SwiftDuetTesting` test helpers from your `@Exposed` window classes.",
      },
    ],
  },
  {
    name: "Asset Cassettes",
    description: "Pack web assets into compressed, integrity-checked .cassette archives and embed them directly in your executable.",
    pages: [
      {
        slug: "cassette",
        navTitle: "sd-cli cassette",
        title: "Packing and inspecting asset cassettes",
        kicker: "sd-cli cassette",
        summary: "Pack web assets into compressed `.cassette` archives, inspect or extract them, and embed them directly in your executable.",
      },
    ],
  },
  {
    name: "App Bundler",
    description: "Compile release builds and package native distributables for macOS, Windows, and Linux from a single Distribute.yaml file.",
    pages: [
      {
        slug: "bundle",
        navTitle: "sd-cli bundle",
        title: "Building distributable applications",
        kicker: "sd-cli bundle",
        summary: "Compile release builds into native distributables for macOS, Windows, and Linux, and keep `AppIdentity.swift` in sync with your profiles.",
      },
      {
        slug: "distribute-yaml",
        navTitle: "Distribute.yaml",
        title: "Distribute.yaml configuration reference",
        kicker: "Configuration",
        summary: "Define reusable profiles, inheritance, macros, identity, licenses, and compiler options shared across platforms in `Distribute.yaml`.",
      },
      {
        slug: "macos",
        navTitle: "macOS",
        title: "Packaging and distributing for macOS",
        kicker: "MacOSAppBundle",
        summary: "Configure `.app` bundles, `Info.plist`, App Sandbox capabilities, privacy manifests, code signing, notarization, `.dmg` disk images, and Mac App Store `.pkg` installers.",
      },
      {
        slug: "windows",
        navTitle: "Windows",
        title: "Packaging and distributing for Windows",
        kicker: "WindowsExeFolder",
        summary: "Configure Windows application folders, single-file `wrappe` executables, `.zip` archives, Authenticode signing, and `.msix` or `.msixbundle` installers.",
      },
      {
        slug: "linux",
        navTitle: "Linux",
        title: "Packaging and distributing for Linux",
        kicker: "LinuxElfFolder",
        summary: "Configure Linux application folders, `.desktop` entries, `wrappe` executables, `.tar` archives, and sandboxed Flatpak packages.",
      },
    ],
  },
]

export const cliGroups: CliGroup[] = rawGroups.map(group => ({
  ...group,
  pages: group.pages.map(page => ({
    ...page,
    href: href(`CLI-Tools/${page.slug}/`),
  })),
}))

export const cliPages: CliPage[] = cliGroups.flatMap(group => group.pages)
