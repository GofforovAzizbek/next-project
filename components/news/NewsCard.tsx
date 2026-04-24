import Image from "next/image";
import Link from "next/link";

import type { NewsItem } from "@/lib/types";

export function NewsCard({
  item,
  variant = "default",
}: {
  item: NewsItem;
  variant?: "default" | "compact";
}) {
  const compact = variant === "compact";

  return (
    <Link
      href={`/news/${item.id}`}
      className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
    >
      <div className={compact ? "grid grid-cols-[120px_1fr]" : "grid grid-rows-[auto_1fr]"}>
        <div className={compact ? "relative h-full min-h-[92px]" : "relative aspect-[16/9]"}>
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover transition duration-300 group-hover:scale-[1.02]"
            sizes={compact ? "120px" : "(min-width: 768px) 420px, 100vw"}
            priority={item.id === "101"}
          />
        </div>

        <div className={compact ? "p-3" : "p-4"}>
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="rounded-full bg-zinc-100 px-2 py-1 font-semibold text-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-200">
              {item.category}
            </span>
            <span aria-hidden="true">•</span>
            <time dateTime={item.date}>{item.date}</time>
          </div>
          <div
            className={
              compact
                ? "mt-2 line-clamp-2 text-sm font-bold leading-5 text-zinc-950 group-hover:underline dark:text-zinc-50"
                : "mt-3 line-clamp-2 text-base font-extrabold leading-6 text-zinc-950 group-hover:underline dark:text-zinc-50"
            }
          >
            {item.title}
          </div>
          {!compact && (
            <p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              {item.description}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}

