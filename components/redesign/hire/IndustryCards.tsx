import Image from "next/image";
import Link from "next/link";
import { INDUSTRIES, type Industry } from "./data";
import StackBlur from "./StackBlur";

// Figma: Hire Talentz › Industries intro (222:15687) + Sticky card · <industry> (222:15691…).
// Each card frame is STICKY_SCROLLS: it pins to the top of the viewport and the next one
// stacks over it 22px lower (desktop) / 10px lower (mobile). The section after the stack
// (Custom request) scrolls up over the pinned cards, so they stay pinned to the page end.

// Layer blur 140 ≈ CSS blur(70px). Positions are in the 1440 frame, relative to the intro top (y 922).
const GLOWS = [
  { x: 60.5, y: 200, w: 560, h: 460, c: "rgba(249,150,33,0.5)" },
  { x: 860.5, y: 260, w: 480, h: 400, c: "rgba(247,217,15,0.45)" },
  { x: 520.5, y: 900, w: 460, h: 360, c: "rgba(91,91,214,0.22)" },
  { x: 1060.5, y: 1500, w: 380, h: 320, c: "rgba(31,138,132,0.25)" },
  { x: 180.5, y: 2100, w: 380, h: 300, c: "rgba(176,48,106,0.22)" },
  { x: 900.5, y: 2700, w: 480, h: 400, c: "rgba(249,150,33,0.35)" },
];
const dz = (px: number) => `calc(var(--dz, 1) * ${px}px)`;

function Explore({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="flex h-[52px] w-[161.6px] items-center justify-center rounded-full bg-[#F99621] font-montserrat text-[14px] leading-[17px] text-[#121212] transition-colors duration-200 hover:bg-[#BB7119] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] focus-visible:ring-offset-2"
    >
      Explore
    </Link>
  );
}

const glass = (ind: Industry, first: boolean) => ({
  background: `linear-gradient(90deg, rgba(${ind.tint},0.22) 0%, rgba(${ind.tint},0.04) 60%, rgba(${ind.tint},0) 100%), rgba(255,255,255,0.62)`,
  boxShadow: `inset 0 0 0 1.2px rgba(255,255,255,0.85), inset 0 1px 0 rgba(255,255,255,0.7), ${
    first ? "0 24px 56px rgba(115,56,0,0.16)" : "0 -10px 40px rgba(115,56,0,0.16)"
  }`,
});

function DesktopCard({ ind, i }: { ind: Industry; i: number }) {
  return (
    <div
      className="relative mx-auto h-[420px] w-[1160px] rounded-[40px] stack-glass"
      style={glass(ind, i === 0)}
    >
      <Image
        src={`/redesign/industries/${ind.key}.webp`}
        alt=""
        width={300}
        height={300}
        sizes="300px"
        className="absolute left-[64px] top-[60px] h-[300px] w-[300px] rounded-[28px] object-cover shadow-[0_16px_32px_rgba(51,26,0,0.18)]"
      />
      <div className="absolute left-[440px] top-[77px] flex w-[560px] flex-col gap-[16px]">
        <p className="text-[14px] font-medium leading-[20px] text-[#A65A08]">{`0${i + 1} / 06`}</p>
        <h3 className="text-[60px] font-medium leading-[66px] tracking-[-1.5px] text-[#18181B]">{ind.title}</h3>
        <p className="text-[20px] leading-[28px] text-[#52525B]">{ind.roles}</p>
        <span className="h-[8px]" aria-hidden />
        <Explore href={ind.href} label={`Explore ${ind.title}`} />
      </div>
    </div>
  );
}

function MobileCard({ ind, i }: { ind: Industry; i: number }) {
  return (
    <div
      className="mx-[24px] flex h-[486px] flex-col gap-[12px] rounded-[28px] px-[21.2px] py-[25.2px] stack-glass"
      style={glass(ind, i === 0)}
    >
      <Image
        src={`/redesign/industries/${ind.key}.webp`}
        alt=""
        width={181}
        height={181}
        sizes="181px"
        className="h-[181px] w-[181px] rounded-[16px] object-cover"
      />
      <p className="text-[14px] font-medium leading-[18px] text-[#A65A08]">{`0${i + 1} / 06`}</p>
      <h3 className="text-[36px] font-medium leading-[45px] tracking-[-0.9px] text-[#18181B]">{ind.title}</h3>
      <p className="text-[18px] leading-[23px] text-[#52525B]">{ind.roles}</p>
      <Explore href={ind.href} label={`Explore ${ind.title}`} />
    </div>
  );
}

export function IndustriesIntro() {
  return (
    <>
      <div className="flex flex-col gap-[16px] px-[24px] py-[48px] lg:hidden">
        <p className="text-[14px] font-medium leading-[18px] text-[#A65A08]">Industries we serve</p>
        <h2 className="text-[35px] font-bold leading-[44px] tracking-[-0.35px] text-[#18181B]">
          Six industries. One talent partner.
        </h2>
        <p className="text-[18px] leading-[23px] text-[#52525B]">Scroll to explore each team.</p>
      </div>
      <div className="desk-zoom relative mt-[24px] hidden h-[264px] flex-col items-center gap-[12px] pt-[112px] text-center lg:flex">
        <p className="text-[14px] font-medium leading-[20px] text-[#A65A08]">Industries we serve</p>
        <h2 className="text-[48px] font-bold leading-[56px] tracking-[-0.48px] text-[#18181B]">
          Six industries. One talent partner.
        </h2>
        <p className="text-[18px] leading-[28px] text-[#52525B]">Scroll to explore each team.</p>
      </div>
    </>
  );
}

// Desktop glows, scaled with the page zoom so they keep their place on 1024–1439 screens.
export function IndustryGlows() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 hidden h-full overflow-hidden lg:block">
      {GLOWS.map((g, i) => (
        <span
          key={i}
          className="absolute rounded-full blur-[70px]"
          style={{
            left: `calc(50% + ${dz(g.x - 720)})`,
            top: dz(g.y),
            width: dz(g.w),
            height: dz(g.h),
            background: g.c,
          }}
        />
      ))}
    </div>
  );
}

// One sticky frame per industry: 646 tall on mobile (pinned 80 + 10i), 560 on desktop (110 + 22i).
export function StickyIndustryCards() {
  return (
    <>
      {INDUSTRIES.map((ind, i) => (
        <section
          key={ind.key}
          aria-label={ind.title}
          data-stack-card
          className="desk-zoom sticky top-0 h-[646px] lg:h-[560px] lg:pt-[var(--pt-lg)]"
          style={{ ["--pt-lg" as string]: `${110 + 22 * i}px` }}
        >
          <div className="lg:hidden" style={{ paddingTop: 80 + 10 * i }}>
            <MobileCard ind={ind} i={i} />
          </div>
          <div className="hidden lg:block">
            <DesktopCard ind={ind} i={i} />
          </div>
        </section>
      ))}
      <StackBlur />
      {/* Scroll runway (222:15757 / 1044:26354): room for the last card to settle. */}
      <div aria-hidden className="desk-zoom h-[200px] lg:h-[360px]" />
    </>
  );
}
