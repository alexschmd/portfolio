// Sky scenes over the Essen skyline. Each palette runs from the darkest to the
// brightest ink; transparent paper sits below the first entry. The accent for
// links and highlights comes from the city, not the sky: sunlit facades by day,
// lit windows at night, sodium street lamps in the rain, lightning in storms.
// Dusk and grey clouds keep the warm orange.
export const scenes = {
  clear: {
    colors: [0x101f33, 0x1f3d62, 0x3f6f9f, 0xb4cbe3],
    accent: "#e8b46a",
    sun: 0.62, height: 1.1, spread: 2.6, glow: 1, base: 0.34, wind: 0.8,
  },
  dusk: {
    colors: [0x24101d, 0x5c1f33, 0xb04a3c, 0xf0a06a],
    accent: "#ea8443",
    sun: 0.3, height: 0.55, spread: 2.2, glow: 1.15, base: 0.3, wind: 0.8,
  },
  night: {
    colors: [0x0a0f1c, 0x141d36, 0x24355a, 0x7f93c4],
    accent: "#f2c98a",
    sun: 0.78, height: 1, spread: 4, glow: 0.55, base: 0.3, wind: 0.5,
  },
  cloudy: {
    colors: [0x15181c, 0x262b31, 0x434a53, 0x858d97],
    accent: "#ea8443",
    sun: 0.6, height: 1.05, spread: 2, glow: 0.25, base: 0.5, wind: 1.2,
  },
  rain: {
    colors: [0x0e1622, 0x1a2d42, 0x33536f, 0x95aec6],
    accent: "#f0a04b",
    sun: 0.6, height: 1.05, spread: 2, glow: 0, base: 0.42, wind: 1.6,
  },
  snow: {
    colors: [0x161a20, 0x2a313b, 0x4d5866, 0xdfe7ef],
    accent: "#f4d9a8",
    sun: 0.6, height: 1.05, spread: 2, glow: 0.2, base: 0.42, wind: 0.6,
  },
  storm: {
    colors: [0x110e1a, 0x221b36, 0x3e3466, 0xa69ae0],
    accent: "#f3dd7a",
    sun: 0.6, height: 1.05, spread: 2, glow: 0, base: 0.36, wind: 2.2,
  },
};

export type Scene = keyof typeof scenes;
export type Weather = {
  temperature: number;
  code: number;
  sunrise: number;
  sunset: number;
};

function berlinHour(now: number) {
  return Number(
    new Intl.DateTimeFormat("de-DE", {
      timeZone: "Europe/Berlin",
      hour: "2-digit",
      hourCycle: "h23",
    }).format(now),
  );
}

/** Whether it is dark in Essen, so the city switches on its lights. */
export function isDark(now: number, weather?: Weather) {
  if (!weather) {
    const hour = berlinHour(now);
    return hour < 7 || hour >= 18;
  }
  return now < weather.sunrise + 20 * 60_000 || now > weather.sunset - 20 * 60_000;
}

export function skyAt(now: number, weather?: Weather): Scene {
  if (!weather) {
    const hour = berlinHour(now);
    if (hour < 6 || hour >= 20) return "night";
    return hour === 6 || hour === 19 ? "dusk" : "clear";
  }
  const { code, sunrise, sunset } = weather;
  if (code >= 95) return "storm";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
  if (code >= 51) return "rain";
  if (Math.min(Math.abs(now - sunrise), Math.abs(now - sunset)) <= 45 * 60_000)
    return "dusk";
  if (now < sunrise || now > sunset) return "night";
  return code >= 3 ? "cloudy" : "clear";
}

export function condition(code: number) {
  if (code >= 95) return "Gewitter";
  if (code >= 85 || (code >= 71 && code <= 77)) return "Schnee";
  if (code >= 80) return "Schauer";
  if (code >= 61) return "Regen";
  if (code >= 51) return "Nieselregen";
  if (code >= 45) return "Nebel";
  return ["klar", "überwiegend klar", "leicht bewölkt", "bedeckt"][code] ?? "bewölkt";
}
