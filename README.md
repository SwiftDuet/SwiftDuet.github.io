# SwiftDuet's website

The website of [SwiftDuet](https://github.com/SwiftDuet/SwiftDuet), published at <https://swiftduet.github.io/>: the home page, the lessons for learning SwiftDuet, at <https://swiftduet.github.io/Learn/>, and the sample applications, at <https://swiftduet.github.io/Samples/>.

GitHub publishes it at that address only if the repository is called `SwiftDuet.github.io`.

## Structure

```text
README.md
LICENSE
LearningPlan.md               the lessons, in order: the site takes their titles and summaries from here
Examples/                     the applications of the lessons, and SodaMachine, the one of the home page, each a package
FrontendSource/               the site's project: Astro and MDX
  src/landing/                the home page: its parts, their drawings, their styles and their motion
  src/landing/column/         what the home page does in narrow windows
  src/content/lessons/        the lessons
  src/figures/                their drawings, in SVG
  src/components/             what the lessons can use: Code, Duet, Animation, Figure, Moments, Mermaid, Callout, Lesson
  src/design/                 copies of tokens.css, bundle.css and the emblem of SwiftDuet's design system: don't edit them
Scripts/                      see Scripts/README.md
.github/workflows/Site.yml    publishes the site on GitHub Pages, on each push to main that changes it
```

## Running an example

Run `swift run` in its directory. Three of them need a step before it. `FortuneCookie`, the example of the cassettes, needs its page packed:

```bash
swift run sd-cli cassette pack Sources/Frontend -o Sources/FrontendCassette/Main.cassette --c-source
```

`NightSky`, the example of the development server, needs its page built, in `FrontendSource`:

```bash
npm install
```

```bash
npm run build
```

`SodaMachine`, the example of the home page, needs both: first build its page, as that of `NightSky`, and then pack it, as that of `FortuneCookie`.

`Atlas` is only for macOS. `SnowGlobe`, `NameTag`, `Postbox`, `Notebook` and `SodaMachine` have a `Distribute.yaml`, with which `swift run sd-cli bundle -p Mac -o Distributables` makes the application; the links of `Postbox` and the file associations of `Notebook` work only in that one.

The titles of the buttons have capitals, as in "Start the Lessons", though the design system asks for sentence case. Links and headings keep it.

## The home page

The scroll drives its motion, and nothing moves by itself but the hint to scroll, in the first screen, the swans and their water. `src/landing/motion.ts` explains how, and the four ways in which the page moves: for wide windows; for narrow ones, such as phones and tablets held upright; for short ones, such as phones on their side; and for readers who asked for less motion. The beats of a scene, at the top of `overture.ts` and `systems.ts`, and of the files of the same names in `column`, say when each thing happens, in screens of scrolling.

In narrow windows, each scene has a version of its own, in `src/landing/column`. The emblem's water is a lake that fills the window, and its waves become the code, on a sheet that turns over twice: it's Swift's, then the web's, and then the window. The three systems come apart into the page, the web engine and the window. The three steps of `sd-cli` are one drawing, `ToolLine.astro`: the declarations cross a bridge, the page is wound into a cassette, and this goes into a box. To see them, run the site and make the window of the browser narrow.

The windows of the three systems are screenshots of one application, in `src/landing/screenshots`. All are 1116 × 792 pixels, title bar included, without a shadow and with transparent corners, so that each fits exactly over the others. `bar`, in `Systems.astro`, is how high the title bar of each is, in pixels: it stays with the window when this comes apart.

The button for the sample application offers the latest release of DuetPaint on GitHub: `sample`, in `src/site.ts`, says which repository. Under each system, it has a link for each format and processor, and finds the files by parts of their names, such as `-LinuxFlatpak-aarch64-`, or `-Windows-` and the ending `-arm64.zip`: the list is in `src/landing/SampleDownload.astro`, and that repository's workflow and `Distribute.yaml` give the names.

Its code comes from `Examples/SodaMachine`, and its styles count on two limits: no more than 60 characters a line, and 12 lines, in the part of `VendingMachine.swift` that it shows.

## The samples

`src/pages/Samples/index.astro` lists the sample applications, each with a link to its repository. For a new one, add it to `samples`, and its windows to `src/figures/SampleDrawing.astro`.

## Writing a lesson

1. Write its example in `Examples`, and build it with `swift build`. Divide the code into parts with `// MARK:` comments.
2. Write the lesson in `FrontendSource/src/content/lessons`, as `14-several-windows.mdx`, with its `number` in `LearningPlan.md`. The site then links to it everywhere.
3. Show the code with `<Code file="…" section="…" />`, which reads it from `Examples`, so that the site shows code that compiles. A short piece that isn't in a file goes in `code`; if it has indented lines, in an `export const` before it, because MDX takes away part of the indentation inside a tag.
4. Highlight the lines that the text talks about, a third of them or fewer, with `highlight` in `Code`, or `swiftHighlight` and `webHighlight` in `Duet`. `highlight={["@Tell"]}` takes every line with that text, and `highlight={[{ from: "LocalPage", to: ")" }]}`, the lines from one that starts with the first text to the next that starts with the second. The site doesn't build if there are none.

An animation moves only when the reader asks: `Animation` puts the number of the step in `data-step`, and the drawing's styles show that step.
