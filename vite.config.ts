import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Base do GitHub Pages: https://rdrstructural-debug.github.io/portfolio-statica/
export default defineConfig({ base: "/portfolio-statica/", plugins: [react()] });
