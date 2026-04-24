import Link from "next/link";

import { categories } from "@/data/news";

export function Footer() {
  return (
    <footer className="mt-10 border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 md:grid-cols-3 md:px-6">
        <div>
          <div className="text-lg font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50">
            Sports News
          </div>
          <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            Mock sports news website built with Next.js App Router + Tailwind CSS.
          </p>
        </div>

        <div className="grid gap-2 text-sm">
          <div className="font-semibold text-zinc-900 dark:text-zinc-100">Categories</div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className="rounded-full border border-zinc-200 px-3 py-1.5 text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900/50"
              >
                {c.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="text-sm">
          <div className="font-semibold text-zinc-900 dark:text-zinc-100">Links</div>
          <div className="mt-2 grid gap-2 text-zinc-600 dark:text-zinc-400">
            <Link className="hover:text-zinc-950 dark:hover:text-white" href="/">
              Home
            </Link>
            <a
              className="hover:text-zinc-950 dark:hover:text-white"
              href="https://www.fide.com/ratings"
              target="_blank"
              rel="noreferrer"
            >
              FIDE Ratings
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-200 py-6 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-500">
        © {new Date().getFullYear()} Sports News. UI demo with mock data.
      </div>
    </footer>
  );
}

