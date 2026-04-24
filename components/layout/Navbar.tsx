import Link from "next/link";

import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Navbar() {
  return (
    <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 md:px-6">
        <Link href="/" className="text-[22px] font-semibold italic tracking-tight text-zinc-950 dark:text-zinc-50">
          Sport News
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-zinc-600 dark:text-zinc-300 md:flex">
          <Link className="hover:text-zinc-950 dark:hover:text-white" href="/live">
            Live
          </Link>
          <Link className="hover:text-zinc-950 dark:hover:text-white" href="/">
            Home
          </Link>
          <Link className="hover:text-zinc-950 dark:hover:text-white" href="/category/football">
            Category
          </Link>
          <a className="hover:text-zinc-950 dark:hover:text-white" href="#trending">
            Trending News
          </a>
          <a className="hover:text-zinc-950 dark:hover:text-white" href="#recent">
            Recent News
          </a>
          <a className="hover:text-zinc-950 dark:hover:text-white" href="#ranking">
            Club Ranking
          </a>
          <a className="hover:text-zinc-950 dark:hover:text-white" href="#articles">
            Sports Article
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <div className="relative hidden md:block">
            <label className="sr-only" htmlFor="site-search">
              Search
            </label>
            <input
              id="site-search"
              placeholder="Search"
              className="h-9 w-[240px] rounded-md bg-zinc-100 px-3 text-sm text-zinc-900 outline-none placeholder:text-zinc-500 focus:bg-zinc-50 dark:bg-zinc-900/50 dark:text-zinc-50 dark:placeholder:text-zinc-400 dark:focus:bg-zinc-900/40"
            />
            <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-400">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M21 21l-4.3-4.3m1.8-5.2a7 7 0 11-14 0 7 7 0 0114 0z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
