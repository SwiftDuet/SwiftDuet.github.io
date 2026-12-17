import { defineConfig } from "vite"

export default defineConfig({
  // Emit relative asset paths so builds work under every platform's custom origin
  base: "./",

  // Write the page where sd-cli packs it from (preserving .gitignore)
  build: { outDir: "../Sources/Frontend", emptyOutDir: false },
})
