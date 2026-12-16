import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { test } from "node:test";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { scenes } from "../src/lib/sky.ts";

const assets = new URL("../dist/client/_astro/", import.meta.url);
const files = await readdir(assets);

for (const scene of Object.keys(scenes)) {
  for (const lighting of ["day", "night"]) {
    const name = `${scene}-${lighting}`;
    test(name, async () => {
      const matches = files.filter(file => file.startsWith(name + ".") && file.endsWith(".png"));
      assert.equal(matches.length, 1);
      const png = await readFile(new URL(matches[0], assets));
      const image = await loadImage(png);
      assert.equal(image.width, 1200);
      assert.equal(image.height, 630);
      const ctx = createCanvas(1200, 630).getContext("2d");
      ctx.drawImage(image, 0, 0);
      // Catch missing sky layers or fonts even when the PNG itself is valid.
      const visible = (x, y, w, h, threshold) => {
        const { data } = ctx.getImageData(x, y, w, h);
        let count = 0;
        for (let i = 0; i < data.length; i += 4) {
          if (Math.max(data[i], data[i + 1], data[i + 2]) > threshold) count++;
        }
        return count;
      };
      assert.ok(visible(0, 0, 1200, 320, 32) > 10000, "sky");
      assert.ok(visible(80, 400, 1000, 110, 200) > 8000, "name");
      assert.ok(visible(80, 520, 600, 65, 150) > 1000, "role");
      assert.ok(visible(850, 530, 280, 55, 120) > 300, "domain");
    });
  }
}
