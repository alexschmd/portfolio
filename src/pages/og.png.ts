import type { APIRoute } from "astro";
import { createRequire } from "node:module";
import { createCanvas, GlobalFonts } from "@napi-rs/canvas";
import { isDark, skyAt, type Scene } from "@/lib/sky";
import { buildSkyline } from "@/lib/skyline";
import { paintSky, rainColumns } from "@/lib/skyPixels";
import { createHash } from "node:crypto";
import { previewWeather } from "@/lib/weather";

const require = createRequire(import.meta.url);
GlobalFonts.registerFromPath(require.resolve("@fontsource-variable/inter/files/inter-latin-wght-normal.woff2"), "Inter");
GlobalFonts.registerFromPath(require.resolve("@fontsource/geist-mono/files/geist-mono-latin-400-normal.woff2"), "Geist Mono");

function render(scene: Scene, dark: boolean) {
  const sky = createCanvas(300, 88);
  const pixels = sky.getContext("2d");
  const frame = pixels.createImageData(sky.width, sky.height);
  const skyline = buildSkyline(sky.width, sky.height, 0.9);
  paintSky(frame, skyline, rainColumns(sky.width, sky.height), scene, dark, 14);
  pixels.putImageData(frame, 0, 0);

  const card = createCanvas(1200, 630);
  const ctx = card.getContext("2d");
  ctx.fillStyle = "#0a0b0c";
  ctx.fillRect(0, 0, card.width, card.height);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(sky, 0, 0, 1200, 352);
  ctx.fillStyle = "#fafafa";
  ctx.font = "600 92px Inter";
  ctx.letterSpacing = "-5px";
  ctx.fillText("Alexander Schmid", 84, 498);
  ctx.letterSpacing = "0px";
  ctx.fillStyle = "#bebfc4";
  ctx.font = "41px Inter";
  ctx.fillText("Softwareentwickler", 84, 570);
  ctx.fillStyle = "#aaa";
  ctx.font = '26px "Geist Mono"';
  ctx.textAlign = "right";
  ctx.fillText("schmidalex.de", 1116, 570);
  return card.toBuffer("image/png");
}

// Bounded by the seven scenes and two city lighting states.
const cards = new Map<string, { png: Uint8Array<ArrayBuffer>; etag: string }>();

export const GET: APIRoute = ({ request }) => {
  const { weather, maxAge } = previewWeather();
  const now = Date.now();
  const scene = skyAt(now, weather);
  const dark = isDark(now, weather);
  const key = `${scene}-${dark}`;
  let card = cards.get(key);
  if (!card) {
    const png = new Uint8Array(render(scene, dark));
    const etag = '"' + createHash("sha256").update(png).digest("base64url") + '"';
    card = { png, etag };
    cards.set(key, card);
  }

  const { png, etag } = card;
  const headers = {
    ETag: etag,
    "Cache-Control": `public, max-age=${maxAge}`,
  };
  const tags = request.headers.get("If-None-Match");
  if (tags?.split(",").some(tag => {
    const value = tag.trim();
    return value === "*" || value.replace(/^W\//, "") === etag;
  })) {
    return new Response(null, { status: 304, headers });
  }
  return new Response(png, {
    headers: { ...headers, "Content-Type": "image/png" },
  });
};
