// A pixel silhouette of Essen, drawn once per canvas size.
// Cells: 0 sky, 1 solid building, 2 window, 3 aircraft warning light.
export const SKY = 0;
export const SOLID = 1;
export const WINDOW = 2;
export const BEACON = 3;

export function hash(n: number) {
  const value = Math.sin(n * 127.1 + 31.7) * 43758.5453;
  return value - Math.floor(value);
}

/**
 * @param width canvas width in cells
 * @param height canvas height in cells
 * @param spread how far landmarks sit from the centre (1 on wide screens)
 */
export function buildSkyline(width: number, height: number, spread: number) {
  const mask = new Uint8Array(width * height);
  const u = height / 100;
  const centre = width / 2;
  const at = (offset: number) => Math.round(centre + offset * spread);

  // Heights are measured upwards from the bottom row.
  const set = (x: number, h: number, value: number) => {
    const y = height - 1 - Math.round(h);
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    if (mask[y * width + x] !== SKY) return;
    mask[y * width + x] = value;
  };
  const rect = (x0: number, w: number, h0: number, h1: number, windows = false) => {
    for (let x = Math.round(x0); x < Math.round(x0 + w); x++) {
      for (let h = Math.round(h0); h < Math.round(h1); h++) {
        const inside = x > x0 + 1 && x < x0 + w - 2 && h < h1 - 2 && h > h0 + 1;
        const grid = (x - Math.round(x0)) % 2 === 0 && h % 3 === 0;
        set(x, h, windows && inside && grid ? WINDOW : SOLID);
      }
    }
  };
  // Thick line for steel beams of the headframe.
  const beam = (x0: number, h0: number, x1: number, h1: number, t = 0.7) => {
    const minX = Math.floor(Math.min(x0, x1) - t), maxX = Math.ceil(Math.max(x0, x1) + t);
    const minH = Math.floor(Math.min(h0, h1) - t), maxH = Math.ceil(Math.max(h0, h1) + t);
    const dx = x1 - x0, dh = h1 - h0, len = dx * dx + dh * dh || 1;
    for (let x = minX; x <= maxX; x++) {
      for (let h = minH; h <= maxH; h++) {
        const k = Math.max(0, Math.min(1, ((x - x0) * dx + (h - h0) * dh) / len));
        const ex = x - (x0 + k * dx), eh = h - (h0 + k * dh);
        if (ex * ex + eh * eh <= t * t) set(x, h, SOLID);
      }
    }
  };
  const ring = (cx: number, ch: number, r: number) => {
    for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) {
      for (let h = Math.floor(ch - r - 1); h <= ch + r + 1; h++) {
        const d = Math.hypot(x - cx, h - ch);
        if (Math.abs(d - r) < 0.75 || d < 0.8) set(x, h, SOLID);
      }
    }
    beam(cx - r, ch, cx + r, ch, 0.5);
  };

  // Zollverein Schacht XII: the twin-wheel headframe above the boiler house.
  const z = at(85);
  rect(z - 6 * u, 40 * u, 0, 13 * u, true);
  const legL = z + 2 * u, legR = z + 19 * u, top = 48 * u;
  beam(legL, 13 * u, legL, top);
  beam(legR, 13 * u, legR, top);
  for (let h = 13 * u; h < top - 4 * u; h += 9 * u) {
    beam(legL, h, legR, h + 9 * u, 0.5);
    beam(legR, h, legL, h + 9 * u, 0.5);
  }
  rect(legL - 2 * u, legR - legL + 4 * u, top - 1, top + 2 * u);
  beam(z + 33 * u, 13 * u, legR, top - 3 * u);
  beam(z + 27 * u, 13 * u, legR, top - 16 * u, 0.6);
  ring(legL + 4.5 * u, top + 6 * u, 3.6 * u);
  ring(legR - 4.5 * u, top + 6 * u, 3.6 * u);

  // RWE Tower: round glass high-rise with its antenna.
  const r = at(-95);
  const rw = 13 * u;
  for (let x = Math.round(r); x < r + rw; x++) {
    const edge = Math.min(x - r, r + rw - 1 - x);
    const roof = 58 * u - (edge < 1 ? 2 : 0);
    for (let h = 0; h < roof; h++) {
      const glass = edge >= 1 && h > 3 && h < roof - 3 && h % 2 === 0;
      set(x, h, glass ? WINDOW : SOLID);
    }
  }
  beam(r + rw / 2, 58 * u, r + rw / 2, 66 * u, 0.5);
  set(Math.round(r + rw / 2), 66 * u + 1, BEACON);

  // Rathaus: the tall slab with its roof box.
  const rh = at(-45);
  rect(rh, 15 * u, 0, 48 * u, true);
  rect(rh + 4 * u, 7 * u, 48 * u, 52 * u);

  // Office tower and the coking plant chimney.
  rect(at(30), 11 * u, 0, 34 * u, true);
  const c = at(150);
  for (let h = 0; h < 64 * u; h++) {
    const w = 2.6 * u - (h / (64 * u)) * 0.8 * u;
    for (let x = Math.round(c - w / 2); x <= c + w / 2; x++) set(x, h, SOLID);
  }
  set(Math.round(c), 64 * u, BEACON);

  // Low rooftops fill the rest of the horizon.
  let x = 0, block = 0;
  while (x < width) {
    const w = Math.round((5 + hash(block * 3.1) * 10) * u);
    const h = (5 + hash(block * 7.7) * 13) * u;
    rect(x, w, 0, h, true);
    if (hash(block * 1.9) > 0.7) rect(x + 1, Math.max(2, w / 3), h, h + 3 * u);
    x += w + (hash(block * 5.3) > 0.8 ? 1 : 0);
    block++;
  }

  // Decide once which windows light up after dark.
  for (let i = 0; i < mask.length; i++) {
    if (mask[i] === WINDOW && hash((i % width) * 31.7 + Math.floor(i / width) * 7.3) <= 0.8) {
      mask[i] = SOLID;
    }
  }
  return mask;
}
