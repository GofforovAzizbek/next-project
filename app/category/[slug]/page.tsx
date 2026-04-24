import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { NewsCard } from "@/components/news/NewsCard";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { categories } from "@/data/news";
import { getNewsByCategory } from "@/lib/news";
import type { NewsCategorySlug } from "@/lib/types";

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then(({ slug }) => {
    const category = categories.find((c) => c.slug === slug);
    const title = category ? category.label : "Category";
    return {
      title,
      description: `Latest news in ${title}.`,
    };
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const items = getNewsByCategory(slug as NewsCategorySlug);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 md:px-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_360px] lg:items-start">
        <div className="grid gap-6">
          <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 md:p-6">
            <h1 className="text-2xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50">
              {category.label}
            </h1>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              Browse the latest articles in {category.label}.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {items.map((n) => (
              <NewsCard key={n.id} item={n} />
            ))}
          </div>
        </div>

        <div className="lg:sticky lg:top-24">
          <Sidebar />
        </div>
      </div>
    </div>
  );
}

