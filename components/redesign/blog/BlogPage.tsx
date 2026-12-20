import Image from "next/image";
import Link from "next/link";
import AskAi from "@/components/redesign/AskAi";
import DesktopScale from "@/components/redesign/DesktopScale";
import FinalCta from "@/components/redesign/FinalCta";
import Footer from "@/components/redesign/Footer";
import Header from "@/components/redesign/Header";
import LeadPopup from "@/components/redesign/LeadPopup";
import SmoothScroll from "@/components/redesign/SmoothScroll";
import { ROUTES } from "@/lib/redesign/routes";
import { getPosts, PAGE, type Post } from "./posts";

// Figma: Blog · Desktop (450:7238), 1440×3509; Mobile (1035:25461), 390×5210.2.
// On mobile Figma leaves the "Blog" chip under the heading and "Load more" above the posts; both
// follow the desktop order here.

const CHIP =
  "rounded-full border border-white/[0.14] px-[12px] py-[5px] text-[12px] font-medium leading-[16px] text-white/90";
const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F99621]";
const initials = (n: string) =>
  n
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

function Lead({ p }: { p: Post }) {
  // Real headlines run longer than Figma's; long ones drop a size to fit the same card.
  const long = p.title.length > 60;
  return (
    <Link
      href={p.href}
      className={`group relative flex flex-col gap-[16px] bg-[#1C1A18] px-[24px] py-[48px] lg:mx-auto lg:block lg:h-[400px] lg:w-[1048px] lg:rounded-[24px] lg:border lg:border-white/[0.06] lg:p-0 ${FOCUS}`}
    >
      <span className="relative block h-[230px] overflow-hidden rounded-[20px] lg:absolute lg:right-[11px] lg:top-[11px] lg:h-[376px] lg:w-[560px] lg:rounded-[16px]">
        <Image
          src={p.img}
          alt=""
          fill
          priority
          unoptimized
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </span>
      <span className="flex items-start gap-[8px] lg:absolute lg:left-[27px] lg:top-[27px]">
        <span className="rounded-full bg-[#F99621] px-[12px] py-[5px] text-[12px] font-medium leading-[16px] text-[#17110C]">
          {p.tag}
        </span>
        <span className={`bg-white/10 ${CHIP}`}>{p.date}</span>
      </span>
      <span className="flex flex-col gap-[16px] lg:absolute lg:left-[27px] lg:top-[75px] lg:w-[420px] lg:gap-[14px]">
        <h2
          className={`font-semibold text-white ${long ? "text-[26px] leading-[33px] tracking-[-0.26px] lg:text-[32px] lg:leading-[40px] lg:tracking-[-0.32px]" : "text-[29px] leading-[36px] tracking-[-0.29px] lg:text-[40px] lg:leading-[48px] lg:tracking-[-0.4px]"}`}
        >
          {p.title}
        </h2>
        <span className="line-clamp-3 text-[14px] leading-[18px] text-white/60 lg:leading-[20px]">
          {p.summary}
        </span>
      </span>
      <span className="flex items-center gap-[10px] text-[12px] leading-[16px] lg:absolute lg:bottom-[27px] lg:left-[27px]">
        {p.face ? (
          <Image
            src={p.face}
            alt=""
            width={36}
            height={36}
            unoptimized
            className="h-[36px] w-[36px] rounded-full object-cover"
          />
        ) : (
          <span
            aria-hidden
            className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-[#F99621] font-bold text-[#17110C]"
          >
            {initials(p.author)}
          </span>
        )}
        <span className="flex flex-col gap-[2px]">
          <span className="font-medium text-white">{p.author}</span>
          <span className="text-white/50">{p.read}</span>
        </span>
      </span>
    </Link>
  );
}

function Card({ p }: { p: Post }) {
  return (
    <Link
      href={p.href}
      className={`group flex h-full flex-col rounded-[20px] border border-white/[0.06] bg-[#1C1A18] px-[10px] pb-[22px] pt-[10px] transition-colors duration-300 hover:border-white/20 ${FOCUS}`}
    >
      <span className="relative block h-[200px] w-full overflow-hidden rounded-[14px]">
        <Image
          src={p.img}
          alt=""
          fill
          unoptimized
          sizes="(min-width: 1024px) 314px, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
        />
        <span
          className={`absolute left-[12px] top-[12px] bg-black/[0.35] backdrop-blur-[5px] ${CHIP}`}
        >
          {p.tag}
        </span>
      </span>
      <span className="flex flex-col gap-[8px] px-[8px] pt-[18px]">
        <h3 className="text-[16px] font-semibold leading-[24px] text-white lg:text-[20px] lg:leading-[28px]">{p.title}</h3>
        <span className="line-clamp-3 text-[14px] leading-[20px] text-white/[0.55]">
          {p.summary}
        </span>
      </span>
    </Link>
  );
}

export default async function BlogPage({
  category,
  search,
  page,
}: {
  category: string;
  search: string;
  page: number;
}) {
  const d = await getPosts({ category, search, page });
  const filtered = category || search;
  const next = new URLSearchParams({
    ...(category && { category }),
    ...(search && { search }),
    page: String(page + 1),
  });
  return (
    <div
      data-redesign
      data-theme="light"
      className="relative bg-[#121212] font-geist text-content antialiased"
    >
      <DesktopScale />
      <SmoothScroll />
      <Header transparent dark />
      <section aria-labelledby="blog-heading" className="desk-zoom relative">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 hidden h-[700px] overflow-hidden lg:block"
        >
          <span className="absolute left-[calc(50%-200px)] top-[-160px] h-[360px] w-[900px] rounded-full bg-[#F99621]/[0.22] blur-[80px]" />
        </div>
        <div className="relative flex flex-col items-center px-[24px] py-[48px] text-center lg:px-0 lg:pb-[56px] lg:pt-[150px]">
          <span className={`bg-white/10 ${CHIP}`}>Blog</span>
          <h1
            id="blog-heading"
            className="mt-[16px] text-[35px] font-bold leading-[44px] tracking-[-0.35px] text-white lg:mt-[18px] lg:text-[48px] lg:leading-[56px] lg:tracking-[-0.48px]"
          >
            Notes on building remote <br className="hidden lg:block" />
            teams that actually work
          </h1>
          <p className="mt-[16px] text-[18px] leading-[23px] text-white/60 lg:leading-[28px]">
            Hiring playbooks, industry guides and lessons from placing vetted{" "}
            <br className="hidden lg:block" />
            talent across six industries.
          </p>
          {/* Only for links that carry a filter, such as the category tags on an article. */}
          {filtered && (
            <p className="mt-[20px] flex flex-wrap items-center justify-center gap-[10px] text-[14px] leading-[20px] text-white/60">
              <span>
                {d.total} {d.total === 1 ? "article" : "articles"} {category ? "in" : "for"}{" "}
                <span className="font-medium text-white">
                  {category ? (d.category ?? category) : `“${search}”`}
                </span>
              </span>
              <Link
                href={ROUTES.blog}
                scroll={false}
                className={`rounded-full text-[#F99621] underline-offset-4 hover:underline ${FOCUS}`}
              >
                Show all
              </Link>
            </p>
          )}
        </div>

        {d.lead ? (
          <Lead p={d.lead} />
        ) : (
          <p className="pb-[40px] text-center text-[16px] leading-[24px] text-white/60">
            No articles found.
          </p>
        )}

        <div className="relative px-[24px] py-[48px] lg:mx-auto lg:w-[1048px] lg:px-0 lg:pb-[112px] lg:pt-[20px]">
          {d.cards.length > 0 && (
            <ul className="grid gap-[16px] md:grid-cols-2 lg:grid-cols-3 lg:gap-[20px]">
              {d.cards.map((p, i) => (
                <li
                  key={p.href}
                  className={
                    i >= PAGE
                      ? "animate-[ai-fade_450ms_ease-out_both] motion-reduce:animate-none"
                      : undefined
                  }
                >
                  <Card p={p} />
                </li>
              ))}
            </ul>
          )}
          {d.more && (
            <div className="mt-[32px] flex justify-center lg:mt-[48px]">
              <Link
                href={`${ROUTES.blog}?${next}`}
                scroll={false}
                className={`inline-flex h-[48px] items-center rounded-full border border-white/[0.16] bg-white/[0.08] px-[26px] text-[14px] font-medium leading-[20px] text-white transition-colors duration-200 hover:bg-white/[0.16] ${FOCUS}`}
              >
                Load more articles
              </Link>
            </div>
          )}
        </div>
      </section>
      <FinalCta white />
      <Footer />
      <AskAi />
      <LeadPopup />
    </div>
  );
}
