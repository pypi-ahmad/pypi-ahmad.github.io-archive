import { defineConfig } from "astro/config";
import react from "@astrojs/react";

// Static output for GitHub Pages: each route builds to dist/<route>/index.html, plus dist/404.html.
export default defineConfig({
  site: "https://pypi-ahmad.github.io",
  output: "static",
  trailingSlash: "ignore",
  build: { format: "directory" },
  integrations: [react()],
  devToolbar: { enabled: false },
});
