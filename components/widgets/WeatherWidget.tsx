import { getWeatherTashkent } from "@/lib/api/weather";

export async function WeatherWidget() {
  let badge = "Mock / API-ready";
  let weather = {
    city: "Tashkent",
    tempC: 22,
    windMs: 3,
    humidityPct: 41,
  };
  try {
    weather = await getWeatherTashkent();
    badge = "Live";
  } catch {
    // keep fallback
  }

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-extrabold text-zinc-950 dark:text-zinc-50">Weather</h3>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">{badge}</span>
      </div>

      <div className="mt-3 rounded-xl bg-zinc-50 p-3 dark:bg-zinc-900/40">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {weather.city}
            </div>
            <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-300">
              Updated from Open-Meteo
            </div>
          </div>
          <div className="text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50">
            {weather.tempC}°
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-zinc-600 dark:text-zinc-300">
          <div className="rounded-lg bg-white px-2 py-2 dark:bg-zinc-950">
            Wind: <span className="font-semibold">{weather.windMs} m/s</span>
          </div>
          <div className="rounded-lg bg-white px-2 py-2 dark:bg-zinc-950">
            Humidity: <span className="font-semibold">{weather.humidityPct}%</span>
          </div>
        </div>
      </div>
    </section>
  );
}
