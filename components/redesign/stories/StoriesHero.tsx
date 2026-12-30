"use client";

import { motion, MotionConfig } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/redesign/routes";

// Figma: Success Stories · Desktop (428:6716) hero, 1440×800; Mobile (1034:26848) "Hero", 390×1238.
// Figma has no motion here: the photo pills open one after the other on load.

const SUB = "See how companies across the U.S. are working smarter with All Talentz.";
const P = "/redesign/stories/";
const EASE = [0.22, 1, 0.36, 1] as const;

const PILLS = [
  {
    src: `${P}hero-top.webp`,
    alt: "Three medical professionals in scrubs",
    x: 0,
    y: 0,
    w: 230,
    h: 140,
  },
  {
    src: `${P}hero-desk.webp`,
    mobile: `${P}hero-desk-mobile.webp`,
    alt: "Bookkeeper going through paperwork at his desk",
    x: 0,
    y: 156,
    w: 230,
    h: 330,
  },
  {
    src: `${P}hero-team.webp`,
    mobile: `${P}hero-team-mobile.webp`,
    alt: "Smiling healthcare professional with her arms crossed",
    x: 246,
    y: 0,
    w: 230,
    h: 486,
  },
  {
    src: `${P}hero-yellow.webp`,
    alt: "Professional with glasses in a yellow jumper",
    x: 246,
    y: 270,
    w: 230,
    h: 216,
    ring: true,
  },
];
const STATS = [
  { v: "68%", l: "Billing cost cut" },
  { v: "48 h", l: "To shortlist" },
  { v: "6", l: "Industries served" },
];
// Figma crops these tighter on desktop than on mobile.
const ROW = [1, 2, 3, 4];

const CTA =
  "inline-flex h-[60px] w-[166px] items-center justify-center rounded-full bg-[#18181B] text-[16px] font-medium leading-[24px] text-white transition-colors duration-200 hover:bg-[#3F3F46]";

function Badge() {
  return (
    <div className="flex items-center gap-[14px] text-[#18181B]">
      <svg width="28" height="28" viewBox="0 0 18 18" aria-hidden>
        <path
          d="M9 0.5L11.1 6.7L17.6 6.7L12.4 10.6L14.3 16.8L9 13.1L3.7 16.8L5.6 10.6L0.4 6.7L6.9 6.7Z"
          fill="currentColor"
        />
      </svg>
      <div className="flex flex-col gap-[2px]">
        <span className="text-[16px] font-medium leading-[24px]">
          ISO 27001 &amp; SOC 2 certified
        </span>
        <Link
          href={ROUTES.globalTalentz}
          className="w-fit text-[14px] leading-[20px] underline underline-offset-2 hover:text-[#A65A08]"
        >
          See how we work
        </Link>
      </div>
    </div>
  );
}

function Pill({
  i,
  children,
  className,
  style,
}: {
  i: number;
  children: React.ReactNode;
  className: string;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      style={style}
      initial={{ opacity: 0, scale: 0.86, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE, delay: 0.08 + i * 0.1 }}
    >
      {children}
    </motion.div>
  );
}

function MobilePhoto({ i, h }: { i: number; h: number }) {
  return (
    <Pill i={i} className="relative flex-1 rounded-[16px]" style={{ height: h }}>
      <Image
        src={PILLS[i].mobile ?? PILLS[i].src}
        alt={PILLS[i].alt}
        fill
        sizes="205px"
        className="object-cover"
        priority={i !== 1}
      />
    </Pill>
  );
}

