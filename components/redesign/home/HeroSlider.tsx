"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { HERO_SLIDES, type HeroFeature } from "./heroSlides";

/*
 * Figma: Hero · Talent slider (Home 111:1906) driven by "Hero talent slider · animated" (120:22887).
 * Per slide: wait 300ms, then each of the 3 hotspots runs
 *   open  450ms EASE_OUT_BACK  (card fades in, rises 18px, + turns into ×)
 *   float 2000ms EASE_IN_AND_OUT (card drifts another 8px up)
 *   close 500ms EASE_IN        (back to rest)
 * then wait 300ms and dissolve to the next slide over 600ms EASE_IN_AND_OUT.
 */
const EASE_OUT_BACK = [0.34, 1.56, 0.64, 1] as const;
const EASE_IN_OUT = [0.42, 0, 0.58, 1] as const;
const EASE_IN = [0.42, 0, 1, 1] as const;

const LEAD_IN = 300;
const OPEN = 450;
const FLOAT = 2000;
const CLOSE = 500;
const FEATURE_MS = OPEN + FLOAT + CLOSE;
const SLIDE_MS = LEAD_IN + FEATURE_MS * 3 + 300; // 9450ms of progress per slide
const DISSOLVE = 600;

type CardPhase = "rest" | "open" | "float";

const cardVariants: Variants = {
  rest: { opacity: 0, y: 0, transition: { duration: CLOSE / 1000, ease: EASE_IN } },
  open: { opacity: 1, y: -18, transition: { duration: OPEN / 1000, ease: EASE_OUT_BACK } },
  float: { opacity: 1, y: -26, transition: { duration: FLOAT / 1000, ease: EASE_IN_OUT } },
};
const plusVariants: Variants = {
  rest: { rotate: 0, transition: { duration: CLOSE / 1000, ease: EASE_IN } },
  open: { rotate: 45, transition: { duration: OPEN / 1000, ease: EASE_OUT_BACK } },
  float: { rotate: 45 },
};
const pulseVariants: Variants = {
  rest: { opacity: 0.25, transition: { duration: CLOSE / 1000, ease: EASE_IN } },
  open: { opacity: 0, transition: { duration: OPEN / 1000, ease: EASE_OUT_BACK } },
  float: { opacity: 0 },
};

const pct = (x: number) => `${(x / 1440) * 100}%`;

