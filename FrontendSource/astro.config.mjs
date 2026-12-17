import mdx from "@astrojs/mdx"
import { defineConfig } from "astro/config"

// The site is published on GitHub Pages, at https://swiftduet.github.io/. The repository has to be called
// SwiftDuet.github.io: GitHub publishes the pages of any other under a path with its name.
export default defineConfig({
  site: "https://swiftduet.github.io",
  trailingSlash: "always",
  integrations: [mdx()],
  devToolbar: { enabled: false },
})
