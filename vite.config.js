import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Relative paths so the built site works at a domain root or in a sub-folder.
  base: "./",
  plugins: [tailwindcss()],
  esbuild: { jsx: "automatic" },
  server: { port: 5173 },
});
