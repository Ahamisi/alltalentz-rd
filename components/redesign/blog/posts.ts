import { groq } from "next-sanity";
import { client } from "@/lib/sanity/client";
import { blogImageUrl, urlFor } from "@/lib/sanity/image";
import { cleanTitle, FIELDS, LIVE, minutes, tagOf, type Row } from "../resources/feed";

export const PAGE = 6; // cards per "Load more"

export type Post = {
  href: string;
  title: string;
  summary: string;
  tag: string;
  img: string;
  date: string;
  author: string;
  face: string | null;
  read: string;
};

const MATCH = groq`${LIVE}
  && ($category == "" || $category in categories[]->slug.current)
  && ($search == "" || title match $search || excerpt match $search)`;

const QUERY = groq`{
  "lead": select(
    $category == "" && $search == "" => *[${LIVE} && featured == true] | order(publishedAt desc)[0] ${FIELDS}
  ),
  "posts": *[${MATCH}] | order(publishedAt desc)[0...$limit] ${FIELDS},
  "total": count(*[${MATCH}]),
  "category": *[_type == "category" && slug.current == $category][0].title
}`;

const toPost = (r: Row, w: number, h: number): Post => ({
  href: `/blog/${r.slug}`,
  title: cleanTitle(r.title),
  summary: r.excerpt?.trim() ?? "",
  tag: tagOf(r.categories),
  img: blogImageUrl(r.mainImage, (b) => b.width(w).height(h).fit("crop").auto("format")),
  date: new Date(r.publishedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }),
  author: r.author?.name.trim() || "All Talentz Team",
  face: r.author?.image
    ? urlFor(r.author.image).width(72).height(72).fit("crop").auto("format").url()
    : null,
  read: `${minutes(r.chars)} min read`,
});

// Page n shows the lead post and the first n × 6 cards, so "Load more" is just a link to page n + 1.
export async function getPosts({
  category,
  search,
  page,
}: {
  category: string;
  search: string;
  page: number;
}) {
  const d = await client.fetch<{
    lead: Row | null;
    posts: Row[];
    total: number;
    category: string | null;
  }>(QUERY, {
    category,
    search: search ? `${search}*` : "",
    limit: page * PAGE + 1,
  });
  const lead = d.lead ?? d.posts[0];
  const cards = d.posts.filter((r) => r.slug !== lead?.slug).slice(0, page * PAGE);
  return {
    lead: lead ? toPost(lead, 1120, 752) : null,
    cards: cards.map((r) => toPost(r, 640, 404)),
    total: d.total,
    more: d.total - 1 > cards.length,
    category: d.category?.trim() ?? null,
  };
}
