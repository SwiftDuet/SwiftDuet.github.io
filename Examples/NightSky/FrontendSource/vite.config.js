import { defineConfig } from "vite"

export default defineConfig({
  // Relative paths, because the page's address isn't the same on every platform
  base: "./",

  // The address that ExternalPage opens
  server: { port: 5173, strictPort: true },

  // The directory where LocalPage looks for the page, which keeps its .gitignore
  build: { outDir: "../Sources/NightSky/Frontend", emptyOutDir: false },
})
