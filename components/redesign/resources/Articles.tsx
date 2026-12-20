import Image from "next/image";
import Link from "next/link";
import { INDUSTRIES, type Article, type Feed, type Filter } from "./data";

// Figma: "Articles" (448:2, 1440×1530; Mobile 1035:25263, 390×2308.5): industry pills, a lead
// article, three cards and the newsletter. On mobile the cards are the desktop card at 342/386.67.

const FILTERS: Filter[] = ["All", ...INDUSTRIES.map((i) => i.label)];
const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A65A08]";
// Real headlines run longer than Figma's. Long ones drop a size so they fit the same space whole.
const leadSize = (t: string) =>
  t.length <= 56
    ? "text-[35px] leading-[44px] tracking-[-0.35px] lg:text-[48px] lg:leading-[56px] lg:tracking-[-0.48px]"
    : "text-[28px] leading-[36px] tracking-[-0.28px] lg:text-[34px] lg:leading-[42px] lg:tracking-[-0.34px]";
const cardSize = (t: string) =>
  t.length <= 50
    ? "text-[24px] leading-[32px] lg:line-clamp-2"
    : "block text-[18px] leading-[21.33px] lg:line-clamp-3";

function Lead({ a }: { a: Article }) {
  return (
    <article className="relative overflow-hidden rounded-[24px] bg-[#17110C] lg:h-[440px] lg:rounded-[28px]">
      <div className="relative h-[240px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[640px]">
        <Image
          src={a.img}
          alt=""
          fill
          sizes="(min-width: 1024px) 640px, 100vw"
          className="object-cover"
          unoptimized
        />
        <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,17,12,0)_45%,#17110C)] lg:right-auto lg:w-[240px] lg:bg-[linear-gradient(90deg,#17110C,rgba(23,17,12,0))]" />
      </div>
      <div className="relative flex flex-col items-start gap-[14px] px-[20px] pb-[24px] pt-[4px] lg:h-full lg:w-[536px] lg:justify-center lg:gap-0 lg:px-0 lg:py-0 lg:pl-[56px]">
        <div className="flex gap-[8px] text-[12px] font-medium leading-[16px]">
          <span className="rounded-full bg-[#F99621] px-[12px] py-[5px] text-[#09090B]">
            {a.tag}
          </span>
          <span className="rounded-full bg-white/20 px-[12px] py-[5px] text-white">
            <span className="sr-only">Reading time: </span>
            {a.time}
          </span>
        </div>
        <h2 className={`font-bold text-white lg:mt-[38px] ${leadSize(a.title)}`}>{a.title}</h2>
        <p className="line-clamp-3 text-[18px] leading-[23px] text-white/[0.65] lg:mt-[16px] lg:line-clamp-2 lg:max-w-[460px] lg:leading-[28px]">
          {a.summary}
        </p>
        <Link
          href={a.href}
          aria-label={`Read story: ${a.title}`}
          className={`inline-flex h-[44px] items-center rounded-full bg-[#F99621] px-[22px] text-[14px] font-medium leading-[20px] text-[#09090B] transition-colors duration-200 hover:bg-[#FBAF54] lg:mt-[28px] ${FOCUS}`}
        >
          Read story ↗
        </Link>
      </div>
    </article>
  );
}

function Card({ a }: { a: Article }) {
  return (
    <Link
      href={a.href}
      className={`group block h-full min-h-[414px] lg:h-[414px] overflow-hidden rounded-[24px] border border-[#F4F4F5] bg-white transition-shadow duration-300 [zoom:0.8845] hover:shadow-[0_18px_40px_rgba(77,38,0,0.12)] lg:[zoom:1] ${FOCUS}`}
    >
      <span className="relative block h-[220px] overflow-hidden">
        <Image
          src={a.thumb}
          alt=""
          fill
          sizes="(min-width: 1024px) 387px, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
          unoptimized
        />
        <span className="absolute left-[20px] top-[20px] rounded-full bg-[#F99621] px-[12px] py-[5px] text-[12px] font-medium leading-[16px] text-[#09090B]">
          {a.tag}
        </span>
      </span>
      <span className="flex flex-col gap-[10px] p-[24px]">
        <h3 className="min-h-[64px] lg:h-[64px]">
          <span className={`font-semibold text-[#18181B] ${cardSize(a.title)}`}>{a.title}</span>
        </h3>
        <span className="line-clamp-2 h-[40px] text-[14px] leading-[20px] text-[#52525B]">
          {a.summary}
        </span>
        <span className="flex items-start justify-between font-medium">
          <span className="text-[14px] leading-[20px] text-[#A65A08] group-hover:underline">
            Read story...
          </span>
          <span className="text-[12px] leading-[16px] text-[#71717A]">
            <span className="sr-only">Reading time: </span>
            {a.time}
          </span>
        </span>
      </span>
    </Link>
  );
}

