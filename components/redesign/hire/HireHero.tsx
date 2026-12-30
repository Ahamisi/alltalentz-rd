"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { INDUSTRIES } from "./data";

// Figma: Hire Talentz · Desktop › Hero (200:15758), 1440×898, and Mobile › Hero (1030:23265).
// Industry stack (200:13617…200:13877): six states, AFTER_TIMEOUT 5s → next, smart animate
// 550ms ease-in-out-cubic. Tabs and the side cards jump to their state.

const ADVANCE_MS = 5000;
const N = INDUSTRIES.length;
const T = "duration-[550ms] ease-in-out-cubic motion-reduce:transition-none";

// Desktop slots inside the 1440×560 stack: offset from the active card → geometry.
const SLOT = {
  center: { left: 570, top: 0, w: 300, h: 360, rot: 0, op: 1, z: 30, r: 28, b: 4 },
  right: { left: 800, top: 44, w: 220, h: 290, rot: 5, op: 1, z: 20, r: 22, b: 3 },
  left: { left: 420, top: 44, w: 220, h: 290, rot: -5, op: 1, z: 20, r: 22, b: 3 },
  hidden: { left: 630, top: 70, w: 180, h: 230, rot: 0, op: 0, z: 10, r: 22, b: 3 },
};
const slotFor = (d: number) => (d === 0 ? SLOT.center : d === 1 ? SLOT.right : d === N - 1 ? SLOT.left : SLOT.hidden);

// Desktop tab bar (200:13655): fixed tab widths, 4px apart, 6px inset.
const TAB_W = [112, 115, 218, 122, 92, 76];
const TAB_X = TAB_W.map((_, i) => 6 + TAB_W.slice(0, i).reduce((a, b) => a + b + 4, 0));

function useIndustryCycle() {
  const [active, setActive] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [inView, setInView] = useState(true);
  const reduce = useReducedMotion();
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reduce) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % N), ADVANCE_MS);
    return () => clearTimeout(t);
  }, [active, inView, reduce, cycle]);

  const go = (i: number) => {
    setActive(((i % N) + N) % N);
    setCycle((c) => c + 1);
  };
  return { active, go, root };
}

function Chip({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`flex h-[30px] items-center gap-[6px] whitespace-nowrap rounded-full bg-white/[0.56] pl-[10px] pr-[12px] text-[12px] font-medium leading-[16px] text-[#18181B] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.72)] backdrop-blur-[6px] ${className}`}
    >
      {children}
    </span>
  );
}

