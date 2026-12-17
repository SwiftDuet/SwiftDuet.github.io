import { readFileSync } from "node:fs"
import { join } from "node:path"

/** Reads a text file of the repository, such as `Examples/Hello/Package.swift`. npm runs in FrontendSource. */
export function readRepositoryFile(path: string): string {
  return readFileSync(join(process.cwd(), "..", path), "utf8")
}

/**
 * Reads a file of `Examples`, or the part of it under one of its `// MARK:` comments, without the comment and the
 * indentation. So the code that the site shows is the code that compiles. A section that ends inside a declaration is
 * closed.
 */
export function readExample(file: string, section?: string): string {
  const text = readRepositoryFile(join("Examples", file))
  if (section === undefined) return text.trimEnd()

  const lines = text.split("\n")
  // In YAML, a comment starts with #
  const markOf = (line: string) => /^\s*(?:\/\/|#) MARK: (.+)$/.exec(line)?.[1].trim()
  const isMark = (line: string) => markOf(line) !== undefined
  const start = lines.findIndex(line => markOf(line) === section)
  if (start < 0) throw new Error(`Examples/${file} has no section "${section}"`)
  const length = lines.slice(start + 1).findIndex(isMark)
  const body = lines.slice(start + 1, length < 0 ? undefined : start + 1 + length)

  const indentations = body.filter(line => line.trim() !== "").map(line => line.length - line.trimStart().length)
  const indentation = Math.min(...indentations)
  return closed(body.map(line => line.slice(indentation)).join("\n").trim())
}

/** Reads a file of `Examples` from its start to the first line that has `last`, without its `// MARK:` comments, closed as `readExample` does. */
export function readExampleTo(file: string, last: string): string {
  const lines = readRepositoryFile(join("Examples", file)).replace(/^\/\/ MARK: .+\n\n/gm, "").split("\n")
  const end = lines.findIndex(line => line.includes(last))
  if (end < 0) throw new Error(`Examples/${file} has no line with "${last}"`)
  return closed(lines.slice(0, end + 1).join("\n"))
}

/** A piece of code that ends inside a declaration, closed, with `// …` in the place of what it leaves out. */
function closed(code: string): string {
  const depth = code.split("{").length - code.split("}").length
  if (depth <= 0) return code
  const closings = Array.from({ length: depth }, (_, index) => " ".repeat(4 * (depth - 1 - index)) + "}")
  return [code, "", " ".repeat(4 * depth) + "// …", ...closings].join("\n")
}

/** The lines of a piece of code to highlight: those that have a text, or those from one that starts with `from` to the next that starts with `to`. */
export type Highlight = string | { from: string; to: string }

/** The indexes of the lines of `code` that `highlights` chooses. Each of them has to find something, so that none is lost when an example changes. */
export function highlightedLines(code: string, highlights: Highlight[] = []): Set<number> {
  const lines = code.split("\n")
  return new Set(highlights.flatMap(highlight => {
    const indexes = typeof highlight === "string"
      ? lines.keys().filter(index => lines[index].includes(highlight)).toArray()
      : range(lines, highlight.from, highlight.to)
    if (indexes.length === 0) throw new Error(`No lines to highlight: ${JSON.stringify(highlight)}`)
    return indexes
  }))
}

/** The indexes of the lines from the first that starts with `from` to the next that starts with `to`, without the indentation. */
function range(lines: string[], from: string, to: string): number[] {
  const start = lines.findIndex(line => line.trimStart().startsWith(from))
  const end = lines.findIndex((line, index) => index > start && line.trimStart().startsWith(to))
  return start < 0 || end < 0 ? [] : Array.from({ length: end - start + 1 }, (_, offset) => start + offset)
}
