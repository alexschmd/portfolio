import { mkdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { createCanvas, GlobalFonts } from "@napi-rs/canvas";
import { scenes, type Scene } from "../lib/sky.ts";
import { buildSkyline } from "../lib/skyline.ts";
import { paintSky, rainColumns } from "../lib/skyPixels.ts";


const require = createRequire(import.meta.url);
GlobalFonts.registerFromPath(require.resolve("@fontsource-variable/inter/files/inter-latin-wght-normal.woff2"), "Inter");
GlobalFonts.registerFromPath(require.resolve("@fontsource/geist-mono/files/geist-mono-latin-400-normal.woff2"), "Geist Mono");

const skyline = buildSkyline(300, 88, 0.9);
const layers = rainColumns(300, 88);

function render(scene: Scene, dark: boolean) {
  const sky = createCanvas(300, 88);
  const pixels = sky.getContext("2d");
  const frame = pixels.createImageData(sky.width, sky.height);
  paintSky(frame, skyline, layers, scene, dark, 14);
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

const output = new URL("../generated/og/", import.meta.url);
await mkdir(output, { recursive: true });
for (const scene of Object.keys(scenes) as Scene[]) {
  for (const dark of [false, true]) {
    const name = `${scene}-${dark ? "night" : "day"}.png`;
    await writeFile(new URL(name, output), render(scene, dark));
  }
}
