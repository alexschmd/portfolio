// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import node from "@astrojs/node";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  output: "server",
  build: { inlineStylesheets: "always" },
  site: "https://schmidalex.de",
  integrations: [sitemap()],
  // Former subpages now live as sections on the start page.
  redirects: {
    "/about": "/#bisher",
    "/projects": "/#projekte",
  },
  adapter: node({
    mode: "standalone",
  }),
  server: {
    allowedHosts: ["schmidalex.de", "alexschmid.dev", ".apps.schmd.dev"],
  },
  vite: {
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});
