import { defineMiddleware } from "astro:middleware";

// Send www to the bare domain, so search engines see one address only.
export const onRequest = defineMiddleware(({ isPrerendered, request, site, url }, next) => {
  if (isPrerendered) return next();

  const host = request.headers.get("host")?.toLowerCase().replace(/:\d+$/, "");
  if (!site || host !== `www.${site.hostname}`) return next();

  const target = new URL(site);
  target.pathname = url.pathname;
  target.search = url.search;
  return new Response(null, {
    status: 301,
    headers: { Location: target.href, "Cache-Control": "public, max-age=3600" },
  });
});
