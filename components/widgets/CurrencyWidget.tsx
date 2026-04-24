import { getCurrencyRates } from "@/lib/api/currency";

function fmt(n: number) {
  const s = n.toLocaleString("en-US", { maximumFractionDigits: 2 });
  return s.replaceAll(",", " ");
}

export async function CurrencyWidget() {
  const fallback = [
    { code: "USD", buy: 12750, sell: 12820 },
    { code: "EUR", buy: 13780, sell: 13920 },
    { code: "RUB", buy: 138, sell: 146 },
  ];

  let rates = fallback;
  let badge = "Mock";
  try {
    rates = await getCurrencyRates();
    badge = "Live · CBU";
  } catch {
    // keep fallback
  }

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-extrabold text-zinc-950 dark:text-zinc-50">Currency Rates</h3>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">{badge}</span>
      </div>

      <div className="mt-3 grid gap-2">
        {rates.map((r) => (
          <div
            key={r.code}
            className="flex items-center justify-between rounded-xl bg-zinc-50 px-3 py-2 text-sm dark:bg-zinc-900/40"
          >
            <div className="font-semibold text-zinc-900 dark:text-zinc-100">{r.code}</div>
            <div className="flex items-center gap-4 text-xs text-zinc-600 dark:text-zinc-300">
              <span>
                Buy <span className="font-semibold">{fmt(r.buy)}</span>
              </span>
              <span>
                Sell <span className="font-semibold">{fmt(r.sell)}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
