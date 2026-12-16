import Image from "next/image";
import type { CSSProperties } from "react";
import Button from "@/components/redesign/Button";
import { AvatarStack, Tick } from "./parts";
import PlayWhenVisible from "./PlayWhenVisible";

// Figma: Healthcare · Desktop (255:2420) hero, y 100–800 under the header; Mobile hero (1031:23446) 390×767.
// The photo collage with its floating cards is one piece of art: drawn at desktop size and scaled
// to 342px wide on mobile (the Figma mobile group is the desktop art at 0.514).

export type HeroContent = {
  heading: readonly [string, string, string];
  /** Hand-drawn underline under one word group, in hero coordinates (page y − 100). */
  underline: { left: number; top: number; width: number };
  sub: string;
  cta: { label: string; href: string };
  avatars: readonly string[];
  stat: { value: string; label: string };
  photos: { topLeft: string; bottomLeft: string; tall: string; alt: readonly [string, string, string] };
  cards: {
    shortlist: { label: string; value: string };
    savings: { title: string; value: string; note: string };
    badge: readonly [string, string];
    /** "Ready in 7 days" pill; not every page has it. */
    pill?: string;
  };
  /** Size of Figma's photo-and-cards group (from 726, 80 on the page). Its width differs with the pill
   *  text; the mobile hero shows the group scaled to `mobileWidth` (default 342). */
  art: { width: number; height: number; mobileWidth?: number };
  /** Where a mobile frame breaks the plain scaling: the two big numbers set in mobile px, and the
   *  shortlist card moved up (in desktop px). */
  mobileTweaks?: { shortlistPx: number; savingsPx: number; shortlistTop: number };
};

const mobileScale = (c: HeroContent) => (c.art.mobileWidth ?? 342) / c.art.width;

const card = "absolute flex flex-col rounded-[18px] bg-white shadow-[inset_0_0_0_1px_#F4F4F5,0_16px_32px_rgba(77,38,0,0.16)]";

