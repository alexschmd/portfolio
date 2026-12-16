import { scenes, type Scene } from "./sky.ts";
import { hash, WINDOW, BEACON } from "./skyline.ts";

const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const windowLight = [242, 201, 138];
export const beaconLight = [255, 77, 61];
const ground = [10, 11, 12]; // --color-void

export function makePalette(scene: Scene) {
  return [0, ...scenes[scene].colors].map((rgb) => [rgb >> 16, (rgb >> 8) & 255, rgb & 255]);
}

// Smooth value noise for the drifting cloud layer.
function noise(x: number, y: number) {
  const ix = Math.floor(x), iy = Math.floor(y);
  const key = ix + iy * 997;
  const smooth = (v: number) => v * v * (3 - 2 * v);
  const u = smooth(x - ix), v = smooth(y - iy);
  const row = (n: number) => hash(n) * (1 - u) + hash(n + 1) * u;
  return row(key) * (1 - v) + row(key + 997) * v;
}

export function rainColumns(width: number, height: number) {
  return Array.from({ length: width + height }, (_, i) =>
    hash(i) > 0.72 ? hash(i + 971) : -1);
}

export function paintSky(
  frame: { width: number; height: number; data: Uint8ClampedArray },
  skyline: Uint8Array,
  columns: number[],
  scene: Scene,
  dark: boolean,
  t: number,
  palette = makePalette(scene),
) {
  const sky = scenes[scene];
  const { width, height, data } = frame;
  const rain = scene === "rain" || scene === "storm";
  // Lightning: a short flash every few seconds during storms.
  const flash = scene === "storm" && t % 7 < 0.12 ? 0.35 : 0;
  const blink = Math.sin(t * 3) > 0.2;

  for (let y = 0; y < height; y++) {
    const v = 1 - y / height;
    let left = 0, right = 0;
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const cell = skyline[y * width + x];
      if (cell) {
        let color: number[] | null = null;
        if (cell === WINDOW && dark && hash(x * 31.7 + y * 7.3) > 0.8) color = windowLight;
        if (cell === BEACON && dark && blink) color = beaconLight;
        // Buildings are drawn in the page colour, so the glow behind
        // the canvas never shines through them.
        color ??= ground;
        data[i] = color[0];
        data[i + 1] = color[1];
        data[i + 2] = color[2];
        data[i + 3] = 255;
        continue;
      }

      if (x % 12 === 0) {
        const u = (x + 12) / height + t * 0.022 * sky.wind;
        const warp = noise(u * 0.7, v * 1.3 + t * 0.01 * sky.wind);
        left = right;
        const cloud = noise(u + warp, v * 2 + warp) * 0.65
          + noise(u * 3 + warp, v * 5) * 0.24 + noise(u * 9, v * 16) * 0.11;
        const haze = Math.max(0, Math.min(1, (cloud - 0.3) * 2.6));
        const dx = (x + 12 - width * sky.sun) / height / 2;
        const light = sky.glow * Math.exp(-sky.spread * (dx * dx + (v - sky.height) ** 2));
        // The sky brightens a little towards the horizon, like city light on clouds.
        const horizon = 0.12 * (1 - v) * (dark ? 1 : 0.5);
        right = (sky.base + 0.7 * light + horizon) * (0.55 + 0.51 * haze) + flash;
        if (!x) left = right;
      }
      let tone = left + (right - left) * (x % 12) / 12;

      const phase = columns[x + Math.floor(v * height * 0.3)];
      if (rain && phase >= 0 && (phase + v * 1.6 + t * 0.9) % 1 > 0.86) tone = 0.9;
      if (scene === "snow") {
        const sway = Math.round(Math.sin(t * 0.8 + y * 0.15) * 1.2);
        const fall = Math.floor(y - t * 6 - hash(x + sway) * 400);
        if (hash((x + sway) * 92.1 + fall * 13.7) > 0.992) tone = 1;
      }
      if (scene === "night" && v > 0.45 && hash(y * width + x) > 0.995) {
        tone = Math.max(tone, 0.6 + 0.4 * Math.sin(t * 1.3 + x + y));
      }

      const threshold = (bayer[(y % 4) * 4 + (x % 4)] + 0.5) / 16;
      const ink = Math.min(4, Math.floor(Math.min(1, tone) ** 0.75 * 4 + threshold));
      const color = palette[ink];
      data[i] = color[0];
      data[i + 1] = color[1];
      data[i + 2] = color[2];
      data[i + 3] = ink === 0 ? 0 : 255;
    }
  }
}
