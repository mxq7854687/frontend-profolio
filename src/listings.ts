import catalog from "./catalog.json";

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

export const listings: Listing[] = catalog.map((item) => ({
  id: item.id,
  name: item.name,
  description: item.description,
  category: item.category,
  image: `${import.meta.env.BASE_URL}cards/${item.id}.svg`,
  creator: item.creator,
  usageCount: item.usageCount,
  badge: item.badge,
}));

export const categories = [
  "All",
  ...Array.from(new Set(catalog.map((item) => item.category))),
];

export function shuffleListings(items: Listing[]): Listing[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const left = next[i];
    const right = next[j];
    if (left && right) {
      next[i] = right;
      next[j] = left;
    }
  }
  return next;
}

export function fetchListings(): Listing[] {
  return shuffleListings(listings);
}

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
