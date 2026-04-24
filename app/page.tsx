import Image from "next/image";
import Link from "next/link";

import { Sidebar } from "@/components/sidebar/Sidebar";
import { getAllNews } from "@/lib/news";

export default function Home() {
  const items = getAllNews();
  const hero = items[0]!;
  const heroSide = items.slice(1, 3);
  const trending = items.slice(3, 6);
  const recentMain = items[2]!;
  const recentList = items.slice(4, 7);
  const sportArticles = items.slice(1, 4);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 md:px-6">
      <section className="grid gap-8 lg:grid-cols-[1fr_320px] lg:gap-10">
        <div className="relative min-h-[520px] overflow-hidden rounded-2xl bg-white p-6 dark:bg-zinc-950 md:p-8">
          <div className="pointer-events-none absolute left-8 top-16 h-[260px] w-[260px] rounded-full bg-zinc-100 dark:bg-zinc-900/50" />

          <div className="relative z-10 grid gap-6 md:grid-cols-[1fr_320px] md:items-end">
            <div className="grid gap-5">
              <h1 className="max-w-[520px] text-[44px] font-extrabold uppercase leading-[0.95] tracking-tight text-zinc-700 dark:text-zinc-200 md:text-[56px]">
                TOP
                <br />
                SCORER TO
                <br />
                THE FINAL
                <br />
                MATCH
              </h1>

              <p className="max-w-[420px] text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                The EuroLeague Finals Top scorer is the individual award for the player that gained
                the highest points in the EuroLeague Finals
              </p>

              <Link
                href={`/news/${hero.id}`}
                className="inline-flex h-10 w-fit items-center justify-center rounded-md bg-zinc-900 px-6 text-xs font-semibold tracking-widest text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                CONTINUE READING
              </Link>
            </div>

            <div className="relative hidden md:block">
              <Image
                src="/images/figma/hero-player.svg"
                alt="Hero player"
                width={380}
                height={480}
                className="ml-auto"
                priority
              />
            </div>
          </div>
        </div>

        <div className="grid content-start gap-4">
          <div className="mx-auto w-full max-w-[320px] rounded-2xl bg-white p-4 dark:bg-zinc-950 lg:max-w-none">
            <div className="flex justify-end">
              <span className="rounded bg-zinc-100 px-2 py-1 text-[10px] font-semibold text-zinc-500 dark:bg-zinc-900/60 dark:text-zinc-300">
                Today
              </span>
            </div>
            <div className="mt-3 grid gap-4">
              {heroSide.map((n) => (
                <Link
                  key={n.id}
                  href={`/news/${n.id}`}
                  className="overflow-hidden rounded-md bg-zinc-50 transition hover:bg-zinc-100 dark:bg-zinc-900/30 dark:hover:bg-zinc-900/50"
                >
                  <div className="relative aspect-[16/10]">
                    <Image src={n.image} alt={n.title} fill className="object-cover" />
                  </div>
                  <div className="p-3">
                    <div className="text-[10px] text-zinc-500 dark:text-zinc-400">{n.date}</div>
                    <div className="mt-1 line-clamp-2 text-xs font-semibold leading-5 text-zinc-800 dark:text-zinc-100">
                      {n.title}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <Sidebar />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">Category</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="flex h-[92px] items-center justify-center rounded-md bg-zinc-100 text-sm font-extrabold text-zinc-600 dark:bg-zinc-900/50 dark:text-zinc-200">
            FOOTBALL
          </div>
          <div className="relative h-[170px] overflow-hidden rounded-md bg-zinc-200 dark:bg-zinc-900">
            <Image src="/images/news/basketball-1.svg" alt="Basketball" fill className="object-cover" />
          </div>
          <div className="flex h-[92px] items-center justify-center rounded-md bg-zinc-100 text-sm font-extrabold text-zinc-600 dark:bg-zinc-900/50 dark:text-zinc-200">
            CAR SPORT
          </div>

          <div className="relative h-[170px] overflow-hidden rounded-md bg-zinc-200 dark:bg-zinc-900">
            <Image src="/images/news/football-1.svg" alt="Football" fill className="object-cover" />
          </div>
          <div className="flex h-[92px] items-center justify-center rounded-md bg-zinc-100 text-sm font-extrabold text-zinc-600 dark:bg-zinc-900/50 dark:text-zinc-200">
            BASKET
            <br />
            BALL
          </div>
          <div className="relative h-[170px] overflow-hidden rounded-md bg-zinc-200 dark:bg-zinc-900">
            <Image src="/images/news/tennis-1.svg" alt="Table Tennis" fill className="object-cover" />
          </div>
        </div>
      </section>

      <section id="trending" className="mt-10 grid gap-6 lg:grid-cols-[420px_1fr]">
        <div className="rounded-2xl bg-white p-5 dark:bg-zinc-950">
          <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Trending News</div>
          <div className="mt-4 grid gap-4">
            {trending.map((n) => (
              <Link key={n.id} href={`/news/${n.id}`} className="grid grid-cols-[96px_1fr] gap-3">
                <div className="relative h-[66px] overflow-hidden rounded-md bg-zinc-200 dark:bg-zinc-900">
                  <Image src={n.image} alt={n.title} fill className="object-cover" />
                </div>
                <div>
                  <div className="text-[10px] text-zinc-500 dark:text-zinc-400">
                    {n.category} • {n.date}
                  </div>
                  <div className="mt-1 line-clamp-2 text-xs font-semibold leading-5 text-zinc-800 dark:text-zinc-100">
                    {n.title}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <Link
          href={`/news/${hero.id}`}
          className="group relative overflow-hidden rounded-2xl bg-zinc-200 dark:bg-zinc-900"
        >
          <Image src="/images/news/tennis-1.svg" alt="Cycling" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
          <div className="absolute left-5 top-5 rounded bg-black/55 px-2 py-1 text-[10px] font-semibold text-white">
            Cycling
          </div>
          <div className="absolute bottom-5 left-5 right-5">
            <div className="text-[10px] text-white/80">Date : 03 June 2023</div>
            <div className="mt-2 max-w-[520px] text-2xl font-extrabold leading-tight text-white group-hover:underline">
              DISCOVER THE MEMBER BENEFITS OF USA CYCLING!
            </div>
          </div>
        </Link>
      </section>

      <section className="mt-10 rounded-2xl bg-white p-5 dark:bg-zinc-950">
        <div className="relative overflow-hidden rounded-2xl bg-zinc-900">
          <div className="relative aspect-[16/7]">
            <Image src="/images/news/hero.svg" alt="Featured" fill className="object-cover opacity-85" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-transparent" />
            <div className="absolute left-5 top-5 rounded bg-black/60 px-2 py-1 text-[10px] font-semibold text-white">
              Football
            </div>
            <div className="absolute bottom-6 left-6 right-6 max-w-[760px]">
              <div className="text-[10px] text-white/85">Agence France-Presse — 04 June 2023</div>
              <div className="mt-2 text-2xl font-extrabold leading-tight text-white">
                LIONEL MESSI LEAVING LIGUE 1 TEAM PARIS SAINT-GERMAIN, CLUB CONFIRMS
              </div>
              <p className="mt-3 max-w-[520px] text-xs leading-6 text-white/80">
                The EuroLeague Finals Top scorer is the individual award for the player that gained the
                highest points in the EuroLeague Finals
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex h-9 w-10 items-center justify-center rounded bg-zinc-200 text-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-200"
              aria-label="Previous"
            >
              ←
            </button>
            <button
              type="button"
              className="inline-flex h-9 w-10 items-center justify-center rounded bg-zinc-900 text-white dark:bg-white dark:text-zinc-950"
              aria-label="Page 1"
            >
              1
            </button>
            <button
              type="button"
              className="inline-flex h-9 w-10 items-center justify-center rounded bg-transparent text-zinc-600 dark:text-zinc-300"
              aria-label="Page 2"
            >
              2
            </button>
            <button
              type="button"
              className="inline-flex h-9 w-10 items-center justify-center rounded bg-transparent text-zinc-600 dark:text-zinc-300"
              aria-label="Page 3"
            >
              3
            </button>
            <button
              type="button"
              className="inline-flex h-9 w-10 items-center justify-center rounded bg-transparent text-zinc-600 dark:text-zinc-300"
              aria-label="Page 4"
            >
              4
            </button>
            <button
              type="button"
              className="inline-flex h-9 w-10 items-center justify-center rounded bg-zinc-200 text-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-200"
              aria-label="Next"
            >
              →
            </button>
          </div>
        </div>
      </section>

      <section id="recent" className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-2xl bg-white p-5 dark:bg-zinc-950">
          <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Recent News</div>
          <div className="mt-4 grid gap-4 md:grid-cols-[220px_1fr]">
            <Link
              href={`/news/${recentMain.id}`}
              className="relative overflow-hidden rounded-md bg-zinc-200 dark:bg-zinc-900"
            >
              <div className="relative aspect-[4/5]">
                <Image src={recentMain.image} alt={recentMain.title} fill className="object-cover" />
              </div>
              <div className="absolute bottom-3 left-3 right-3 text-xs font-semibold text-white drop-shadow">
                {recentMain.title}
              </div>
            </Link>

            <div className="grid gap-3">
              {recentList.map((n) => (
                <Link
                  key={n.id}
                  href={`/news/${n.id}`}
                  className="flex items-center justify-between gap-3 rounded-md bg-zinc-50 px-3 py-3 transition hover:bg-zinc-100 dark:bg-zinc-900/30 dark:hover:bg-zinc-900/50"
                >
                  <div className="grid gap-1">
                    <div className="text-[10px] text-zinc-500 dark:text-zinc-400">{n.date}</div>
                    <div className="line-clamp-2 text-xs font-semibold leading-5 text-zinc-800 dark:text-zinc-100">
                      {n.title}
                    </div>
                  </div>
                  <span className="text-zinc-400">›</span>
                </Link>
              ))}

              <button
                type="button"
                className="mt-1 inline-flex h-10 w-fit items-center justify-center rounded-md bg-zinc-200 px-5 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-300 dark:bg-zinc-900/60 dark:text-zinc-200 dark:hover:bg-zinc-900/80"
              >
                More →
              </button>
            </div>
          </div>
        </div>

        <div id="ranking" className="rounded-2xl bg-white p-5 dark:bg-zinc-950">
          <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Clubs Ranking</div>
          <div className="mt-4 overflow-hidden rounded-md border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-50 text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:bg-zinc-900/40 dark:text-zinc-300">
                <tr>
                  <th className="px-3 py-2">Club</th>
                  <th className="px-3 py-2 text-center">GP</th>
                  <th className="px-3 py-2 text-center">W</th>
                  <th className="px-3 py-2 text-center">D</th>
                  <th className="px-3 py-2 text-center">L</th>
                  <th className="px-3 py-2 text-center">F</th>
                  <th className="px-3 py-2 text-center">A</th>
                  <th className="px-3 py-2 text-center">GD</th>
                </tr>
              </thead>
              <tbody className="text-zinc-700 dark:text-zinc-200">
                {[
                  ["Manchester City", 38, 29, 6, 3, 99, 26, 73],
                  ["Liverpool", 38, 28, 8, 2, 94, 26, 68],
                  ["Chelsea", 38, 21, 11, 6, 78, 33, 45],
                  ["Tottenham Hotspur", 38, 22, 5, 11, 69, 40, 29],
                  ["Arsenal", 38, 22, 3, 13, 61, 48, 13],
                  ["Manchester United", 38, 16, 10, 12, 57, 57, 0],
                ].map((row) => (
                  <tr key={row[0] as string} className="border-t border-zinc-200 dark:border-zinc-800">
                    <td className="px-3 py-2 font-semibold">{row[0]}</td>
                    {row.slice(1).map((v, idx) => (
                      <td key={idx} className="px-3 py-2 text-center">
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="articles" className="mt-10">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Sports Article</div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex h-9 w-10 items-center justify-center rounded bg-zinc-200 text-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-200"
              aria-label="Prev"
            >
              ←
            </button>
            <button
              type="button"
              className="inline-flex h-9 w-10 items-center justify-center rounded bg-zinc-200 text-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-200"
              aria-label="Next"
            >
              →
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-5 md:grid-cols-3">
          {sportArticles.map((n) => (
            <Link key={n.id} href={`/news/${n.id}`} className="rounded-2xl bg-white p-4 dark:bg-zinc-950">
              <div className="relative overflow-hidden rounded-md bg-zinc-200 dark:bg-zinc-900">
                <div className="relative aspect-[16/9]">
                  <Image src={n.image} alt={n.title} fill className="object-cover" />
                </div>
                <div className="absolute right-3 top-3 rounded bg-black/60 px-2 py-1 text-[10px] font-semibold text-white">
                  {n.category}
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 text-[10px] text-zinc-500 dark:text-zinc-400">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-zinc-200 text-[10px] font-bold text-zinc-600 dark:bg-zinc-900 dark:text-zinc-200">
                  J
                </span>
                <span className="font-semibold text-zinc-700 dark:text-zinc-200">Jake Will.</span>
                <span>•</span>
                <span>{n.date}</span>
              </div>

              <div className="mt-2 line-clamp-2 text-sm font-semibold leading-6 text-zinc-900 dark:text-zinc-50">
                {n.title}
              </div>
              <p className="mt-2 line-clamp-2 text-xs leading-6 text-zinc-600 dark:text-zinc-400">
                {n.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10 overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900/40">
        <div className="grid items-center gap-6 p-6 md:grid-cols-[1fr_320px] md:p-8">
          <div>
            <div className="text-[40px] font-extrabold uppercase leading-[0.95] tracking-tight text-zinc-600 dark:text-zinc-100 md:text-[52px]">
              Newsletter
              <br />
              Subscription
            </div>
            <div className="mt-5 flex max-w-[420px] items-center gap-2">
              <input
                placeholder="email@example.com"
                className="h-11 w-full rounded-md border border-zinc-300 bg-white px-3 text-sm text-zinc-900 outline-none placeholder:text-zinc-500 focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder:text-zinc-400"
              />
              <button
                type="button"
                className="inline-flex h-11 w-12 items-center justify-center rounded-md bg-zinc-900 text-white dark:bg-white dark:text-zinc-950"
                aria-label="Subscribe"
              >
                →
              </button>
            </div>
          </div>

          <div className="relative hidden h-[190px] md:block">
            <Image src="/images/news/boxing-1.svg" alt="Newsletter" fill className="object-cover" />
          </div>
        </div>

        <div className="flex items-center justify-between px-6 pb-6 md:px-8">
          <div className="flex items-center gap-3 text-zinc-700 dark:text-zinc-200">
            {[
              { label: "Facebook", path: "M14 9h2V6h-2c-2.2 0-4 1.8-4 4v2H8v3h2v6h3v-6h2.2l.8-3H13v-2c0-.6.4-1 1-1Z" },
              { label: "Instagram", path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 6a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm6.5-.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z" },
              { label: "Twitter", path: "M22 5.8c-.7.3-1.5.6-2.3.7.9-.5 1.5-1.2 1.8-2.2-.8.5-1.7.8-2.6 1a3.6 3.6 0 0 0-6.2 2.5c0 .3 0 .6.1.9A10.2 10.2 0 0 1 3 4.8a3.6 3.6 0 0 0 1.1 4.8c-.6 0-1.2-.2-1.7-.5v.1a3.6 3.6 0 0 0 2.9 3.5c-.5.1-1.1.1-1.6.1.4 1.3 1.7 2.3 3.2 2.3A7.2 7.2 0 0 1 2 19.4a10.1 10.1 0 0 0 5.6 1.6c6.7 0 10.4-5.6 10.4-10.4v-.5c.7-.5 1.4-1.2 2-2Z" },
            ].map((i) => (
              <button
                key={i.label}
                type="button"
                className="inline-flex h-9 w-9 items-center justify-center rounded bg-zinc-200 text-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-200"
                aria-label={i.label}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d={i.path} fill="currentColor" />
                </svg>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex h-9 w-10 items-center justify-center rounded bg-zinc-200 text-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-200"
              aria-label="Previous"
            >
              ←
            </button>
            <button
              type="button"
              className="inline-flex h-9 w-10 items-center justify-center rounded bg-zinc-900 text-white dark:bg-white dark:text-zinc-950"
              aria-label="Page 1"
            >
              1
            </button>
            <button
              type="button"
              className="inline-flex h-9 w-10 items-center justify-center rounded bg-transparent text-zinc-600 dark:text-zinc-300"
              aria-label="Page 2"
            >
              2
            </button>
            <button
              type="button"
              className="inline-flex h-9 w-10 items-center justify-center rounded bg-transparent text-zinc-600 dark:text-zinc-300"
              aria-label="Page 3"
            >
              3
            </button>
            <button
              type="button"
              className="inline-flex h-9 w-10 items-center justify-center rounded bg-transparent text-zinc-600 dark:text-zinc-300"
              aria-label="Page 4"
            >
              4
            </button>
            <button
              type="button"
              className="inline-flex h-9 w-10 items-center justify-center rounded bg-zinc-200 text-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-200"
              aria-label="Next"
            >
              →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