// Coordinates are the desktop frame's, relative to the art origin (726, 80 on the page).
function HeroArt({ c, mobile }: { c: HeroContent; mobile?: boolean }) {
  const tweaks = mobile ? c.mobileTweaks : undefined;
  const shortlistPx = tweaks ? tweaks.shortlistPx / mobileScale(c) : 28;
  const savingsPx = tweaks ? tweaks.savingsPx / mobileScale(c) : 24;
  return (
    <div className="absolute left-0 top-0" style={{ width: c.art.width, height: c.art.height }}>
      <Image
        src={c.photos.topLeft}
        alt={c.photos.alt[0]}
        width={260}
        height={262}
        sizes={mobile ? "134px" : "260px"}
        loading="eager"
        className="absolute left-[94px] top-[90px] h-[262px] w-[260px] rounded-[28px_28px_28px_80px] object-cover"
      />
      <Image
        src={c.photos.bottomLeft}
        alt={c.photos.alt[1]}
        width={260}
        height={262}
        sizes={mobile ? "134px" : "260px"}
        loading="eager"
        className="absolute left-[94px] top-[368px] h-[262px] w-[260px] rounded-[28px_28px_80px_28px] object-cover"
      />
      <Image
        src={c.photos.tall}
        alt={c.photos.alt[2]}
        width={244}
        height={540}
        sizes={mobile ? "126px" : "244px"}
        loading="eager"
        className="absolute left-[370px] top-[90px] h-[540px] w-[244px] rounded-[28px_80px_28px_28px] object-cover"
      />

      <div
        className={`${card} ind-float gap-[4px] px-[18px] py-[14px]`}
        style={{ left: 4, top: tweaks?.shortlistTop ?? 38, transform: "rotate(-14deg)", transformOrigin: "0 0", ...float(6, 0) }}
      >
        <span className="whitespace-nowrap text-[12px] font-medium leading-[16px] text-[#52525B]">{c.cards.shortlist.label}</span>
        <span
          className="whitespace-nowrap font-semibold leading-[36px] text-[#18181B]"
          style={{ fontSize: shortlistPx, letterSpacing: -0.01 * shortlistPx }}
        >
          {c.cards.shortlist.value}
        </span>
      </div>
      <div
        className={`${card} ind-float gap-[4px] px-[18px] py-[14px]`}
        style={{ left: 542, top: 48, transform: "rotate(8deg)", transformOrigin: "0 0", ...float(7, -2.2) }}
      >
        <span className="whitespace-nowrap text-[14px] font-medium leading-[20px] text-[#18181B]">{c.cards.savings.title}</span>
        <span className="whitespace-nowrap font-semibold leading-[32px] text-[#A65A08]" style={{ fontSize: savingsPx }}>
          {c.cards.savings.value}
        </span>
        <span className="whitespace-nowrap text-[12px] leading-[16px] text-[#52525B]">{c.cards.savings.note}</span>
      </div>
      {/* The badge hugs its text. Figma keeps its raised corner level across the pages, so its top
          drops by width × sin 16°: a top margin in % of the shrink-wrapped width does exactly that. */}
      <div className="absolute left-0 top-[326.5px] w-max">
        <div
          className={`${card.replace("absolute ", "relative ")} ind-float items-center gap-[4px] px-[18px] py-[14px]`}
          style={{ marginTop: "27.56%", transform: "rotate(-16deg)", transformOrigin: "0 0", ...float(6.5, -1.1) }}
        >
          <span className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-[#EDFDF4]">
            <Tick w={12} h={9} color="#0B7F48" stroke={2} />
          </span>
          <span className="whitespace-nowrap text-center text-[14px] font-medium leading-[20px] text-[#18181B]">
            {c.cards.badge[0]}
            <br />
            {c.cards.badge[1]}
          </span>
        </div>
      </div>
      {c.cards.pill && (
        <div
          className="ind-float absolute flex h-[40px] items-center gap-[8px] rounded-full bg-white py-[8px] pl-[8px] pr-[14px] shadow-[0_10px_24px_rgba(77,38,0,0.16)]"
          style={{ left: 484, top: 560, transform: "rotate(8deg)", transformOrigin: "0 0", ...float(5.5, -3.3) }}
        >
          <span className="h-[24px] w-[24px] rounded-full bg-[#F99621]" />
          <span className="whitespace-nowrap text-[14px] font-medium leading-[20px] text-[#18181B]">{c.cards.pill}</span>
        </div>
      )}
    </div>
  );
}

// The double swoosh (Figma: Underline swoosh, a 363-wide vector stretched to each page's word).
// Each stroke is its own layer so they draw one after the other (.ind-wipe, left to right).
const SWOOSH = ["M0 7.49C104.1 -0.51 242.9 -2.51 363 3.49", "M52.05 11.49C173.5 5.49 277.6 5.49 353 9.49"];
function Underline({ width }: { width: number }) {
  return (
    <span className="relative block h-[11.5px]" style={{ width }}>
      {SWOOSH.map((d) => (
        <svg
          key={d}
          width={width}
          height="11.5"
          viewBox="0 0 363 11.5"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden
          className="ind-wipe absolute inset-0 overflow-visible"
        >
          <path d={d} stroke="#F99621" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
      ))}
    </span>
  );
}

const float = (dur: number, delay: number) => ({ "--float-dur": `${dur}s`, "--float-delay": `${delay}s` }) as CSSProperties;

export default function IndustryHero({ c }: { c: HeroContent }) {
  return (
    <section aria-label="Overview" className="relative overflow-x-clip">
      <PlayWhenVisible />
      {/* Mobile (1031:23446): stack p48/24 gap16 */}
      <div className="flex flex-col gap-[16px] px-[24px] py-[48px] lg:hidden">
        <h1 className="text-[39px] font-medium leading-[49px] tracking-[-0.975px] text-[#18181B]">
          {c.heading[0]}
          <br />
          {c.heading[1]}
          <br />
          {c.heading[2]}
        </h1>
        <p className="text-[18px] leading-[23px] text-[#52525B]">{c.sub}</p>
        <div>
          <Button href={c.cta.href}>{c.cta.label}</Button>
        </div>
        <div className="relative" style={{ width: c.art.mobileWidth ?? 342, height: c.art.height * mobileScale(c) }}>
          <div className="absolute left-0 top-0 origin-top-left" style={{ transform: `scale(${mobileScale(c)})` }}>
            <HeroArt c={c} mobile />
          </div>
        </div>
      </div>

      {/* Desktop: the 1440 frame from y 100 (below the header), 700 tall */}
      <div className="desk-zoom relative hidden h-[700px] lg:block">
        <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
          <span aria-hidden className="absolute left-[880px] top-[-20px] h-[560px] w-[620px] rounded-full bg-[#F99621]/[0.14] blur-[80px]" />
          <span aria-hidden className="absolute left-[-160px] top-[420px] h-[420px] w-[560px] rounded-full bg-[#F7D90F]/[0.12] blur-[80px]" />

          <h1 className="absolute left-[116px] top-[110px] w-[625px] text-[54px] font-medium leading-[62px] tracking-[-1.35px] text-[#18181B]">
            {c.heading[0]}
            <br />
            {c.heading[1]}
            <br />
            {c.heading[2]}
          </h1>
          <div className="absolute" style={{ left: c.underline.left, top: c.underline.top }}>
            <Underline width={c.underline.width} />
          </div>
          <p className="absolute left-[116px] top-[320px] w-[459px] text-[18px] leading-[28px] text-[#52525B]">{c.sub}</p>
          <div className="absolute left-[116px] top-[384px]">
            <Button href={c.cta.href}>{c.cta.label}</Button>
          </div>
          <div className="absolute left-[116px] top-[488px] flex h-[58px] items-center gap-[16px]">
            <AvatarStack hashes={c.avatars} size={40} ring={2.5} overlap={12} />
            <div className="flex flex-col gap-[2px]">
              <span className="text-[28px] font-semibold leading-[36px] tracking-[-0.28px] text-[#18181B]">{c.stat.value}</span>
              <span className="text-[14px] leading-[20px] text-[#52525B]">{c.stat.label}</span>
            </div>
          </div>

          <div className="absolute left-[726px] top-[-20px]">
            <HeroArt c={c} />
          </div>
        </div>
      </div>
    </section>
  );
}
