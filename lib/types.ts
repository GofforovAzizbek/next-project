export type NewsCategorySlug = "football" | "tennis" | "chess" | "boxing" | "basketball";

export type NewsItem = {
  id: string;
  title: string;
  description: string;
  image: string;
  category: NewsCategorySlug;
  date: string; // ISO string (YYYY-MM-DD)
  content: string[];
};

