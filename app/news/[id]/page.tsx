import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { CommentSection } from "@/components/comments/CommentSection";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { getNewsById } from "@/lib/news";

function shareUrls(title: string, url: string) {
  const text = encodeURIComponent(title);
  const u = encodeURIComponent(url);
  return {
    telegram: `https://t.me/share/url?url=${u}&text=${text}`,
    x: `https://twitter.com/intent/tweet?url=${u}&text=${text}`,
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const item = getNewsById(id);
  if (!item) return { title: "News" };

  return {
    title: item.title,
    description: item.description,
    openGraph: {
      title: item.title,
      description: item.description,
      images: [{ url: item.image }],
    },
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = getNewsById(id);
  if (!item) notFound();

  const canonical = `/news/${item.id}`;
  const share = shareUrls(item.title, canonical);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 md:px-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_360px] lg:items-start">
        <article className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 md:p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="rounded-full bg-zinc-100 px-2 py-1 font-semibold text-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-200">
              {item.category}
            </span>
            <span aria-hidden="true">•</span>
            <time dateTime={item.date}>{item.date}</time>
          </div>

          <h1 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-zinc-950 dark:text-zinc-50 md:text-3xl">
            {item.title}
          </h1>

          <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            {item.description}
          </p>

          <div className="mt-5 overflow-hidden rounded-2xl">
            <div className="relative aspect-[16/9]">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 680px, 100vw"
                priority
              />
            </div>
          </div>

          <div className="mt-6 grid gap-4 text-sm leading-7 text-zinc-800 dark:text-zinc-200">
            {item.content.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Share:</span>
            <a
              href={share.telegram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center justify-center rounded-full border border-zinc-200 bg-white px-4 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900/40"
            >
              Telegram
            </a>
            <a
              href={share.x}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center justify-center rounded-full border border-zinc-200 bg-white px-4 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900/40"
            >
              X (Twitter)
            </a>
          </div>

          <CommentSection />
        </article>

        <div className="lg:sticky lg:top-24">
          <Sidebar />
        </div>
      </div>
    </div>
  );
}