function CardFace({ i, active }: { i: number; active: boolean }) {
  const ind = INDUSTRIES[i];
  return (
    <>
      <Image
        src={`/redesign/hire/card-${ind.key}.webp`}
        alt=""
        fill
        sizes="300px"
        className="object-cover"
        priority={i === 0}
      />
      <Link
        href={ind.href}
        tabIndex={active ? 0 : -1}
        aria-hidden={!active}
        className={`absolute right-[14px] top-[14px] flex h-[26px] items-center rounded-full bg-white/[0.56] px-[10px] text-[12px] font-medium leading-[16px] text-[#18181B] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.72)] backdrop-blur-[6px] transition-opacity ${T} hover:bg-white/80 ${
          active ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        Explore
      </Link>
      <Chip className={`absolute bottom-[14px] left-[14px] transition-opacity ${T} ${active ? "opacity-100" : "opacity-0"}`}>
        <span className="h-[8px] w-[8px] rounded-full bg-[#F99621]" />
        {ind.role}
      </Chip>
    </>
  );
}

function DesktopStack({ active, go }: { active: number; go: (i: number) => void }) {
  return (
    <div className="absolute left-0 top-[312px] h-[560px] w-[1440px]">
      {INDUSTRIES.map((ind, i) => {
        const d = (i - active + N) % N;
        const s = slotFor(d);
        const isActive = d === 0;
        return (
          <div
            key={ind.key}
            onClick={isActive || s === SLOT.hidden ? undefined : () => go(i)}
            aria-hidden={!isActive}
            className={`absolute overflow-hidden bg-[#F4E7D8] transition-[left,top,width,height,transform,opacity,border-radius,box-shadow] ${T} ${
              isActive ? "shadow-[0_24px_48px_rgba(102,51,0,0.28)]" : "cursor-pointer shadow-[0_12px_28px_rgba(102,51,0,0.16)]"
            } ${s === SLOT.hidden ? "pointer-events-none" : ""}`}
            style={{
              left: s.left,
              top: s.top,
              width: s.w,
              height: s.h,
              opacity: s.op,
              zIndex: s.z,
              borderRadius: s.r,
              transform: `rotate(${s.rot}deg)`,
              transformOrigin: "0 0",
            }}
          >
            <CardFace i={i} active={isActive} />
            <span
              aria-hidden
              className={`pointer-events-none absolute inset-0 transition-[box-shadow,border-radius] ${T}`}
              style={{ borderRadius: s.r, boxShadow: `inset 0 0 0 ${s.b}px rgba(255,255,255,0.7)` }}
            />
          </div>
        );
      })}

      <p
        key={active}
        aria-live="polite"
        className="absolute left-[440px] top-[392px] w-[560px] animate-[ai-fade_550ms_ease-out] text-center text-[18px] leading-[28px] text-[#52525B]"
      >
        {INDUSTRIES[active].desc}
      </p>

      <div
        role="tablist"
        aria-label="Industries"
        className="absolute left-[336.5px] top-[488px] flex h-[52px] w-[767px] items-center gap-[4px] rounded-full bg-white/[0.56] px-[6px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.72),0_12px_32px_rgba(102,51,0,0.12)] backdrop-blur-[10px]"
      >
        <span
          aria-hidden
          className={`absolute top-[6px] h-[40px] rounded-full bg-[#18181B] shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_4px_10px_rgba(0,0,0,0.2)] transition-[left,width] ${T}`}
          style={{ left: TAB_X[active], width: TAB_W[active] }}
        />
        {INDUSTRIES.map((ind, i) => (
          <button
            key={ind.key}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => go(i)}
            className={`relative h-[40px] shrink-0 rounded-full text-[14px] font-medium leading-[20px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#F99621] ${T} ${
              i === active ? "text-white" : "text-[#52525B] hover:text-[#18181B]"
            }`}
            style={{ width: TAB_W[i] }}
          >
            {ind.tab}
          </button>
        ))}
      </div>
    </div>
  );
}

// Below 1024px we don't follow Figma's mobile frame (side cards cut off on the right, tabs wrapped into a tall block).
// It mirrors the desktop instead: active card in the centre, a neighbour either side, one row of tabs.
const MOBILE_SLOT = {
  center: { x: "0px", y: 0, scale: 1, rot: 0, op: 1, z: 30 },
  right: { x: "clamp(104px, 27vw, 220px)", y: 10, scale: 0.82, rot: 6, op: 1, z: 20 },
  left: { x: "calc(-1 * clamp(104px, 27vw, 220px))", y: 10, scale: 0.82, rot: -6, op: 1, z: 20 },
  hidden: { x: "0px", y: 0, scale: 0.7, rot: 0, op: 0, z: 10 },
};
const mobileSlotFor = (d: number) =>
  d === 0 ? MOBILE_SLOT.center : d === 1 ? MOBILE_SLOT.right : d === N - 1 ? MOBILE_SLOT.left : MOBILE_SLOT.hidden;

function MobileStack({ active, go }: { active: number; go: (i: number) => void }) {
  const tabs = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  // Keep the active tab in the middle of the row. Scrolls only the row, never the page.
  useEffect(() => {
    const row = tabs.current;
    const tab = row?.children[active] as HTMLElement | undefined;
    if (!row || !tab) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }, [active]);

  return (
    <div className="flex flex-col items-center">
      <div
        className="relative h-[308px] w-full touch-pan-y sm:h-[360px]"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
        }}
      >
        {INDUSTRIES.map((ind, i) => {
          const s = mobileSlotFor((i - active + N) % N);
          const big = s === MOBILE_SLOT.center;
          return (
            <div
              key={ind.key}
              onClick={big || s === MOBILE_SLOT.hidden ? undefined : () => go(i)}
              aria-hidden={!big}
              className={`absolute left-1/2 top-0 h-full w-[256px] overflow-hidden rounded-[28px] bg-[#F4E7D8] transition-[transform,opacity,box-shadow] sm:w-[300px] ${T} ${
                big ? "shadow-[0_20px_40px_rgba(102,51,0,0.26)]" : "shadow-[0_12px_28px_rgba(102,51,0,0.16)]"
              } ${s === MOBILE_SLOT.hidden ? "pointer-events-none" : ""}`}
              style={{
                opacity: s.op,
                zIndex: s.z,
                transform: `translateX(calc(-50% + ${s.x})) translateY(${s.y}px) rotate(${s.rot}deg) scale(${s.scale})`,
              }}
            >
              <CardFace i={i} active={big} />
              <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[28px] shadow-[inset_0_0_0_4px_rgba(255,255,255,0.7)]" />
            </div>
          );
        })}
      </div>

      <p
        key={active}
        aria-live="polite"
        className="mt-[24px] min-h-[66px] max-w-[340px] min-[380px]:min-h-[44px] animate-[ai-fade_550ms_ease-out] text-center text-[16px] leading-[22px] text-[#3F3F46] [text-wrap:balance] sm:min-h-[52px] sm:max-w-[480px] sm:text-[18px] sm:leading-[26px]"
      >
        {INDUSTRIES[active].desc}
      </p>

      <div className="mt-[20px] max-w-full overflow-hidden rounded-full bg-white/[0.56] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.72),0_12px_32px_rgba(102,51,0,0.12)] backdrop-blur-[10px]">
        <div
          ref={tabs}
          role="tablist"
          aria-label="Industries"
          className="relative flex gap-[4px] overflow-x-auto overscroll-x-contain p-[6px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {INDUSTRIES.map((ind, i) => (
            <button
              key={ind.key}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => go(i)}
              className={`h-[44px] shrink-0 whitespace-nowrap rounded-full px-[18px] text-[14px] sm:px-[14px] font-medium leading-[20px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F99621] ${T} ${
                i === active ? "bg-[#18181B] text-white" : "text-[#3F3F46]"
              }`}
            >
              {ind.tab}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HireHero() {
  const { active, go, root } = useIndustryCycle();

  return (
    <section ref={root} aria-label="Find talent by industry" className="relative overflow-hidden bg-[#FCE6CF]">
      {/* Phones and tablets: sized to fit one phone screen under the sticky header. */}
      <div className="relative px-[24px] pb-[40px] pt-[32px] sm:pb-[56px] sm:pt-[48px] lg:hidden">
        <Image src="/redesign/hire/hero-bg.webp" alt="" fill priority sizes="(max-width: 1023px) 100vw, 1px" className="object-cover" />
        <span
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,246,236,0.55)_0%,rgba(255,246,236,0.1)_60%,rgba(255,246,236,0)_100%)]"
        />
        <div className="relative flex flex-col gap-[24px] sm:gap-[32px]">
          <h1 className="text-center text-[clamp(31px,9.7vw,38px)] font-medium leading-[1.16] tracking-[-0.025em] sm:text-[48px] text-[#18181B]">
            Find the right talent
            <br />
            for your industry.
          </h1>
          <MobileStack active={active} go={go} />
        </div>
      </div>

      {/* Desktop (200:15758): the header sits over the photo. */}
      <div className="desk-zoom relative hidden h-[898px] overflow-hidden lg:block">
        {/* Full-bleed above 1440; at 1440 this is the 1440×960 Figma box at y −38. */}
        <Image
          src="/redesign/hire/hero-bg.webp"
          alt=""
          width={1440}
          height={960}
          priority
          sizes="(min-width: 1024px) 100vw, 1px"
          className="absolute inset-x-0 top-[-38px] h-[960px] w-full max-w-none object-cover"
        />
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-[922px] bg-[linear-gradient(180deg,rgba(255,246,236,0.55)_0%,rgba(255,246,236,0.1)_60%,rgba(255,246,236,0)_100%)]"
        />
        <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
          <h1 className="absolute left-[440px] top-[144px] w-[560px] text-center text-[64px] font-medium leading-[70px] tracking-[-1.6px] text-[#18181B]">
            Find the right talent
            <br />
            for your industry.
          </h1>
          <DesktopStack active={active} go={go} />
        </div>
      </div>
    </section>
  );
}
