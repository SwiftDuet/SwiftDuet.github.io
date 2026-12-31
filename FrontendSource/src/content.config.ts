import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"
import { z } from "astro/zod"

/** The lessons that are written. Their titles and summaries come from LearningPlan.md, by number. */
const lessons = defineCollection({
  loader: glob({ base: "./src/content/lessons", pattern: "*.mdx" }),
  schema: z.object({
    /** The lesson's number in LearningPlan.md. */
    number: z.number().int().positive(),
  }),
})

/** The CLI Tools reference pages. Their order and navigation groups live in src/cli.ts. */
const cli = defineCollection({
  loader: glob({ base: "./src/content/cli", pattern: "*.mdx" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
  }),
})

export const collections = { lessons, cli }