export default function StoriesHero() {
  return (
    <MotionConfig reducedMotion="user">
      <section aria-labelledby="ss-hero" className="relative overflow-hidden bg-white">
        <div className="flex flex-col gap-[16px] px-[24px] py-[48px] lg:hidden">
          <h1 className="text-[50px] font-medium leading-[63px] tracking-[-2px] text-[#18181B] max-[359px]:text-[43px] max-[359px]:leading-[54px]">
            Real business, <br />
            Real result.
          </h1>
          <p className="text-[18px] leading-[23px] text-[#52525B]">{SUB}</p>
          <Link href={ROUTES.getTalentz} className={CTA}>
            Get Talentz
          </Link>
          <div className="flex h-[216px] max-w-[420px] items-start gap-[10px]">
            <MobilePhoto i={0} h={101} />
            <MobilePhoto i={2} h={216} />
          </div>
          <Badge />
          <div className="flex h-[216px] max-w-[420px] items-start gap-[10px]">
            <MobilePhoto i={1} h={216} />
            <MobilePhoto i={3} h={156} />
          </div>
          <dl className="flex gap-[8px]">
            {STATS.map((s) => (
              <div key={s.l} className="flex flex-col-reverse gap-[2px]">
                <dt className="whitespace-nowrap text-[12px] leading-[16px] text-[#52525B]">
                  {s.l}
                </dt>
                <dd className="text-[28px] font-semibold leading-[28px] tracking-[-0.28px] text-[#18181B]">
                  {s.v}
                </dd>
              </div>
            ))}
          </dl>
          <a href="#stories" className="flex flex-col gap-[12px]">
            <span className="grid max-w-[420px] grid-cols-3 gap-[10px]">
              {ROW.map((h) => (
                <span key={h} className="relative aspect-square overflow-hidden rounded-full">
                  <Image
                    src={`${P}row-${h}-mobile.webp`}
                    alt=""
                    fill
                    sizes="134px"
                    className="object-cover"
                  />
                </span>
              ))}
            </span>
            <span className="flex flex-col gap-[2px]">
              <span className="text-[14px] font-medium leading-[20px] text-[#18181B]">
                HEALTHCARE
              </span>
              <span className="text-[12px] leading-[16px] text-[#52525B]">
                68% reduction in billing costs
              </span>
            </span>
          </a>
        </div>

        <div className="desk-zoom relative hidden h-[800px] lg:block">
          <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
            {/* Wide enough that the wash isn't cut at the 1440 frame on big windows. */}
            <div
              aria-hidden
              className="absolute left-[-600px] right-[-600px] top-0 h-[560px] overflow-hidden"
            >
              <span
                className="absolute left-[340px] top-[-260px] h-[820px] w-[980px] blur-[40px]"
                style={{
                  background:
                    "radial-gradient(closest-side, rgba(255,194,90,0.85), rgba(255,217,138,0.55) 45%, rgba(255,255,255,0))",
                }}
              />
            </div>
            <div className="absolute left-[116px] top-[150px]">
              <Badge />
            </div>
            <h1
              id="ss-hero"
              className="absolute left-[112px] top-[214px] whitespace-nowrap text-[84px] font-medium leading-[88px] tracking-[-3.36px] text-[#18181B]"
            >
              Real business,
              <br />
              Real result.
            </h1>
            <p className="absolute left-[116px] top-[410px] w-[520px] text-[18px] leading-[28px] text-[#52525B]">
              {SUB}
            </p>
            <Link href={ROUTES.getTalentz} className={`absolute left-[116px] top-[498px] ${CTA}`}>
              Get Talentz
            </Link>
            <div className="absolute left-[116px] top-[610px] flex items-center gap-[44px]">
              <Stat {...STATS[0]} />
              <Stat {...STATS[1]} />
              <span className="flex">
                {[1, 2, 3].map((h, i) => (
                  <Image
                    key={h}
                    src={`${P}stat-${h}.webp`}
                    alt=""
                    width={80}
                    height={80}
                    className={`h-[40px] w-[40px] rounded-full border-[2.5px] border-white object-cover ${i ? "ml-[-12px]" : ""}`}
                  />
                ))}
              </span>
              <Stat {...STATS[2]} />
            </div>

            <div className="absolute left-[760px] top-[130px]">
              {PILLS.map((p, i) => (
                <Pill
                  key={p.src}
                  i={i}
                  className={`group absolute ${p.ring ? "border-[6px] border-white" : ""}`}
                  style={{
                    left: p.x,
                    top: p.y,
                    width: p.w,
                    height: p.h,
                    borderRadius: Math.min(p.w, p.h) / 2,
                  }}
                >
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="320px"
                    priority
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                </Pill>
              ))}
            </div>
            <a
              href="#stories"
              className="group absolute left-[760px] top-[660px] flex items-center gap-[18px]"
            >
              <RowPhoto h={ROW[0]} />
              <span className="flex w-[162px] flex-col gap-[2px]">
                <span className="text-[14px] font-medium leading-[20px] text-[#18181B]">
                  HEALTHCARE
                </span>
                <span className="whitespace-nowrap text-[12px] leading-[16px] text-[#52525B] group-hover:text-[#18181B]">
                  68% reduction in billing costs
                </span>
              </span>
              {ROW.slice(1).map((h) => (
                <RowPhoto key={h} h={h} />
              ))}
            </a>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

const RowPhoto = ({ h }: { h: number }) => (
  <Image
    src={`${P}row-${h}.webp`}
    alt=""
    width={128}
    height={128}
    className="h-[64px] w-[64px] rounded-full object-cover"
  />
);
const Stat = ({ v, l }: { v: string; l: string }) => (
  <span className="flex flex-col gap-[2px]">
    <span className="text-[28px] font-semibold leading-[36px] tracking-[-0.28px] text-[#18181B]">
      {v}
    </span>
    <span className="whitespace-nowrap text-[12px] leading-[16px] text-[#52525B]">{l}</span>
  </span>
);
