"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ROUTES } from "@/lib/redesign/routes";
import { Bolt } from "@/components/redesign/industry/solar";

// Figma: Our Solutions · Desktop › hero (0–764, header included) and Mobile › Hero (1032:27535).
// The step slider (304:57) auto-advances every 3s with a 600ms ease-in-out-cubic smart animate:
// the active card gets the orange border, the others drop to 50%, and the card row slides left once
// step 3 is reached (0, 0, −130, −250). Clicking a card jumps to it.

export const STEPS = [
  { n: "01", title: "Request", body: "Tell us the role and timeline you need filled.", img: "/redesign/solutions/request.webp", alt: "Client writing a request on her laptop" },
  { n: "02", title: "Match", body: "We match you to the right professional.", img: "/redesign/solutions/match.webp", alt: "Recruiter studying profiles on a laptop" },
  { n: "03", title: "Deploy", body: "Your hire is onboarded within 7 days.", img: "/redesign/solutions/deploy.webp", alt: "New hire working at his laptop" },
  { n: "04", title: "Support", body: "24/7 support, from day one onward.", img: "/redesign/solutions/support.webp", alt: "Support specialist on a late-night call" },
] as const;
const ROW_X = [0, 0, -130, -250];
const STEP_MS = 3000;
const EASE = "duration-[600ms] ease-in-out-cubic motion-reduce:transition-none";

function StepCard({ s, active, onClick }: { s: (typeof STEPS)[number]; active: boolean; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={`Step ${s.n}: ${s.title}`}
      className={`relative h-[440px] w-[244px] shrink-0 overflow-hidden rounded-[14px] text-left outline-none transition-[opacity,box-shadow] focus-visible:ring-2 focus-visible:ring-white ${EASE} ${
        active ? "opacity-100 shadow-[0_16px_36px_rgba(250,150,33,0.25)]" : "opacity-50 hover:opacity-75"
      }`}
    >
      <Image src={s.img} alt={s.alt} fill sizes="244px" className="object-cover" />
      <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,23,28,0)_40%,rgba(23,23,28,0.9))]" />
      {active && <span aria-hidden className="absolute inset-0 rounded-[14px] shadow-[inset_0_0_0_2px_#F99621]" />}
      <span className="absolute left-[16px] top-[16px] font-mono text-[12px] leading-[16px] text-[#F99621]">{s.n}</span>
      <span className="absolute bottom-[16px] left-[16px] flex w-[212px] flex-col gap-[4px] rounded-[10px] bg-[rgba(23,24,28,0.72)] px-[14px] py-[12px] backdrop-blur-[12px]">
        <span className="text-[16px] font-medium leading-[24px] text-[#F99621]">{s.title}</span>
        <span className="text-[12px] leading-[16px] text-white/60">{s.body}</span>
      </span>
    </button>
  );
}

function useAutoStep(count: number) {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % count), STEP_MS);
    return () => clearTimeout(t);
  }, [step, paused, count]);
  return { step, setStep, setPaused };
}

const ctaText = "text-[14px] font-medium uppercase leading-[20px] tracking-[0.56px] text-[#09090B]";

function DesktopSlider() {
  const { step, setStep, setPaused } = useAutoStep(STEPS.length);
  return (
    <div className="absolute left-[640px] top-[190px] h-[520px] w-[800px] overflow-hidden" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className={`absolute left-0 top-0 flex gap-[18px] transition-transform ${EASE}`} style={{ transform: `translateX(${ROW_X[step]}px)` }}>
        {STEPS.map((s, i) => (
          <StepCard key={s.n} s={s} active={i === step} onClick={() => setStep(i)} />
        ))}
      </div>
      <span aria-hidden className="absolute left-0 top-[484px] h-px w-[560px] bg-white/[0.18]" />
      <span aria-hidden className={`absolute left-0 top-[483.5px] h-[2px] bg-[#F99621] transition-[width] ${EASE}`} style={{ width: 140 * (step + 1) }} />
      <span aria-hidden className={`absolute top-[477px] h-[14px] w-[14px] rounded-full bg-[#F99621] transition-[left] ${EASE}`} style={{ left: 133 + 140 * step }} />
      <a href="#model" className="absolute left-[580px] top-[474px] text-[14px] font-medium leading-[20px] text-[#F99621] hover:underline">
        See the full model
      </a>
      <span aria-hidden className="absolute left-[716px] top-[484px] h-px w-[84px] bg-[#F99621]" />
    </div>
  );
}

