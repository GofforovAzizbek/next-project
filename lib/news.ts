import { news } from "@/data/news";
import type { NewsCategorySlug, NewsItem } from "@/lib/types";

export function getAllNews(): NewsItem[] {
  return [...news].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getNewsById(id: string): NewsItem | undefined {
  return news.find((n) => n.id === id);
}

export function getNewsByCategory(category: NewsCategorySlug): NewsItem[] {
  return getAllNews().filter((n) => n.category === category);
}

export function getFeaturedNews(): NewsItem {
  const all = getAllNews();
  return all[0]!;
}

export function getLatestNews(limit = 8): NewsItem[] {
  return getAllNews().slice(1, 1 + limit);
}

export function getTrendingNews(limit = 4): NewsItem[] {
  return getAllNews().slice(0, limit);
}

