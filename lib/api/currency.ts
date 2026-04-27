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
  // Free, no-key endpoint
  const res = await fetch("https://open.er-api.com/v6/latest/USD", {
    next: { revalidate: 60 * 30 },
  });
  if (!res.ok) throw new Error(`Currency API failed: ${res.status}`);
  const json = (await res.json()) as {
    result?: string;
    rates?: Record<string, number>;
  };
  if (json.result !== "success" || !json.rates)
    throw new Error("Currency API invalid payload");

  const uzsPerUsd = json.rates.UZS;
  const eurPerUsd = json.rates.EUR;
  const rubPerUsd = json.rates.RUB;
  if (!uzsPerUsd || !eurPerUsd || !rubPerUsd)
    throw new Error("Currency API missing rates");

  // Present as UZS values for 1 unit of each currency
  const usdToUzs = uzsPerUsd;
  const eurToUzs = uzsPerUsd / eurPerUsd;
  const rubToUzs = uzsPerUsd / rubPerUsd;

  const usd = withSpread(usdToUzs);
  const eur = withSpread(eurToUzs);
  const rub = withSpread(rubToUzs);

  return [
    { code: "USD", buy: round(usd.buy, 0), sell: round(usd.sell, 0) },
    { code: "EUR", buy: round(eur.buy, 0), sell: round(eur.sell, 0) },
    { code: "RUB", buy: round(rub.buy, 2), sell: round(rub.sell, 2) },
  ];
}