// Mobile: a swipeable row of the same cards. It still steps every 3s until touched; the active card
// follows the scroll position.
function MobileSlider() {
  const { step, setStep, setPaused } = useAutoStep(STEPS.length);
  const row = useRef<HTMLDivElement>(null);
  const fromScroll = useRef(false);

  useEffect(() => {
    const el = row.current;
    if (!el || fromScroll.current) {
      fromScroll.current = false;
      return;
    }
    el.scrollTo({ left: step * 256, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [step]);

  const onScroll = useCallback(() => {
    const el = row.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / 256);
    if (i !== step) {
      fromScroll.current = true;
      setStep(Math.min(STEPS.length - 1, i));
    }
  }, [step, setStep]);

  return (
    <div className="flex flex-col gap-[12px]">
      <div
        ref={row}
        onScroll={onScroll}
        onTouchStart={() => setPaused(true)}
        className="-mr-[24px] flex snap-x snap-mandatory gap-[12px] overflow-x-auto pr-[24px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {STEPS.map((s, i) => (
          <div key={s.n} className="flex snap-start">
            <StepCard s={s} active={i === step} onClick={() => setStep(i)} />
          </div>
        ))}
      </div>
      <a href="#model" className="text-[14px] font-medium leading-[18px] text-[#F99621]">
        See the full model
      </a>
    </div>
  );
}

export default function SolutionsHero() {
  return (
    <section className="relative overflow-hidden bg-[#17181C]">
      <div className="flex flex-col gap-[16px] px-[24px] py-[48px] lg:hidden">
        <h1 className="text-[38px] font-semibold leading-[48px] tracking-[-0.95px] text-white">
          One model.
          <br />
          <span className="text-[#F99621]">Total clarity.</span>
        </h1>
        <p className="text-[18px] leading-[23px] text-white/60">
          Exactly how we work, what you get,
          <br />
          and what it costs.
        </p>
        <MobileSlider />
        <Link href={ROUTES.getTalentz} className="flex h-[68px] w-[278px] items-center justify-center gap-[12px] rounded-full bg-[#F99621] shadow-[0_12px_32px_rgba(250,150,33,0.35)] transition-colors hover:bg-brand-600">
          <Bolt width={20} height={20} className="text-[#09090B]" />
          <span className={ctaText}>Get Talentz</span>
        </Link>
      </div>

      <div className="desk-zoom relative hidden h-[764px] lg:block">
        <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
          <span aria-hidden className="absolute left-[-200px] top-[300px] h-[500px] w-[700px] rounded-full bg-[#F99621] opacity-[0.12] blur-[180px]" />
          <h1 className="absolute left-[116px] top-[270px] text-[64px] font-semibold leading-[72px] tracking-[-1.6px] text-white">
            One model.
            <br />
            <span className="text-[#F99621]">Total clarity.</span>
          </h1>
          <span aria-hidden className="absolute left-[116px] top-[454px] h-[2px] w-[56px] bg-[#F99621]" />
          <p className="absolute left-[188px] top-[440px] w-[294px] text-[18px] leading-[28px] text-white/60">
            Exactly how we work, what you get,
            <br />
            and what it costs.
          </p>
          {/* Figma bleeds this pill off the left edge (x 0, 116px left padding), which floats on
              wide screens; it sits on the 116px content edge instead. */}
          <Link
            href={ROUTES.getTalentz}
            className="absolute left-[116px] top-[564px] flex h-[68px] items-center gap-[12px] rounded-full bg-[#F99621] px-[36px] shadow-[0_12px_32px_rgba(250,150,33,0.35)] transition-colors hover:bg-brand-600"
          >
            <Bolt width={20} height={20} className="text-[#09090B]" />
            <span className={ctaText}>Get Talentz</span>
          </Link>
          <DesktopSlider />
        </div>
      </div>
    </section>
  );
}
