// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, passthroughImageService } from "astro/config";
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
    // Former address, linked in Lodge 1.0 and the App Store.
    "/lodge/privacy": "/privacy/lodge",
    "/lodge/privacy/en": "/privacy/lodge/en",
  },
  adapter: node({
    mode: "standalone",
  }),
  server: {
    allowedHosts: ["schmidalex.de", "alexschmid.dev", ".apps.schmd.dev"],
  },
  // No image optimisation is used, so the server needs no sharp at runtime.
  image: { service: passthroughImageService() },
  vite: {
    plugins: [
      /** @type {any} */ (tailwindcss()),
      // Bundle every dependency into dist/server, so the Docker image can ship
      // without node_modules. Only for the build: the dev server cannot run
      // bundled CommonJS dependencies ("require is not defined").
      {
        name: "bundle-dependencies",
        apply: "build",
        config: () => ({ ssr: { noExternal: true } }),
      },
    ],
  },
});
