const players = [
  { name: "Magnus Carlsen", country: "NOR", rating: 2830 },
  { name: "Fabiano Caruana", country: "USA", rating: 2804 },
  { name: "Hikaru Nakamura", country: "USA", rating: 2792 },
  { name: "Ian Nepomniachtchi", country: "FIDE", rating: 2786 },
  { name: "Ding Liren", country: "CHN", rating: 2780 },
];

export function FideRating() {
  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-extrabold text-zinc-950 dark:text-zinc-50">FIDE Ratings</h3>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">Static</span>
      </div>

      <div className="mt-3 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
        <table className="w-full text-left text-xs">
          <thead className="bg-zinc-50 text-zinc-600 dark:bg-zinc-900/40 dark:text-zinc-300">
            <tr>
              <th className="px-3 py-2 font-semibold">#</th>
              <th className="px-3 py-2 font-semibold">Player</th>
              <th className="px-3 py-2 font-semibold">Ctry</th>
              <th className="px-3 py-2 text-right font-semibold">Elo</th>
            </tr>
          </thead>
          <tbody>
            {players.map((p, idx) => (
              <tr
                key={p.name}
                className="border-t border-zinc-200 text-zinc-800 dark:border-zinc-800 dark:text-zinc-100"
              >
                <td className="px-3 py-2">{idx + 1}</td>
                <td className="px-3 py-2 font-semibold">{p.name}</td>
                <td className="px-3 py-2 text-zinc-500 dark:text-zinc-400">{p.country}</td>
                <td className="px-3 py-2 text-right font-extrabold">{p.rating}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

