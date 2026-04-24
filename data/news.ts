import type { NewsCategorySlug, NewsItem } from "@/lib/types";

export const categories: { slug: NewsCategorySlug; label: string }[] = [
  { slug: "football", label: "Football" },
  { slug: "tennis", label: "Tennis" },
  { slug: "chess", label: "Chess" },
  { slug: "boxing", label: "Boxing" },
  { slug: "basketball", label: "Basketball" },
];

export const news: NewsItem[] = [
  {
    id: "101",
    title: "Championship Night: Late Winner Seals Dramatic Final",
    description:
      "A stoppage-time goal turns the title race on its head as fans witness one of the season’s biggest comebacks.",
    image: "/images/news/hero.svg",
    category: "football",
    date: "2026-04-24",
    content: [
      "The stadium held its breath as the final minutes ticked away, but the match still had one last twist.",
      "With the score level and momentum shifting, the decisive moment arrived in stoppage time.",
      "The winning goal sparked celebrations in the stands and left the opposition stunned.",
      "Attention now turns to the next fixture as the league table reshuffles following the result.",
    ],
  },
  {
    id: "102",
    title: "Top Seed Advances After Tough Three-Set Battle",
    description:
      "A tense match features momentum swings, long rallies, and a decisive third set to close the night session.",
    image: "/images/news/tennis-1.svg",
    category: "tennis",
    date: "2026-04-23",
    content: [
      "The opening set saw both players trading breaks early, setting the tone for a long contest.",
      "In the second set, the challenger raised the level and forced errors with deep returns.",
      "The decider hinged on a single service game where nerves met precision at the baseline.",
    ],
  },
  {
    id: "103",
    title: "Grandmaster Scores Key Win in Rapid Event",
    description:
      "Time pressure decides multiple games as the leaders separate from the pack heading into the final round.",
    image: "/images/news/chess-1.svg",
    category: "chess",
    date: "2026-04-22",
    content: [
      "The round featured sharp openings and practical endgame play under increasing clock pressure.",
      "A critical tactical sequence turned a balanced position into a winning advantage.",
      "The standings tighten as the final round approaches with several players still in contention.",
    ],
  },
  {
    id: "104",
    title: "Undercard Upset Sets Up Future Title Eliminator",
    description:
      "An unexpected performance changes the division picture, with matchmakers already circling the next big bout.",
    image: "/images/news/boxing-1.svg",
    category: "boxing",
    date: "2026-04-21",
    content: [
      "From the opening bell, the pace was high and the footwork was sharp.",
      "A late surge swung the judges and created a new contender in the division.",
      "Promoters hint at a potential eliminator to decide the next mandatory challenger.",
    ],
  },
  {
    id: "105",
    title: "Fourth-Quarter Run Powers Comeback Win",
    description:
      "A 14–2 run closes the gap and flips the game in the final minutes as the home crowd erupts.",
    image: "/images/news/basketball-1.svg",
    category: "basketball",
    date: "2026-04-20",
    content: [
      "The visitors controlled the pace early, but turnovers opened the door late.",
      "Defensive pressure forced rushed shots and fueled transition points.",
      "The closing possessions featured smart clock management and timely free throws.",
    ],
  },
  {
    id: "106",
    title: "Derby Preview: Form, Injuries, and Key Matchups",
    description:
      "We break down the tactical battles, squad news, and the players who could decide the derby.",
    image: "/images/news/football-1.svg",
    category: "football",
    date: "2026-04-19",
    content: [
      "Both teams arrive with contrasting recent form and a handful of important absences.",
      "The midfield duel is expected to shape chances and control the tempo.",
      "Set pieces may prove decisive given the aerial strengths on both sides.",
    ],
  },
];

