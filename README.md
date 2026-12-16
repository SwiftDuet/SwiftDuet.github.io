# Learn

The lessons for learning [SwiftDuet](https://github.com/SwiftDuet/SwiftDuet), published at <https://swiftduet.github.io/Learn/>.

## Structure

```text
README.md
LICENSE
LearningPlan.md               the lessons, in order: the site takes their titles and summaries from here
Examples/                     the applications of the lessons, each a package
FrontendSource/               the site's project: Astro and MDX
  src/content/lessons/        the lessons
  src/figures/                their drawings, in SVG
  src/components/             what the lessons can use: Code, Duet, Animation, Figure, Moments, Mermaid, Callout, Lesson
  src/design/                 copies of tokens.css, bundle.css and the emblem of SwiftDuet's design system: don't edit them
Scripts/                      see Scripts/README.md
.github/workflows/Site.yml    publishes the site on GitHub Pages, on each push to main that changes it
```

## Running an example

Run `swift run` in its directory. Two of them need a step before it. `FortuneCookie`, the example of the cassettes, needs its page packed:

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

`Atlas` is only for macOS. `SnowGlobe`, `NameTag` and `Postbox` have a `Distribute.yaml`, with which `swift run sd-cli bundle -p Mac -o Distributables` makes the application; the links of `Postbox` work only in that one.

## Writing a lesson

1. Write its example in `Examples`, and build it with `swift build`. Divide the code into parts with `// MARK:` comments.
2. Write the lesson in `FrontendSource/src/content/lessons`, as `14-several-windows.mdx`, with its `number` in `LearningPlan.md`. The site then links to it everywhere.
3. Show the code with `<Code file="…" section="…" />`, which reads it from `Examples`, so that the site shows code that compiles. A short piece that isn't in a file goes in `code`; if it has indented lines, in an `export const` before it, because MDX takes away part of the indentation inside a tag.
4. Highlight the lines that the text talks about, a third of them or fewer, with `highlight` in `Code`, or `swiftHighlight` and `webHighlight` in `Duet`. `highlight={["@Tell"]}` takes every line with that text, and `highlight={[{ from: "LocalPage", to: ")" }]}`, the lines from one that starts with the first text to the next that starts with the second. The site doesn't build if there are none.

An animation moves only when the reader asks: `Animation` puts the number of the step in `data-step`, and the drawing's styles show that step.
