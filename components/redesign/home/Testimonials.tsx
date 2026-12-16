"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight } from "@/components/redesign/icons";
import { ROUTES } from "@/lib/redesign/routes";

// Figma: Home · Desktop › Testimonials (169:15341). 1440×918 at desktop.
// Carousel (169:13631) is a ring of five stories: the active one is a 784×440
// card, with two spines either side. Prototype: advances to the next story
// every 5s; arrows and spines change it; smart animate 600ms.

const ADVANCE_MS = 5000;

// Ring order; the next story is the one to the right.
const STORIES = [
  { key: "restoration", label: "Restoration" },
  { key: "healthcare", label: "Healthcare" },
  { key: "technology", label: "Technology" },
  { key: "finance", label: "Finance" },
  { key: "legal", label: "Legal" },
] as const;

// Slot geometry inside the 1104×440 carousel, left to right; slot 2 is active.
const SLOTS = [
  { left: 0, top: 60, width: 64, height: 320, z: 10 },
  { left: 80, top: 30, width: 64, height: 380, z: 20 },
  { left: 160, top: 0, width: 784, height: 440, z: 30 },
  { left: 960, top: 30, width: 64, height: 380, z: 20 },
  { left: 1040, top: 60, width: 64, height: 320, z: 10 },
];

