import { readFileSync } from "node:fs"
import { join } from "node:path"

/** Reads a text file of the repository, such as `Examples/Hello/Package.swift`. npm runs in FrontendSource. */
export function readRepositoryFile(path: string): string {
  return readFileSync(join(process.cwd(), "..", path), "utf8")
}

/**
 * Reads a file of `Examples`, or the part of it under one of its `// MARK:` comments, without the comment and the
 * indentation. So the code that the site shows is the code that compiles. A section that ends inside a declaration is
 * closed, with `// …` in the place of what it leaves out.
 */
export function readExample(file: string, section?: string): string {
  const text = readRepositoryFile(join("Examples", file))
  if (section === undefined) return text.trimEnd()

  const lines = text.split("\n")
  const isMark = (line: string) => line.trimStart().startsWith("// MARK:")
  const start = lines.findIndex(line => line.trim() === `// MARK: ${section}`)
  if (start < 0) throw new Error(`Examples/${file} has no section "${section}"`)
  const length = lines.slice(start + 1).findIndex(isMark)
  const body = lines.slice(start + 1, length < 0 ? undefined : start + 1 + length)

  const indentations = body.filter(line => line.trim() !== "").map(line => line.length - line.trimStart().length)
  const indentation = Math.min(...indentations)
  const code = body.map(line => line.slice(indentation)).join("\n").trim()
  const isOpen = code.split("{").length > code.split("}").length
  return isOpen ? `${code}\n\n    // …\n}` : code
}
