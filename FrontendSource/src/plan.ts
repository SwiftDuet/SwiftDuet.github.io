import { getCollection } from "astro:content"
import { readRepositoryFile } from "./repository"
import { href } from "./site"

/** A lesson of the plan, written or not. */
export interface Lesson {
  number: number
  /** The title, in Markdown: it can have code between backticks. */
  title: string
  /** What the lesson is about, in Markdown. */
  summary: string
  slug: string
  /** The lesson's page, or `null` if it isn't written yet. */
  href: string | null
}

/** A group of lessons: Primary, Secondary or Tertiary. */
export interface Group {
  name: string
  description: string
  lessons: Lesson[]
}

/** Reads the groups and the lessons from LearningPlan.md, which is the only place that lists them. */
export async function readPlan(): Promise<Group[]> {
  const written = new Set((await getCollection("lessons")).map(entry => entry.data.number))
  const groups: Group[] = []
  for (const line of readRepositoryFile("LearningPlan.md").split("\n")) {
    const heading = /^## (.+?): (.+)$/.exec(line)
    if (heading) {
      const description = heading[2]
      groups.push({
        name: heading[1],
        description: description[0].toUpperCase() + description.slice(1),
        lessons: [],
      })
      continue
    }
    const row = /^\| (\d+) \| (.+?) \| (.+?) \|$/.exec(line)
    if (row) {
      const number = Number(row[1])
      const slug = slugOf(row[2])
      groups.at(-1)?.lessons.push({
        number,
        title: row[2],
        summary: row[3],
        slug,
        href: written.has(number) ? href(`Learn/lessons/${slug}/`) : null,
      })
    }
  }
  return groups
}

/** The part of the address that names a lesson: "Publishing state with `@Tell`" is publishing-state-with-tell. */
function slugOf(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
}

/** The Markdown of a title or a summary as HTML: text, and code between backticks. */
export function inlineHTML(markdown: string): string {
  const html = markdown.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  // The pieces between backticks, at the odd places, are code, which keeps its quotes
  return html.split("`")
    .map((piece, index) => index % 2 === 1 ? `<code class="sd-code-inline">${piece}</code>` : typographic(piece))
    .join("")
}

/** A text with the apostrophes that Markdown gives the rest of the page. */
export function typographic(text: string): string {
  return text.replaceAll("'", "’")
}

/** The Markdown of a title or a summary as plain text. */
export function plainText(markdown: string): string {
  return markdown.replaceAll("`", "")
}