const N = STORIES.length;
// Tab order in the mobile frame.
const MOBILE_TAB_ORDER = ["restoration", "finance", "technology", "legal", "healthcare"] as const;
const T = "duration-[600ms] ease-figma-in-out motion-reduce:transition-none";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [cycle, setCycle] = useState(0);
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const mobileRoot = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only one layout is displayed; the hidden one never intersects.
    const els = [root.current, mobileRoot.current].filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.target.getClientRects().length) setInView(e.isIntersecting);
    }, { threshold: 0.35 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Mobile: keep the active story tab in view.
  useEffect(() => {
    const tabs = tabsRef.current;
    if (!tabs || tabs.offsetParent === null) return;
    const tab = tabs.querySelector<HTMLElement>(`[data-key="${STORIES[active].key}"]`);
    if (tab) tabs.scrollTo({ left: tab.offsetLeft - 24, behavior: "smooth" });
  }, [active]);

  useEffect(() => {
    if (!inView || reduce) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % N), ADVANCE_MS);
    return () => clearTimeout(t);
  }, [active, inView, reduce, cycle]);

  const go = (i: number) => {
    setActive(((i % N) + N) % N);
    setCycle((c) => c + 1);
  };

  const story = STORIES[active];

  return (
    <section className="bg-[linear-gradient(180deg,#FFE9CF_0%,#FFF8EF_50%,#FDEBDD_100%)]">
      {/* Figma: Home · Mobile › Testimonials (1027:23127). One 342×420 story card with story tabs
          below it; shares the desktop's 5s auto-advance. */}
      <div className="flex flex-col gap-[20px] py-[56px] lg:hidden">
        <h2 className="px-[24px] text-center text-[24px] font-semibold leading-[32px] tracking-[-0.24px] text-[#18181B]">
          Teams that hired with All Talentz
        </h2>
        <p className="px-[24px] text-center text-[16px] leading-[24px] text-[#52525B]">
          Hear how growing businesses across the U.S. built their teams with vetted All Talentz specialists.
        </p>
        <div ref={mobileRoot} role="region" aria-roledescription="carousel" aria-label="Customer stories" className="px-[24px]">
          <div className="relative h-[420px] overflow-hidden rounded-[24px] bg-[#0B0B0F]">
            {STORIES.map((s) => (
              <Image
                key={s.key}
                src={`/redesign/testimonials/${s.key}.webp`}
                alt=""
                fill
                sizes="(max-width: 1023px) 100vw, 1px"
                className={`object-cover transition-opacity ${T} ${s.key === story.key ? "opacity-100" : "opacity-0"}`}
              />
            ))}
            <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_45%,rgba(0,0,0,0.75)_100%)]" />
            <span className="absolute left-1/2 top-[160px] flex h-[56px] w-[56px] -translate-x-1/2 items-center justify-center rounded-full bg-white">
              <svg width="22" height="22" viewBox="0 0 20 20" aria-hidden>
                <path d="M17 10L5.5 16.64V3.36L17 10Z" fill="#0B0B0F" />
              </svg>
            </span>
            <div className="absolute inset-x-[20px] bottom-[20px] flex flex-col gap-[4px]">
              <p className="text-[16px] font-semibold leading-[24px] text-white">[CLIENT NAME]</p>
              <p className="text-[14px] leading-[20px] text-white">[Role], [Company]</p>
              <p className="text-[12px] leading-[16px] text-[#FA9621]">{story.label} · client story</p>
            </div>
          </div>
        </div>
        <div
          ref={tabsRef}
          role="tablist"
          aria-label="Customer stories"
          className="flex gap-[12px] overflow-x-auto px-[24px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {MOBILE_TAB_ORDER.map((key) => {
            const i = STORIES.findIndex((s) => s.key === key);
            const on = i === active;
            return (
              <button
                key={key}
                data-key={key}
                role="tab"
                aria-selected={on}
                onClick={() => go(i)}
                className={`shrink-0 rounded-full px-[14px] py-[8px] text-[12px] font-medium leading-[16px] transition-colors ${T} ${
                  on ? "bg-[#18181B] text-white" : "bg-[#FAFAFA] text-[#52525B]"
                }`}
              >
                {STORIES[i].label}
              </button>
            );
          })}
        </div>
        <Link
          href={ROUTES.successStories}
          className="flex h-[52px] items-center gap-[8px] self-center rounded-full bg-[#18181B] pl-[24px] pr-[18px] text-[16px] font-medium leading-[24px] text-white"
        >
          See all customer stories
          <ArrowRight className="h-[18px] w-[18px]" />
        </Link>
      </div>

      <div className="desk-zoom hidden flex-col items-center py-[104px] text-center lg:flex">
        <h2 className="text-[48px] font-bold leading-[56px] tracking-[-0.48px] text-[#18181B]">
          Teams that hired with All Talentz
        </h2>
        <p className="mt-[16px] w-[560px] text-[18px] leading-[28px] text-[#52525B]">
          Hear how growing businesses across the U.S. built their teams with vetted All Talentz specialists.
        </p>

        <div
          ref={root}
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer stories"
          className="relative mt-[56px] h-[440px] w-[1104px] text-left"
        >
          {STORIES.map((s, i) => {
            const slot = (i - active + 2 + N) % N;
            const g = SLOTS[slot];
            const isActive = slot === 2;
            return (
              <div
                key={s.key}
                aria-hidden={!isActive}
                className={`absolute overflow-hidden bg-[#0B0B0F] transition-[left,top,width,height,border-radius,box-shadow] ${T} ${
                  isActive
                    ? "rounded-[16px] shadow-[0_24px_48px_rgba(77,38,0,0.28)]"
                    : "rounded-[10px] shadow-[0_12px_24px_rgba(77,38,0,0.18)]"
                }`}
                style={{ left: g.left, top: g.top, width: g.width, height: g.height, zIndex: g.z }}
              >
                <img
                  src={`/redesign/testimonials/pattern-${s.key}.svg`}
                  alt=""
                  className={`absolute left-0 top-0 max-w-none transition-opacity ${T} ${isActive ? "opacity-0" : "opacity-100"}`}
                />
                <Image
                  src={`/redesign/testimonials/${s.key}.webp`}
                  alt=""
                  width={784}
                  height={440}
                  sizes="784px"
                  className={`absolute left-1/2 top-0 h-[440px] w-[784px] max-w-none -translate-x-1/2 object-cover transition-opacity ${T} ${isActive ? "opacity-100" : "opacity-0"}`}
                />
                <span
                  className={`absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_45%,rgba(0,0,0,0.7)_100%)] transition-opacity ${T} ${isActive ? "opacity-100" : "opacity-0"}`}
                />
                <span
                  className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap text-[18px] font-bold uppercase leading-[23.4px] tracking-[5.76px] text-white transition-opacity ${T} ${isActive ? "opacity-0" : "opacity-100"}`}
                >
                  {s.label}
                </span>
                <span
                  className={`absolute left-1/2 top-1/2 flex h-[64px] w-[64px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white transition-opacity ${T} ${isActive ? "opacity-100" : "opacity-0"}`}
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
                    <path d="M17 10L5.5 16.64V3.36L17 10Z" fill="#0B0B0F" />
                  </svg>
                </span>
                <div
                  className={`absolute bottom-[28px] left-[28px] flex w-[300px] flex-col gap-[4px] transition-opacity ${T} ${isActive ? "opacity-100" : "opacity-0"}`}
                >
                  <p className="text-[20px] font-semibold leading-[28px] text-white">[CLIENT NAME]</p>
                  <p className="text-[14px] font-medium leading-[20px] text-white/90">[Role], [Company]</p>
                  <p className="text-[12px] leading-[16px] text-[#F99621]">{s.label} · client story</p>
                </div>
                {!isActive && (
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={() => go(i)}
                    className="absolute inset-0 cursor-pointer"
                    aria-label={`Show ${s.label} story`}
                  />
                )}
              </div>
            );
          })}

          <button
            type="button"
            onClick={() => go(active - 1)}
            aria-label="Previous story"
            className="absolute left-[80px] top-[354px] z-[25] flex h-[48px] w-[64px] items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-[#F99621]"
          >
            <img src="/redesign/testimonials/arrow-prev.svg" alt="" width={64} height={48} />
          </button>
          <button
            type="button"
            onClick={() => go(active + 1)}
            aria-label="Next story"
            className="absolute left-[960px] top-[354px] z-[25] flex h-[48px] w-[64px] items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-[#F99621]"
          >
            <img src="/redesign/testimonials/arrow-next.svg" alt="" width={64} height={48} />
          </button>
        </div>

        <Link
          href={ROUTES.successStories}
          className="group mt-[48px] flex h-[38px] items-center gap-[8px] rounded-full bg-white pl-[16px] pr-[14px] text-[14px] font-medium leading-[20px] text-[#A65A08] shadow-[inset_0_0_0_1px_#F4F4F5] transition-colors hover:bg-[#FFF6EB]"
        >
          See all customer stories
          <img
            src="/redesign/icons/arrow-up-right.svg"
            alt=""
            width={10}
            height={10}
            className="transition-transform duration-200 group-hover:-translate-y-[1px] group-hover:translate-x-[1px]"
          />
        </Link>
      </div>
    </section>
  );
}
