import mdx from "@astrojs/mdx"
import { defineConfig } from "astro/config"

// The site is published on GitHub Pages, at https://swiftduet.github.io/Learn/.
export default defineConfig({
  site: "https://swiftduet.github.io",
  base: "/Learn",
  trailingSlash: "always",
  integrations: [mdx()],
  devToolbar: { enabled: false },
})
