import { groq } from "next-sanity";
import { client } from "@/lib/sanity/client";
import { blogImageUrl } from "@/lib/sanity/image";
import type { SanityImage } from "@/types/blog";

import { INDUSTRIES, type Article, type Feed, type Industry } from "./data";

type Row = {
  slug: string;
  title: string;
  excerpt?: string;
  mainImage?: SanityImage;
  chars: number;
  categories?: { title: string; slug: string }[];
};

const FIELDS = groq`{
  "slug": slug.current, title, excerpt, mainImage,
  "chars": length(pt::text(body)),
  "categories": categories[]->{ title, "slug": slug.current }
}`;
// Slugs with a space or a slash can't be opened (the post page 404s), so those posts are left out.
const LIVE = groq`_type == "post" && defined(slug.current) && !(_id in path("drafts.**"))
  && count(string::split(slug.current, " ")) == 1 && count(string::split(slug.current, "/")) == 1`;

// One lead article plus three cards for each pill. "All" leads with the newest post marked featured.
const QUERY = groq`{
  "lead": *[${LIVE} && featured == true] | order(publishedAt desc)[0] ${FIELDS},
  "latest": *[${LIVE}] | order(publishedAt desc)[0...4] ${FIELDS},
  ${INDUSTRIES.map(
    (i, n) =>
      `"i${n}": *[${LIVE} && "${i.slug}" in categories[]->slug.current] | order(publishedAt desc)[0...4] ${FIELDS}`
  ).join(",\n")}
}`;

function toArticle(r: Row, industry?: Industry): Article {
  const own = INDUSTRIES.find((i) => r.categories?.some((c) => c.slug === i.slug))?.label;
  const other = r.categories?.[0]?.title.trim();
  return {
    href: `/blog/${r.slug}`,
    // Some titles carry the site name for search engines.
    title: r.title.replace(/\s*\|\s*All Talentz\s*$/i, "").trim(),
    summary: r.excerpt?.trim() ?? "",
    tag:
      industry ??
      own ??
      (other
        ? other === other.toUpperCase()
          ? other[0] + other.slice(1).toLowerCase()
          : other
        : "Article"),
    time: `${Math.max(1, Math.round((r.chars || 0) / 1200))}min`, // about 200 words a minute
    img: blogImageUrl(r.mainImage, (b) => b.width(1280).height(880).fit("crop").auto("format")),
    thumb: blogImageUrl(r.mainImage, (b) => b.width(780).height(444).fit("crop").auto("format")),
  };
}

export async function getFeed(): Promise<Feed> {
  const d = await client.fetch<{ lead: Row | null; latest: Row[] } & Record<`i${number}`, Row[]>>(
    QUERY
  );
  const all = d.lead ? [d.lead, ...d.latest.filter((r) => r.slug !== d.lead!.slug)] : d.latest;
  return {
    All: all.slice(0, 4).map((r) => toArticle(r)),
    ...Object.fromEntries(
      INDUSTRIES.map((i, n) => [i.label, d[`i${n}`].map((r) => toArticle(r, i.label))])
    ),
  } as Feed;
}
