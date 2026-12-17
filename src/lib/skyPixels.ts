import { scenes, type Scene } from "./sky.ts";
import { hash, WINDOW, BEACON } from "./skyline.ts";

const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
// Invert the tone curve once per Bayer cell instead of raising every pixel
// to the power 0.75 each frame. Each cutoff adds one palette level.
const cutoffs = bayer.map((value) => {
  const threshold = (value + 0.5) / 16;
  return [1, 2, 3, 4].map(level => ((level - threshold) / 4) ** (4 / 3));
});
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

export function prepareSky(width: number, height: number) {
  const columns = Array.from({ length: width + height }, (_, i) =>
    hash(i) > 0.72 ? hash(i + 971) : -1);
  const stars = new Uint8Array(width * Math.ceil(height * 0.55));
  for (let i = 0; i < stars.length; i++) stars[i] = Number(hash(i) > 0.995);
  // Snow sways by one column in either direction.
  const snowOffsets = Array.from({ length: width + 2 }, (_, i) => hash(i - 1) * 400);
  return { columns, stars, snowOffsets };
}

export function paintSky(
  frame: { width: number; height: number; data: Uint8ClampedArray },
  skyline: Uint8Array,
  { columns, stars, snowOffsets }: ReturnType<typeof prepareSky>,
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
    const rainOffset = rain ? Math.floor(v * height * 0.3) : 0;
    const sway = scene === "snow" ? Math.round(Math.sin(t * 0.8 + y * 0.15) * 1.2) : 0;
    const row = (y % 4) * 4;
    let left = 0, right = 0;
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const cell = skyline[y * width + x];
      if (cell) {
        let color: number[] | null = null;
        if (cell === WINDOW && dark) color = windowLight;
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

      if (rain) {
        const phase = columns[x + rainOffset];
        if (phase >= 0 && (phase + v * 1.6 + t * 0.9) % 1 > 0.86) tone = 0.9;
      }
      if (scene === "snow") {
        const fall = Math.floor(y - t * 6 - snowOffsets[x + sway + 1]);
        if (hash((x + sway) * 92.1 + fall * 13.7) > 0.992) tone = 1;
      }
      if (scene === "night" && v > 0.45 && stars[y * width + x]) {
        tone = Math.max(tone, 0.6 + 0.4 * Math.sin(t * 1.3 + x + y));
      }

      const levels = cutoffs[row + (x % 4)];
      const ink = tone < levels[1]
        ? (tone < levels[0] ? 0 : 1)
        : (tone < levels[2] ? 2 : tone < levels[3] ? 3 : 4);
      const color = palette[ink];
      data[i] = color[0];
      data[i + 1] = color[1];
      data[i + 2] = color[2];
      data[i + 3] = ink === 0 ? 0 : 255;
    }
  }
}
