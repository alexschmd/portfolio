import { isDark, skyAt } from "./sky";
import { previewWeather } from "./weather";

// Vite fingerprints each PNG so unchanged images can be cached across builds.
const images = import.meta.glob<string>("../generated/og/*.png", {
  eager: true,
  query: "?url",
  import: "default",
});

export function previewPath() {
  const weather = previewWeather();
  const now = Date.now();
  const scene = skyAt(now, weather);
  const light = isDark(now, weather) ? "night" : "day";
  return images[`../generated/og/${scene}-${light}.png`];
}
