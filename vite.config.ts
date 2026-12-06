import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Local (npm run dev): http://127.0.0.1:5180/
// Publicado no GitHub Pages: https://rdrstructural-debug.github.io/portfolio-statica/
export default defineConfig(({ command }) => ({
  base: command === "serve" ? "/" : "/portfolio-statica/",
  plugins: [react()],
}));
