export type WeatherSnapshot = {
  city: string;
  tempC: number;
  windMs: number;
  humidityPct: number;
};

export async function getWeatherTashkent(): Promise<WeatherSnapshot> {
  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=41.2995&longitude=69.2401&current=temperature_2m,relative_humidity_2m,wind_speed_10m&timezone=auto";
  const res = await fetch(url, { next: { revalidate: 60 * 10 } });
  if (!res.ok) throw new Error(`Weather API failed: ${res.status}`);
  const json = (await res.json()) as {
    current?: {
      temperature_2m?: number;
      relative_humidity_2m?: number;
      wind_speed_10m?: number;
    };
  };
  if (!json.current) throw new Error("Weather API invalid payload");

  return {
    city: "Tashkent",
    tempC: Math.round(json.current.temperature_2m ?? 0),
    windMs: Math.round((json.current.wind_speed_10m ?? 0) / 3.6),
    humidityPct: Math.round(json.current.relative_humidity_2m ?? 0),
  };
}

