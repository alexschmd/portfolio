// Tech logos from the SVGL API (https://svgl.app), always the current version.
// The server keeps the catalogue and every logo for a day, so visitors never
// talk to SVGL themselves and the page stays fast.

type Route = string | { light: string; dark: string };
type Entry = { title: string; route: Route };

const API = "https://api.svgl.app";
const DAY = 24 * 60 * 60 * 1000;

// Project tags whose SVGL title differs.
const aliases: Record<string, string> = {
  html: "html5",
  css: "css (new)",
  mcp: "model context protocol",
  shadcn: "shadcn/ui",
  "tanstack start": "tanstack",
  "tanstack router": "tanstack",
  "tanstack query": "tanstack",
};

let catalogue: { entries: Map<string, Entry>; expires: number } | undefined;
const logos = new Map<string, { data: string | null; expires: number }>();

async function fetchText(url: string) {
  const response = await fetch(url, { signal: AbortSignal.timeout(4000) });
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response.text();
}

let pending: Promise<Map<string, Entry>> | undefined;

function loadCatalogue() {
  if (catalogue && Date.now() < catalogue.expires) return Promise.resolve(catalogue.entries);
  // Requests arriving at the same time share one download.
  pending ??= refreshCatalogue().finally(() => (pending = undefined));
  return pending;
}

async function refreshCatalogue() {
  try {
    const list: Entry[] = JSON.parse(await fetchText(API));
    const entries = new Map(list.map((entry) => [entry.title.toLowerCase(), entry]));
    catalogue = { entries, expires: Date.now() + DAY };
  } catch {
    // Keep the last catalogue if there is one, and try again in a few minutes.
    catalogue = { entries: catalogue?.entries ?? new Map(), expires: Date.now() + 5 * 60_000 };
  }
  return catalogue.entries;
}

/** Logo for a project tag as a data URL, or null if SVGL has none. */
export async function svglLogo(tag: string): Promise<string | null> {
  const key = tag.toLowerCase();
  const entry = (await loadCatalogue()).get(aliases[key] ?? key);
  if (!entry) return null;
  // The dark variant is the one made for dark backgrounds.
  const url = typeof entry.route === "string" ? entry.route : entry.route.dark;

  const cached = logos.get(url);
  if (cached && Date.now() < cached.expires) return cached.data;
  try {
    const svg = await fetchText(url);
    const data = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
    logos.set(url, { data, expires: Date.now() + DAY });
    return data;
  } catch {
    const stale = cached?.data ?? null;
    logos.set(url, { data: stale, expires: Date.now() + 5 * 60_000 });
    return stale;
  }
}
