import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { pages } from "./site-pages.js";

export default defineConfig({
  appType: "mpa",
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: Object.fromEntries(
        pages.map(({ id, file }) => [id, resolve(import.meta.dirname, file)]),
      ),
    },
  },
});
