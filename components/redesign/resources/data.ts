// Articles come from the blog in Sanity (Figma only has placeholder copy). Each industry pill maps
// to a blog category slug; slugs are written as they are in Sanity.

export const INDUSTRIES = [
  { label: "Tech", slug: "information-technology" },
  { label: "Healthcare", slug: "healthcare" },
  { label: "Finance", slug: "finance-and-accounting" },
  { label: "Construction", slug: "Construction Restoration" },
  { label: "Legal", slug: "legal-and-compliance" },
  { label: "Pest Control", slug: "pest-control" },
] as const;

export type Industry = (typeof INDUSTRIES)[number]["label"];
export type Filter = "All" | Industry;

export type Article = {
  href: string;
  title: string;
  summary: string;
  tag: string;
  time: string;
  img: string; // 640×440 slot
  thumb: string; // 387×220 slot
};
export type Feed = Record<Filter, Article[]>;
