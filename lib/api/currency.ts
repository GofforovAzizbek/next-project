export type CurrencyRate = {
  code: string;
  buy: number;
  sell: number;
};

function round(n: number, digits = 2) {
  const p = 10 ** digits;
  return Math.round(n * p) / p;
}

function withSpread(mid: number, spread = 0.007) {
  const buy = mid * (1 - spread / 2);
  const sell = mid * (1 + spread / 2);
  return { buy, sell };
}

export async function getCurrencyRates(): Promise<CurrencyRate[]> {
  // Central Bank of Uzbekistan (CBU) official rates (UZS per 1 unit)
  const res = await fetch("https://cbu.uz/uz/arkhiv-kursov-valyut/json/", {
    next: { revalidate: 60 * 30 },
  });
  if (!res.ok) throw new Error(`Currency API failed: ${res.status}`);

  const json = (await res.json()) as Array<{
    Ccy?: string;
    Rate?: string;
  }>;
  if (!Array.isArray(json) || json.length === 0) throw new Error("Currency API invalid payload");

  const byCode = new Map<string, number>();
  for (const row of json) {
    const code = row.Ccy?.toUpperCase();
    if (!code || !row.Rate) continue;
    const rate = Number(String(row.Rate).replaceAll(",", "."));
    if (!Number.isFinite(rate)) continue;
    byCode.set(code, rate);
  }

  const usdToUzs = byCode.get("USD");
  const eurToUzs = byCode.get("EUR");
  const rubToUzs = byCode.get("RUB");
  if (!usdToUzs || !eurToUzs || !rubToUzs) throw new Error("Currency API missing rates");

  const usd = withSpread(usdToUzs);
  const eur = withSpread(eurToUzs);
  const rub = withSpread(rubToUzs);

  return [
    { code: "USD", buy: round(usd.buy, 0), sell: round(usd.sell, 0) },
    { code: "EUR", buy: round(eur.buy, 0), sell: round(eur.sell, 0) },
    { code: "RUB", buy: round(rub.buy, 2), sell: round(rub.sell, 2) },
  ];
}
