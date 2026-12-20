"use client";

import { useInView, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SLIDES } from "./data";
import { Chevron } from "./StoryFeed";

// Figma: "Story showcase" (431:726…966): 5s auto-advance, 600ms in-out. The next slide grows from a
// 240px strip to 1060px while the current one shrinks away to the left. Mobile is a swipeable row.

const N = SLIDES.length;
const ADVANCE_MS = 5000;
const T = "duration-[600ms] ease-figma-in-out motion-reduce:transition-none";

export function ShowcaseDesktop() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (!inView || held || reduce) return;
    const t = setTimeout(() => setAt((a) => (a + 1) % N), ADVANCE_MS);
    return () => clearTimeout(t);
  }, [at, inView, held, reduce]);

  const arrow =
    "absolute top-[230px] z-10 flex h-[40px] w-[40px] items-center justify-center rounded-full bg-white/90 text-[#17120E] transition-colors hover:bg-white";
  return (
    <div
      ref={ref}
      role="group"
      aria-roledescription="carousel"
      aria-label="Industries"
      className="relative h-[560px] w-[1324px]"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="absolute inset-x-0 top-0 h-[500px] [clip-path:inset(0_-2000px_0_0)]">
        {SLIDES.map((s, i) => {
          const d = i - at;
          const on = d === 0;
          return (
            <div
              key={s.industry}
              aria-hidden={!on}
              className={`absolute top-0 h-[500px] overflow-hidden rounded-[24px] transition-[left,width,opacity] ${T}`}
              style={{
                left: d < 0 ? -264 : on ? 0 : 1084 + (d - 1) * 264,
                width: on ? 1060 : 240,
                opacity: d < 0 ? 0 : on ? 1 : 0.6,
              }}
            >
              <Image
                src={`/redesign/stories/${s.img}.webp`}
                alt=""
                fill
                sizes="1060px"
                className="object-cover"
              />
              <span className="absolute inset-y-0 left-0 w-[1060px] bg-[linear-gradient(90deg,rgba(23,18,13,0.85),rgba(23,18,13,0)_55%)]" />
              <div
                className={`absolute inset-y-0 left-0 w-[1060px] text-white transition-opacity ${T} ${on ? "" : "opacity-0"}`}
              >
                <span className="absolute left-[48px] top-[48px] rounded-full bg-[#F99621] px-[12px] py-[5px] text-[14px] font-medium leading-[20px] text-[#09090B]">
                  {s.industry}
                </span>
                <h3 className="absolute left-[48px] top-[302px] whitespace-nowrap text-[48px] font-bold leading-[56px] tracking-[-0.48px]">
                  {s.title[0]}
                  <br />
                  {s.title[1]}
                </h3>
                <p className="absolute left-[48px] top-[426px] whitespace-nowrap text-[18px] leading-[28px] text-white/75">
                  {s.summary}
                </p>
              </div>
              {on ? (
                <Link
                  href={s.href}
                  aria-label={`${s.industry}: ${s.title.join(" ")}`}
                  className="absolute inset-0 rounded-[24px] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#F99621]"
                />
              ) : (
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => setAt(i)}
                  className="absolute inset-0"
                />
              )}
            </div>
          );
        })}
      </div>
      <button
        type="button"
        aria-label="Previous industry"
        onClick={() => setAt((at - 1 + N) % N)}
        className={`${arrow} left-[4px]`}
      >
        <Chevron dir="prev" />
      </button>
      <button
        type="button"
        aria-label="Next industry"
        onClick={() => setAt((at + 1) % N)}
        className={`${arrow} left-[1016px]`}
      >
        <Chevron dir="next" />
      </button>
      <div className="absolute left-[552px] top-[528px] flex gap-[8px]">
        {SLIDES.map((s, i) => (
          <button
            key={s.industry}
            type="button"
            aria-label={s.industry}
            aria-current={i === at}
            onClick={() => setAt(i)}
            className={`relative h-[8px] rounded-[4px] transition-[width,background-color] after:absolute after:-inset-x-[4px] after:-inset-y-[10px] ${T} ${i === at ? "w-[24px] bg-[#F99621]" : "w-[8px] bg-white/30 hover:bg-white/60"}`}
          />
        ))}
      </div>
    </div>
  );
}

export function ShowcaseMobile() {
  return (
    <div className="-mx-[24px] flex snap-x snap-mandatory gap-[12px] overflow-x-auto scroll-px-[24px] px-[24px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {SLIDES.map((s) => (
        <Link
          key={s.industry}
          href={s.href}
          className="relative h-[380px] w-[300px] max-w-[calc(100vw-60px)] shrink-0 snap-start overflow-hidden rounded-[24px]"
        >
          <Image
            src={`/redesign/stories/${s.img}.webp`}
            alt=""
            fill
            sizes="380px"
            className="object-cover"
          />
          <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,10,8,0)_30%,rgba(13,10,8,0.9))]" />
          <span className="absolute left-[20px] top-[20px] rounded-full bg-[#F99621] px-[12px] py-[5px] text-[14px] font-medium leading-[20px] text-[#09090B]">
            {s.industry}
          </span>
          <span className="absolute inset-x-[20px] bottom-[20px] flex flex-col gap-[8px] text-white">
            <span className="text-[26px] font-bold leading-[32px] tracking-[-0.26px]">
              {s.title[0]} <br />
              {s.title[1]}
            </span>
            <span className="text-[14px] leading-[20px] text-white/75">{s.summary}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