// Same destination as the footer form: the newsletter's own subscribe page, in a new tab.
function Newsletter() {
  return (
    <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(90deg,#F99621,#F7C531)] px-[24px] py-[36px] lg:mt-[96px] lg:h-[300px] lg:rounded-[32px] lg:p-0">
      <div aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="absolute left-[calc(100%-92px)] top-[20px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25 lg:hidden"
            style={{ width: 200 + i * 80, height: 200 + i * 80 }}
          />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className="absolute left-[1150px] top-[90px] hidden -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25 lg:block"
            style={{ width: 300 + i * 120, height: 300 + i * 120 }}
          />
        ))}
      </div>
      <h2 className="relative text-[35px] font-bold leading-[44px] tracking-[-0.35px] text-[#17110C] lg:absolute lg:left-[64px] lg:top-[72px] lg:text-[48px] lg:leading-[56px] lg:tracking-[-0.48px]">
        The Talent Edge
      </h2>
      <p className="relative mt-[12px] text-[18px] leading-[23px] text-[#17110C]/75 lg:absolute lg:left-[64px] lg:top-[140px] lg:mt-0 lg:leading-[28px]">
        Quarterly insights for operators and business leaders.
      </p>
      <form
        action="https://blog.alltalentz.com/subscribe"
        method="get"
        target="_blank"
        className="relative mt-[12px] flex h-[56px] items-center gap-[8px] rounded-full bg-white pl-[24px] pr-[6px] focus-within:shadow-[0_0_0_2px_#17110C] lg:absolute lg:left-[664px] lg:top-[118px] lg:mt-0 lg:h-[64px] lg:w-[480px]"
      >
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          aria-label="Email"
          placeholder="Email"
          className="min-w-0 flex-1 bg-transparent text-[16px] leading-[24px] text-[#18181B] outline-none placeholder:text-[#71717A]"
        />
        <button
          type="submit"
          className="h-[46px] w-[128px] shrink-0 rounded-full bg-[#17110C] text-[16px] font-medium leading-[24px] text-white transition-colors duration-200 hover:bg-[#3A2A1C] lg:h-[54px]"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
}

export default function Articles({
  feed,
  filter,
  setFilter,
}: {
  feed: Feed;
  filter: Filter;
  setFilter: (f: Filter) => void;
}) {
  const [lead, ...cards] = feed[filter];
  return (
    <section
      id="articles"
      aria-label="Articles"
      className="desk-zoom scroll-mt-[64px] bg-[#FFF8EF] px-[24px] py-[48px] lg:scroll-mt-0 lg:px-0 lg:pb-[112px] lg:pt-[40px]"
    >
      <div className="flex flex-col gap-[16px] lg:mx-auto lg:block lg:w-[1208px]">
        <div
          role="group"
          aria-label="Filter articles by industry"
          className="flex flex-wrap gap-[8px] lg:justify-center lg:gap-[10px]"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={f === filter}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-[18px] text-[14px] font-medium leading-[20px] transition-colors duration-300 ${f === "All" && f === filter ? "h-[40px] border-0" : "h-[42px]"} ${f === filter ? "border-[#18181B] bg-[#18181B] text-white" : "border-[#E4E4E7] bg-white text-[#18181B] hover:border-[#18181B]"} ${FOCUS}`}
            >
              {f}
            </button>
          ))}
        </div>
        <div
          key={filter}
          className="flex animate-[ai-fade_400ms_ease-out_both] flex-col gap-[16px] motion-reduce:animate-none lg:mt-[46px] lg:gap-[40px]"
        >
          {lead ? (
            <Lead a={lead} />
          ) : (
            <p className="rounded-[24px] bg-white p-[24px] text-center text-[16px] leading-[24px] text-[#52525B]">
              No articles here yet. Try another industry.
            </p>
          )}
          {cards.length > 0 && (
            <ul className="grid gap-[16px] lg:grid-cols-3 lg:gap-[24px]">
              {cards.map((a) => (
                <li key={a.href}>
                  <Card a={a} />
                </li>
              ))}
            </ul>
          )}
        </div>
        <p aria-live="polite" className="sr-only">
          {filter === "All"
            ? "Showing all industries"
            : `Showing ${feed[filter].length} ${filter} ${feed[filter].length === 1 ? "article" : "articles"}`}
        </p>
        <Newsletter />
      </div>
    </section>
  );
}
