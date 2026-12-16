import type { Weather } from "@/lib/sky";

// Current weather in Essen from Open-Meteo, shared by the page and /weather.json.
// The server keeps it for ten minutes, so visitors almost never wait for it.

const url = new URL("https://api.open-meteo.com/v1/forecast");
url.search = new URLSearchParams({
  latitude: "51.46",
  longitude: "7.01",
  current: "temperature_2m,weather_code",
  daily: "sunrise,sunset",
  timezone: "Europe/Berlin",
  forecast_days: "1",
  timeformat: "unixtime",
}).toString();

async function loadWeather(): Promise<Weather> {
  const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
  if (!response.ok) throw new Error("Weather unavailable");
  const { current, daily } = await response.json();
  const data = {
    temperature: current.temperature_2m,
    code: current.weather_code,
    sunrise: daily.sunrise[0] * 1000,
    sunset: daily.sunset[0] * 1000,
  };
  if (
    !Object.values(data).every(Number.isFinite) ||
    !(data.sunset > data.sunrise && data.sunrise > 0)
  )
    throw new Error("Invalid weather");
  return data;
}

let cached: Weather | undefined;
let pending: Promise<Weather> | undefined;
let expires = 0;
let fetchedAt = 0;

export function getWeather() {
  if (!pending || Date.now() >= expires) {
    const request = loadWeather().then((data) => {
      fetchedAt = Date.now();
      cached = data;
      return data;
    });
    pending = request;
    expires = Date.now() + 600_000;
    // A failed request is tried again after half a minute.
    request.catch(() => {
      if (pending === request) expires = Date.now() + 30_000;
    });
  }
  return pending;
}

// Start a shared request on a cache miss. The browser can await it via /weather.json.
export function cachedWeather() {
  void getWeather().catch(() => undefined);
  return Date.now() - fetchedAt < 600_000 ? cached : undefined;
}

// Keep the last reading during refreshes and short outages. The page still
// uses cachedWeather so its browser can request fresh data on a cache miss.
export function previewWeather() {
  const fresh = cachedWeather();
  const age = Date.now() - fetchedAt;
  return {
    weather: age < 3_600_000 ? cached : undefined,
    maxAge: fresh ? Math.max(0, Math.floor((600_000 - age) / 1000)) : 30,
  };
}
