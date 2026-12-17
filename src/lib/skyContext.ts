import { condition, scenes, skyAt, type Scene, type Weather } from "@/lib/sky";
import { cachedWeather } from "@/lib/weather";

export type SkyContext = {
  weather?: Weather;
  weatherLabel?: string;
  localTime: string;
  scene: Scene;
  accent: string;
};

/**
 * Everything a page with the sky header needs on the server: the weather, its
 * label, the local time and the accent colour of the current scene. The
 * weather is cached on the server; a cold cache fills in the background.
 */
export function skyContext(): SkyContext {
  const weather = cachedWeather();
  const scene = skyAt(Date.now(), weather);
  return {
    weather,
    weatherLabel: weather
      ? `${Math.round(weather.temperature)} °C, ${condition(weather.code)}`
      : undefined,
    localTime: new Intl.DateTimeFormat("de-DE", {
      timeZone: "Europe/Berlin",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date()),
    scene,
    accent: scenes[scene].accent,
  };
}
