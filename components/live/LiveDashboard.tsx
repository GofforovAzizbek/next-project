"use client";

import { useEffect, useMemo, useState } from "react";

type WeatherSnapshot = {
  city: string;
  tempC: number;
  windMs: number;
  humidityPct: number;
};

type CurrencyRate = {
  code: string;
  buy: number;
  sell: number;
};

type ExternalNewsItem = {
  title: string;
  url: string;
  source: "kun.uz" | "sports.uz";
};

function fmtNum(n: number, digits = 2) {
  const s = n.toLocaleString("en-US", { maximumFractionDigits: digits });
  return s.replaceAll(",", " ");
}

function fmtTime(d: Date) {
  return d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
}

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return (await res.json()) as T;
}

export function LiveDashboard() {
  const [weather, setWeather] = useState<WeatherSnapshot | null>(null);
  const [rates, setRates] = useState<CurrencyRate[] | null>(null);
  const [items, setItems] = useState<ExternalNewsItem[] | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function refresh() {
    setError(null);
    try {
      const [w, c, n] = await Promise.all([
        fetchJson<{ ok: boolean; weather?: WeatherSnapshot; error?: string }>("/api/weather"),
        fetchJson<{ ok: boolean; rates?: CurrencyRate[]; error?: string }>("/api/currency"),
        fetchJson<{ ok: boolean; items?: ExternalNewsItem[]; error?: string }>("/api/news?source=all&limit=20"),
      ]);

      if (!w.ok) throw new Error(w.error || "Weather error");
      if (!c.ok) throw new Error(c.error || "Currency error");
      if (!n.ok) throw new Error(n.error || "News error");

      setWeather(w.weather ?? null);
      setRates(c.rates ?? null);
      setItems(n.items ?? null);
      setLastUpdated(new Date());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    }
  }

  useEffect(() => {
    const t = window.setTimeout(() => void refresh(), 0);
    const id = window.setInterval(() => void refresh(), 60_000);
    return () => {
      window.clearTimeout(t);
      window.clearInterval(id);
    };
  }, []);

  const bySource = useMemo(() => {
    const list = items ?? [];
    return {
      kun: list.filter((x) => x.source === "kun.uz"),
      sports: list.filter((x) => x.source === "sports.uz"),
    };
  }, [items]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 md:px-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50">
            Live Uzbekistan
          </h1>
          <p className="mt-2 max-w-[720px] text-sm leading-6 text-zinc-600 dark:text-zinc-300">
            Ob-havo (Open-Meteo), valyuta kurslari (Markaziy bank), va yangiliklar (Kun.uz, Sports.uz) — avtomatik
            yangilanadi.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => void refresh()}
            className="inline-flex h-9 items-center justify-center rounded-md bg-zinc-900 px-4 text-xs font-semibold tracking-wide text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Refresh
          </button>
          <div className="text-xs text-zinc-500 dark:text-zinc-400">
            {lastUpdated ? `Updated ${fmtTime(lastUpdated)}` : "Loading…"}
          </div>
        </div>
      </header>

      {error ? (
        <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
          {error}
        </div>
      ) : null}

      <section className="mt-8 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-zinc-950 dark:text-zinc-50">Weather</h2>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">Tashkent</span>
          </div>

          <div className="mt-4 rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-900/40">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {weather?.city ?? "—"}
                </div>
                <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-300">Current snapshot</div>
              </div>
              <div className="text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50">
                {weather ? `${weather.tempC}°` : "—"}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-zinc-600 dark:text-zinc-300">
              <div className="rounded-xl bg-white px-3 py-3 dark:bg-zinc-950">
                Wind <span className="font-semibold">{weather ? `${weather.windMs} m/s` : "—"}</span>
              </div>
              <div className="rounded-xl bg-white px-3 py-3 dark:bg-zinc-950">
                Humidity <span className="font-semibold">{weather ? `${weather.humidityPct}%` : "—"}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-zinc-950 dark:text-zinc-50">Currency</h2>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">CBU official (spreaded)</span>
          </div>

          <div className="mt-4 grid gap-2">
            {(rates ?? []).map((r) => (
              <div
                key={r.code}
                className="flex items-center justify-between rounded-2xl bg-zinc-50 px-4 py-3 text-sm dark:bg-zinc-900/40"
              >
                <div className="font-semibold text-zinc-900 dark:text-zinc-100">{r.code}</div>
                <div className="flex items-center gap-4 text-xs text-zinc-600 dark:text-zinc-300">
                  <span>
                    Buy <span className="font-semibold">{fmtNum(r.buy, r.code === "RUB" ? 2 : 0)}</span>
                  </span>
                  <span>
                    Sell <span className="font-semibold">{fmtNum(r.sell, r.code === "RUB" ? 2 : 0)}</span>
                  </span>
                </div>
              </div>
            ))}
            {!rates ? (
              <div className="rounded-2xl bg-zinc-50 px-4 py-3 text-sm text-zinc-500 dark:bg-zinc-900/40 dark:text-zinc-300">
                Loading…
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-extrabold text-zinc-950 dark:text-zinc-50">Latest News</h2>
          <div className="text-xs text-zinc-500 dark:text-zinc-400">Headlines only; links open source websites</div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-900/40">
            <div className="flex items-center justify-between">
              <div className="text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
                Kun.uz
              </div>
              <a
                href="https://kun.uz/"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-zinc-500 underline-offset-2 hover:underline dark:text-zinc-400"
              >
                Open
              </a>
            </div>
            <div className="mt-3 grid gap-2">
              {(bySource.kun.length ? bySource.kun : []).slice(0, 10).map((n) => (
                <a
                  key={n.url}
                  href={n.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl bg-white px-3 py-3 text-sm font-semibold leading-5 text-zinc-900 transition hover:bg-zinc-100 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900/60"
                >
                  {n.title}
                </a>
              ))}
              {!items ? (
                <div className="rounded-xl bg-white px-3 py-3 text-sm text-zinc-500 dark:bg-zinc-950 dark:text-zinc-300">
                  Loading…
                </div>
              ) : null}
            </div>
          </div>

          <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-900/40">
            <div className="flex items-center justify-between">
              <div className="text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
                Sports.uz
              </div>
              <a
                href="https://sports.uz/"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-zinc-500 underline-offset-2 hover:underline dark:text-zinc-400"
              >
                Open
              </a>
            </div>
            <div className="mt-3 grid gap-2">
              {(bySource.sports.length ? bySource.sports : []).slice(0, 10).map((n) => (
                <a
                  key={n.url}
                  href={n.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl bg-white px-3 py-3 text-sm font-semibold leading-5 text-zinc-900 transition hover:bg-zinc-100 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900/60"
                >
                  {n.title}
                </a>
              ))}
              {!items ? (
                <div className="rounded-xl bg-white px-3 py-3 text-sm text-zinc-500 dark:bg-zinc-950 dark:text-zinc-300">
                  Loading…
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
