"use client";

import { motion, MotionConfig } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/redesign/routes";
import type { Industry } from "./data";

// Figma: "Hero · Resources" (446:7096, 1440×1000; Mobile 1035:25220, 390×714). Figma has no motion
// or links on the topic cards: here they deal out on load, lift on hover, and filter the articles.

// x/y/r are Figma's: each card turns around its own top-left corner.
const TOPICS: {
  tag: Industry;
  lines: string[];
  img: string;
  bg: string;
  dark?: boolean;
  x: number;
  y: number;
  r: number;
  m: number;
}[] = [
  {
    tag: "Tech",
    lines: ["Hire AI talent", "without the", "salary overhead"],
    img: "4f73892a2b",
    bg: "#F7C531",
    x: 52.8,
    y: 480.3,
    r: 10,
    m: 1,
  },
  {
    tag: "Healthcare",
    lines: ["Cut denials", "with dedicated", "billing teams"],
    img: "ec37b7b337",
    bg: "#17110C",
    dark: true,
    x: 273.3,
    y: 520.8,
    r: 6,
    m: 3,
  },
  {
    tag: "Finance",
    lines: ["Clean books,", "healthy", "cash flow"],
    img: "3c041ecf06",
    bg: "#F99621",
    x: 494.3,
    y: 550.1,
    r: 2,
    m: 5,
  },
  {
    tag: "Construction",
    lines: ["Win more bids", "with faster", "estimates"],
    img: "6de6e2be20",
    bg: "#17110C",
    dark: true,
    x: 715.8,
    y: 558.1,
    r: -2,
    m: 6,
  },
  {
    tag: "Legal",
    lines: ["Meet every", "filing deadline"],
    img: "d861c6f5df",
    bg: "#F7C531",
    x: 938,
    y: 544.8,
    r: -6,
    m: 4,
  },
  {
    tag: "Pest Control",
    lines: ["Free your", "field team"],
    img: "28ad234724",
    bg: "#17110C",
    dark: true,
    x: 1160.7,
    y: 520.2,
    r: -10,
    m: 2,
  },
];
const MOBILE = [...TOPICS].sort((a, b) => a.m - b.m);

function Topic({ t, pick }: { t: (typeof TOPICS)[number]; pick: (i: Industry) => void }) {
  return (
    <a
      href="#articles"
      onClick={() => pick(t.tag)}
      className="relative block h-[300px] w-[230px] overflow-hidden rounded-[26px] text-left shadow-[0_18px_36px_rgba(0,0,0,0.25)] transition-transform duration-300 ease-out hover:-translate-y-[14px] focus-visible:-translate-y-[14px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
      style={{ background: t.bg }}
    >
      <span className="absolute inset-x-0 bottom-0 h-[174px]">
        <Image
          src={`/redesign/people/${t.img}.webp`}
          alt=""
          fill
          sizes="230px"
          className="object-cover"
          draggable={false}
        />
        <span
          className="absolute inset-x-[-1px] top-[-1px] h-[61px]"
          style={{ background: `linear-gradient(180deg, ${t.bg}, ${t.bg}00)` }}
        />
      </span>
      <span
        className={`absolute left-[20px] top-[22px] text-[20px] font-semibold leading-[24px] ${t.dark ? "text-white" : "text-[#17110C]"}`}
      >
        {t.lines.map((l) => (
          <span key={l} className="block whitespace-nowrap">
            {l}{" "}
          </span>
        ))}
      </span>
      <span className="absolute bottom-[16px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-[12px] py-[5px] text-[12px] font-medium leading-[16px] text-[#17110C]">
        {t.tag}
      </span>
    </a>
  );
}

export default function ResourcesHero({ pick }: { pick: (i: Industry) => void }) {
  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="resources-heading"
        className="desk-zoom relative overflow-hidden bg-[linear-gradient(180deg,#120C08,#2A190C)] px-[24px] py-[48px] lg:h-[1000px] lg:p-0"
      >
        <div aria-hidden className="hidden lg:block">
          <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
            <span className="absolute left-[-100px] top-[-100px] h-[500px] w-[600px] rounded-full bg-[#F99621]/[0.12] blur-[80px]" />
            <span className="absolute left-[1000px] top-[40px] h-[420px] w-[520px] rounded-full bg-[#F99621]/10 blur-[80px]" />
          </div>
          <svg
            viewBox="0 0 1440 520"
            preserveAspectRatio="none"
            className="absolute left-0 top-[540px] h-[520px] w-full"
          >
            <defs>
              <linearGradient id="res-band" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0.2" stopColor="#F99621" />
                <stop offset="0.8" stopColor="#F7C531" />
              </linearGradient>
            </defs>
            <path d="M0 0C480 173.33 960 173.33 1440 0V520H0Z" fill="url(#res-band)" />
          </svg>
        </div>

        <div className="relative flex flex-col items-center gap-[16px] text-center lg:gap-0 lg:pt-[170px]">
          <h1
            id="resources-heading"
            className="text-[36px] font-medium leading-[45px] tracking-[-0.9px] text-white lg:text-[60px] lg:leading-[68px] lg:tracking-[-1.5px]"
          >
            Insights on talent, outsourcing, <br />
            and <span className="text-[#F99621]">the future of work.</span>
          </h1>
          <p className="text-[18px] leading-[23px] text-white/60 lg:mt-[18px] lg:leading-[28px]">
            Guides, stories and research from the All Talentz team.
          </p>
          <Link
            href={ROUTES.blog}
            className="inline-flex h-[44px] items-center self-start rounded-full bg-white px-[24px] text-[14px] font-medium leading-[20px] text-[#17110C] transition-colors duration-200 hover:bg-[#FFE3C2] lg:mt-[32px] lg:self-center"
          >
            Browse articles
          </Link>
        </div>

        {/* Desktop: the fan */}
        <ul className="absolute left-1/2 top-0 hidden w-[1440px] -translate-x-1/2 lg:block">
          {TOPICS.map((t, i) => (
            <li
              key={t.tag}
              className="absolute origin-top-left focus-within:z-10 hover:z-10"
              style={{ left: t.x, top: t.y, transform: `rotate(${t.r}deg)` }}
            >
              <motion.div
                initial={{ opacity: 0, y: 160 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              >
                <Topic t={t} pick={pick} />
              </motion.div>
            </li>
          ))}
        </ul>
        <span
          aria-hidden
          className="absolute left-1/2 top-[880px] hidden h-[1400px] w-[max(3200px,222.3%)] -translate-x-1/2 rounded-[50%] bg-[#FFF8EF] lg:block"
        />

        {/* Mobile: a swipe row. The extra padding leaves room for the shadows. */}
        <ul className="relative -mx-[24px] -mb-[48px] mt-[16px] flex snap-x snap-mandatory scroll-px-[24px] gap-[12px] overflow-x-auto px-[24px] pb-[48px] [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden">
          {MOBILE.map((t) => (
            <li key={t.tag} className="shrink-0 snap-start">
              <Topic t={t} pick={pick} />
            </li>
          ))}
        </ul>
      </section>
    </MotionConfig>
  );
}
