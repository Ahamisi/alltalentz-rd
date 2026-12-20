import BlogPage from "@/components/redesign/blog/BlogPage";

export const revalidate = 60;

type Params = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)?.trim() ?? "";

export default async function Page({ searchParams }: { searchParams: Promise<Params> }) {
  const p = await searchParams;
  const page = Math.min(100, Math.max(1, parseInt(one(p.page), 10) || 1));
  return <BlogPage category={one(p.category)} search={one(p.search)} page={page} />;
}
