import type { APIRoute } from "astro";

export const prerender = true;

const getRobotsTxt = (sitemapUrl: URL) =>
  `User-agent: *\nAllow: /\nDisallow: /weather.json\nSitemap: ${sitemapUrl.href}\n`;

export const GET: APIRoute = ({ site }) => {
  if (!site) {
    return new Response("User-agent: *\nAllow: /\nDisallow: /weather.json\n", {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
      },
    });
  }

  const sitemapUrl = new URL("/sitemap-index.xml", site);

  return new Response(getRobotsTxt(sitemapUrl), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
