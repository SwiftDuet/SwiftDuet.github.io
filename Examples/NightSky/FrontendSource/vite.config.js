import { defineConfig } from "vite"

export default defineConfig({
  // Emit relative asset paths so builds work under every platform's custom origin
  base: "./",

  // Match the URL passed to ExternalPage during development
  server: { port: 5173, strictPort: true },

  // Write production builds where LocalPage expects them (preserving .gitignore)
  build: { outDir: "../Sources/NightSky/Frontend", emptyOutDir: false },
})
