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

async function loadWeather() {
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

let pending: ReturnType<typeof loadWeather> | undefined;
let expires = 0;

export async function GET() {
  if (!pending || Date.now() >= expires) {
    pending = loadWeather();
    expires = Date.now() + 600_000;
  }
  try {
    return Response.json(await pending, {
      headers: { "Cache-Control": "public, max-age=60" },
    });
  } catch {
    expires = Date.now() + 30_000;
    return new Response(null, { status: 503 });
  }
}
