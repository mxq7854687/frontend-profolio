export type Listing = {
  id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  creator?: string;
  usageCount?: number;
  badge?: string;
};

export const listings: Listing[] = [
  {
    id: "draft-editor",
    name: "Draft Editor",
    description: "Tightens grammar, tone, and structure.",
    category: "Writing",
    image: "/cards/draft-editor.svg",
    creator: "inkroom",
    usageCount: 12840,
    badge: "Official",
  },
  {
    id: "career-coach",
    name: "Career Coach",
    description: "Helps plan skills and interview practice.",
    category: "Advice",
    image: "/cards/career-coach.svg",
    creator: "pathwise",
  },
  {
    id: "study-buddy",
    name: "Study Buddy",
    description: "Explains a topic step by step.",
    category: "Learning",
    image: "/cards/study-buddy.svg",
    usageCount: 9021,
    badge: "New",
  },
  {
    id: "idea-spark",
    name: "Idea Spark",
    description: "Suggests ideas for gifts, events, and stories.",
    category: "Creative",
    image: "/cards/idea-spark.svg",
    creator: "sparklab",
    usageCount: 3102,
  },
  {
    id: "trip-planner",
    name: "Trip Planner",
    description: "Builds a short day-by-day plan.",
    category: "Travel",
    image: "/cards/trip-planner.svg",
  },
  {
    id: "recipe-helper",
    name: "Recipe Helper",
    description: "Suggests a meal from ingredients you have.",
    category: "Cooking",
    image: "/cards/recipe-helper.svg",
    creator: "pantry",
    usageCount: 17420,
    badge: "New",
  },
  {
    id: "code-mentor",
    name: "Code Mentor",
    description: "Helps debug and explain code.",
    category: "Professional",
    image: "/cards/code-mentor.svg",
    creator: "stacknote",
    badge: "Official",
  },
  {
    id: "story-scene",
    name: "Story Scene",
    description: "Continues a scene from a short setup.",
    category: "Roleplay",
    image: "/cards/story-scene.svg",
    usageCount: 640,
  },
];

export const categories = [
  "All",
  ...Array.from(new Set(listings.map((listing) => listing.category))),
];

export function formatUsage(count: number): string {
  if (count >= 1000) {
    const label = (count / 1000).toFixed(1).replace(/\.0$/, "");
    return `${label}k`;
  }
  return String(count);
}

export function filterListings(
  items: Listing[],
  category: string,
  query: string,
): Listing[] {
  const needle = query.trim().toLowerCase();
  return items.filter((item) => {
    const categoryOk = category === "All" || item.category === category;
    if (!categoryOk) {
      return false;
    }
    if (!needle) {
      return true;
    }
    return (
      item.name.toLowerCase().includes(needle) ||
      item.description.toLowerCase().includes(needle)
    );
  });
}