export default function HeroSlider() {
  const reduced = useReducedMotion();
  const [slide, setSlide] = useState(0);
  const [feature, setFeature] = useState(-1);
  const [phase, setPhase] = useState<CardPhase>("rest");
  // Bumping run restarts the timeline; startFeature lets a hotspot click resume mid-slide.
  const [run, setRun] = useState({ id: 0, startFeature: 0 });
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const goTo = useCallback((next: number) => {
    setSlide((next + HERO_SLIDES.length) % HERO_SLIDES.length);
    setFeature(-1);
    setPhase("rest");
    setRun((r) => ({ id: r.id + 1, startFeature: 0 }));
  }, []);

  const openFeature = useCallback((i: number) => {
    setRun((r) => ({ id: r.id + 1, startFeature: i }));
  }, []);

  useEffect(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    const at = (ms: number, fn: () => void) => timers.current.push(setTimeout(fn, ms));

    if (reduced) {
      setFeature(run.startFeature);
      setPhase("open");
      return;
    }

    let t = run.startFeature === 0 ? LEAD_IN : 0;
    for (let i = run.startFeature; i < 3; i++) {
      at(t, () => {
        setFeature(i);
        setPhase("open");
      });
      at(t + OPEN, () => setPhase("float"));
      at(t + OPEN + FLOAT, () => setPhase("rest"));
      t += FEATURE_MS;
    }
    at(t + 300, () => goTo(slide + 1));

    return () => timers.current.forEach(clearTimeout);
  }, [run, slide, reduced, goTo]);

  const current = HERO_SLIDES[slide];
  // Elapsed time already "spent" on this slide when the run starts (hotspot clicks resume mid-way).
  const progressOffset = run.startFeature > 0 ? LEAD_IN + run.startFeature * FEATURE_MS : 0;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Talent by industry"
      className="relative"
    >
      <MobileHero
        slide={slide}
        feature={feature}
        phase={phase}
        runId={run.id}
        progressOffset={progressOffset}
        goTo={goTo}
      />
      <div className="desk-zoom relative hidden h-[800px] overflow-hidden bg-[linear-gradient(180deg,#FFFBF6_0%,#FFF1E2_100%)] lg:block">
      <div className="relative mx-auto h-full max-w-[1440px]">
        {/* Grid lines every 240px from x=120 */}
        {[120, 360, 600, 840, 1080, 1320].map((x) => (
          <span key={x} aria-hidden className="absolute top-0 h-full w-px bg-[#E4E4E7]/50" style={{ left: pct(x) }} />
        ))}

        <AnimatePresence initial={false}>
          <motion.div
            key={current.key}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DISSOLVE / 1000, ease: EASE_IN_OUT }}
          >
            {/* A cut-out that stays in Figma's 860×800 box on wide screens, so the hotspots keep pointing at it.
                The developer's laptop is cropped by the photo's right edge, so it fades out once that edge shows. */}
            <div
              className={`absolute right-0 top-0 h-full w-[860px] ${
                current.key === "technology"
                  ? "min-[1441px]:[mask-image:linear-gradient(90deg,#000_calc(100%-90px),transparent)]"
                  : ""
              }`}
            >
              <Image src={current.photo} alt="" fill priority={slide === 0} sizes="(min-width: 1024px) 860px, 1px" className="object-cover" />
            </div>

            {/* Gradient wash, out to the window edges on wide screens */}
            <div
              aria-hidden
              className="absolute inset-y-0"
              style={{
                left: "min(0px, calc((1440px - 100vw) / 2))",
                right: "min(0px, calc((1440px - 100vw) / 2))",
                background: `radial-gradient(806px 806px at -6% 79%, rgba(249,150,33,0.10) 0%, rgba(249,150,33,0) 100%), linear-gradient(114deg, rgba(255,255,255,0) 0%, rgba(${current.tint},0) 55%, rgba(${current.tint},0.32) 100%)`,
              }}
            />

            <div className="absolute left-10 top-[96px] flex items-center gap-[8px] xl:left-[120px]">
              <Image src="/redesign/icons/star.svg" alt="" width={14} height={14} className="h-[14px] w-[14px]" unoptimized />
              <p className="font-geist text-[14px] font-medium leading-[20px] text-[#18181B]">
                {String(slide + 1).padStart(2, "0")} / 06 · {current.industry} · ISO 27001 &amp; SOC 2 certified
              </p>
            </div>

            <h1 className="absolute left-8 top-[132px] whitespace-nowrap font-geist text-[96px] font-semibold leading-[0.9355] tracking-[-0.04em] text-[#18181B] xl:left-[112px] xl:text-[124px]">
              {current.headline[0]}
              <br />
              <span className="text-[#A65A08]">{current.headline[1]}</span>
            </h1>

            <div className="absolute left-10 top-[500px] w-[420px] xl:left-[120px]">
              <p className="font-geist text-[16px] leading-[24px] text-[#18181B]">{current.paragraph}</p>
              <Link
                href={current.href}
                className="group mt-[28px] inline-flex h-[60px] items-center gap-[14px] rounded-full bg-white py-[8px] pl-[24px] pr-[8px] shadow-overlay"
              >
                <span className="font-geist text-[16px] font-medium leading-[24px] text-[#18181B]">{current.cta}</span>
                <span className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-brand-500 transition-transform duration-300 group-hover:translate-x-[2px]">
                  <Image src="/redesign/icons/arrow-right.svg" alt="" width={20} height={20} unoptimized />
                </span>
              </Link>
            </div>

            {current.features.map((f, i) => (
              <Hotspot
                key={f.title}
                feature={f}
                phase={feature === i ? phase : "rest"}
                onSelect={() => openFeature(i)}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom band: tabs + arrows */}
        <div aria-hidden className="absolute inset-x-0 top-[696px] h-[104px] border-t border-[#E4E4E7] bg-white/[0.82] opacity-[0.92]" style={{ marginLeft: "calc(min(0px, (1440px - 100vw) / 2))", marginRight: "calc(min(0px, (1440px - 100vw) / 2))" }} />

        <div role="tablist" aria-label="Industries" className="absolute left-10 top-[728px] flex gap-[12px] xl:left-[120px]">
          {HERO_SLIDES.map((s, i) => {
            const active = i === slide;
            return (
              <button
                key={s.key}
                role="tab"
                aria-selected={active}
                onClick={() => goTo(i)}
                className="flex w-[120px] flex-col gap-[10px] text-left xl:w-[170px]"
              >
                <span className="relative h-[3px] w-full overflow-hidden rounded-[2px] bg-[#E4E4E7]">
                  <span
                    key={active ? `${slide}-${run.id}` : i < slide ? "done" : "todo"}
                    className={`absolute inset-y-0 left-0 rounded-[2px] bg-brand-500 ${active ? "hero-progress-active" : ""}`}
                    style={
                      active
                        ? {
                            animation: `hero-progress ${SLIDE_MS}ms linear forwards`,
                            animationDelay: `-${progressOffset}ms`,
                          }
                        : { width: i < slide ? "100%" : "0%" }
                    }
                  />
                </span>
                <span
                  className={`whitespace-pre font-geist font-medium transition-[color,font-size,line-height] duration-[600ms] ${
                    active ? "text-[14px] leading-[20px] text-[#18181B]" : "text-[12px] leading-[16px] text-[#71717A]"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                  {"  "}
                  {s.tab}
                </span>
              </button>
            );
          })}
        </div>

        <div className="absolute right-10 top-[724px] flex gap-[8px] xl:right-[120px]">
          <ArrowButton dir="left" onClick={() => goTo(slide - 1)} />
          <ArrowButton dir="right" onClick={() => goTo(slide + 1)} />
        </div>
      </div>
      </div>
    </section>
  );
}

// Figma: Home · Mobile › Hero (1025:22852). One column: copy, CTA, a 342×400 photo with a single
// hotspot that cycles the slide's three features, and scrollable industry tabs. Shares the
// desktop timeline (same slide and feature timing).
function MobileHero({
  slide,
  feature,
  phase,
  runId,
  progressOffset,
  goTo,
}: {
  slide: number;
  feature: number;
  phase: CardPhase;
  runId: number;
  progressOffset: number;
  goTo: (i: number) => void;
}) {
  const current = HERO_SLIDES[slide];
  const f = current.features[Math.max(feature, 0)];
  const tabsRef = useRef<HTMLDivElement>(null);

  // Keep the active tab in view as the slider advances.
  useEffect(() => {
    const tabs = tabsRef.current;
    const tab = tabs?.children[slide] as HTMLElement | undefined;
    if (!tabs || !tab || tabs.offsetParent === null) return;
    tabs.scrollTo({ left: tab.offsetLeft - 24, behavior: "smooth" });
  }, [slide]);

  return (
    <div className="bg-[linear-gradient(180deg,#FFFBF6_0%,#FFF1E2_100%)] pb-[32px] pt-[32px] lg:hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={current.key}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: DISSOLVE / 1000, ease: EASE_IN_OUT }}
          className="flex flex-col gap-[18px] px-[24px]"
        >
          <p className="font-geist text-[12px] leading-[16px] text-[#52525B]">
            {String(slide + 1).padStart(2, "0")} / 06 · {current.industry} · ISO 27001 &amp; SOC 2 certified
          </p>
          <h1 className="font-geist text-[40px] font-bold leading-[48px] tracking-[-0.8px] text-[#18181B]">
            {current.headline[0]}
            <br />
            <span className="text-[#A65A08]">{current.headline[1]}</span>
          </h1>
          <p className="font-geist text-[16px] leading-[24px] text-[#52525B]">{current.paragraph}</p>
          <Link
            href={current.href}
            className="inline-flex h-[56px] items-center gap-[12px] self-start rounded-full bg-white py-[6px] pl-[22px] pr-[6px] shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
          >
            <span className="font-geist text-[16px] font-medium leading-[24px] text-[#18181B]">{current.cta}</span>
            <span className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-brand-500">
              <Image src="/redesign/icons/arrow-right.svg" alt="" width={18} height={18} unoptimized />
            </span>
          </Link>

          <div className="relative h-[400px] overflow-hidden rounded-[28px] bg-[#FFF1E2]">
            {/* Figma: 460×428 at x −98 inside the 342-wide frame; it keeps that size, centred, on wider phones and tablets. */}
            <div
              className={`absolute left-[calc(50%-269px)] top-0 h-[428px] w-[460px] ${
                current.key === "technology"
                  ? "min-[440px]:[mask-image:linear-gradient(90deg,#000_calc(100%-50px),transparent)]"
                  : ""
              }`}
            >
              <Image src={current.photo} alt="" fill priority={slide === 0} sizes="(max-width: 1023px) 460px, 1px" className="object-cover" />
            </div>
            {/* 60px lower than Figma, so the card stays off the faces. */}
            <div className="absolute left-[calc(50%-142px)] top-[221px] h-[150px] w-[260px]">
              <motion.div
                key={f.title}
                variants={cardVariants}
                initial={false}
                animate={phase}
                className="pointer-events-none absolute left-[10px] top-[40px] w-[240px]"
                aria-hidden={phase === "rest"}
              >
                <div className="flex items-center gap-[10px] rounded-[16px] border border-white/[0.72] bg-white/[0.56] py-[10px] pl-[10px] pr-[14px] shadow-[0_10px_28px_-4px_rgba(15,10,5,0.14),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-[9px]">
                  <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] border border-white bg-[#FFF6EB]">
                    <Image src={`/redesign/icons/${f.icon}.svg`} alt="" width={20} height={20} unoptimized />
                  </span>
                  <span className="flex min-w-0 flex-col gap-[2px]">
                    <span className="font-geist text-[14px] font-medium leading-[20px] text-[#18181B]">{f.title}</span>
                    <span className="font-geist text-[12px] leading-[16px] text-[#52525B]">{f.detail}</span>
                  </span>
                </div>
              </motion.div>
              <motion.span
                aria-hidden
                variants={pulseVariants}
                initial={false}
                animate={phase}
                className="absolute left-[107px] top-[105px] h-[46px] w-[46px] rounded-full bg-[#F99621]/[0.22]"
              />
              <span
                aria-hidden
                className="absolute left-[116px] top-[114px] flex h-[28px] w-[28px] items-center justify-center rounded-full bg-brand-500 shadow-[0_0_0_3px_#fff,0_1px_2px_3px_rgba(0,0,0,0.16)]"
              >
                <motion.span variants={plusVariants} initial={false} animate={phase} className="relative block h-[12px] w-[12px]">
                  <span className="absolute left-0 top-[5px] h-[2px] w-[12px] rounded-[1px] bg-[#09090B]" />
                  <span className="absolute left-[5px] top-0 h-[12px] w-[2px] rounded-[1px] bg-[#09090B]" />
                </motion.span>
              </span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div
        ref={tabsRef}
        role="tablist"
        aria-label="Industries"
        className="mt-[18px] flex gap-[12px] overflow-x-auto px-[24px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {HERO_SLIDES.map((s, i) => {
          const active = i === slide;
          return (
            <button
              key={s.key}
              role="tab"
              aria-selected={active}
              onClick={() => goTo(i)}
              className={`relative shrink-0 overflow-hidden whitespace-nowrap rounded-full px-[14px] py-[8px] font-geist text-[12px] font-medium leading-[16px] transition-colors duration-[600ms] ${
                active ? "bg-[#18181B] text-white" : "bg-[#FAFAFA] text-[#52525B]"
              }`}
            >
              {active && (
                <span
                  key={`${slide}-${runId}`}
                  aria-hidden
                  className="absolute inset-y-0 left-0 bg-white/10"
                  style={{ animation: `hero-progress ${SLIDE_MS}ms linear forwards`, animationDelay: `-${progressOffset}ms` }}
                />
              )}
              <span className="relative">
                {String(i + 1).padStart(2, "0")} {s.tab}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ArrowButton({ dir, onClick }: { dir: "left" | "right"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "left" ? "Previous industry" : "Next industry"}
      className="flex h-[48px] w-[48px] items-center justify-center rounded-full border border-[#E4E4E7] bg-white transition-colors hover:bg-[#FAFAFA]"
    >
      <Image src={`/redesign/icons/alt-arrow-${dir}.svg`} alt="" width={20} height={20} unoptimized />
    </button>
  );
}

function Hotspot({ feature, phase, onSelect }: { feature: HeroFeature; phase: CardPhase; onSelect: () => void }) {
  return (
    <div className="absolute h-[150px] w-[260px]" style={{ left: pct(feature.x), top: feature.y }}>
      <motion.div
        variants={cardVariants}
        initial={false}
        animate={phase}
        className="pointer-events-none absolute left-[10px] top-[40px] w-[240px]"
        aria-hidden={phase === "rest"}
      >
        <div className="flex items-center gap-[10px] rounded-[16px] border border-white/[0.72] bg-white/[0.56] py-[10px] pl-[10px] pr-[14px] shadow-[0_10px_28px_-4px_rgba(15,10,5,0.14),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-[9px]">
          <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] border border-white bg-[#FFF6EB]">
            <Image src={`/redesign/icons/${feature.icon}.svg`} alt="" width={20} height={20} unoptimized />
          </span>
          <span className="flex w-[164px] flex-col gap-[2px]">
            <span className="font-geist text-[14px] font-medium leading-[20px] text-[#18181B]">{feature.title}</span>
            <span className="font-geist text-[12px] leading-[16px] text-[#52525B]">{feature.detail}</span>
          </span>
        </div>
        <span
          aria-hidden
          className="absolute left-[113px] top-full h-[8px] w-[14px] bg-white/[0.56] backdrop-blur-[9px] [clip-path:polygon(0_0,100%_0,50%_100%)]"
        />
      </motion.div>

      <motion.span
        aria-hidden
        variants={pulseVariants}
        initial={false}
        animate={phase}
        className="absolute left-[107px] top-[105px] h-[46px] w-[46px] rounded-full bg-[#F99621]/[0.22]"
      />
      <button
        type="button"
        onClick={onSelect}
        aria-label={feature.title}
        className="absolute left-[116px] top-[114px] flex h-[28px] w-[28px] items-center justify-center rounded-full bg-brand-500 shadow-[0_0_0_3px_#fff,0_1px_2px_3px_rgba(0,0,0,0.16)]"
      >
        <motion.span variants={plusVariants} initial={false} animate={phase} className="relative block h-[12px] w-[12px]">
          <span className="absolute left-0 top-[5px] h-[2px] w-[12px] rounded-[1px] bg-[#09090B]" />
          <span className="absolute left-[5px] top-0 h-[12px] w-[2px] rounded-[1px] bg-[#09090B]" />
        </motion.span>
      </button>
    </div>
  );
}
