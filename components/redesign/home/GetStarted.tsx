"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import Button from "@/components/redesign/Button";
import { ROUTES } from "@/lib/redesign/routes";

// Figma: Home · Desktop › Get started (173:2048). 1440×1270 at desktop.
// Brief builder (172:13433…): a looping drag-to-reorder demo. Each frame holds
// 1.6s, then smart-animates 450ms. A move lifts one row (cursor on its handle,
// drop zone at the target slot), the next frame drops it. Four moves bring the
// rows back to the starting order.

const HOLD_MS = 1600;
const ANIM_MS = 450;
const ROW_STEP = 84; // 72px row + 12px gap

type RowKey = "industry" | "people" | "soon" | "email";

const ROWS: Record<RowKey, { icon: string; q: string; answer: string | null }> = {
  industry: { icon: "building", q: "Which industry are you hiring for?", answer: "Healthcare" },
  people: { icon: "users", q: "How many people?", answer: "2–5" },
  soon: { icon: "calendar", q: "How soon?", answer: "This month" },
  email: { icon: "letter", q: "Your work email", answer: null },
};

const START: RowKey[] = ["industry", "people", "soon", "email"];
// [row moved, order after the move], as played in the prototype.
const MOVES: [RowKey, RowKey[]][] = [
  ["industry", ["people", "industry", "soon", "email"]],
  ["email", ["people", "industry", "email", "soon"]],
  ["people", ["industry", "people", "email", "soon"]],
  ["soon", ["industry", "people", "soon", "email"]],
];

function useInView<T extends Element>(threshold = 0.3) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

const tile =
  "flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[8px] bg-white shadow-[inset_0_0_0_1px_#F4F4F5,0_1px_2px_rgba(0,0,0,0.05)]";

function Handle() {
  return (
    <span className="grid grid-cols-2 gap-x-[2px] gap-y-[2px]" aria-hidden>
      {Array.from({ length: 6 }, (_, i) => (
        <span key={i} className="h-[4px] w-[4px] rounded-[1px] bg-[#D4D4D8]" />
      ))}
    </span>
  );
}

function BriefBuilder() {
  const reduce = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>();
  // step: 0 = rest at START; then for each move m: 2m+1 lifted, 2m+2 dropped.
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % (MOVES.length * 2)), HOLD_MS + ANIM_MS);
    return () => clearTimeout(t);
  }, [step, inView, reduce]);

  const lifted = step % 2 === 1;
  const move = lifted ? (step - 1) / 2 : step / 2 - 1;
  const order = move < 0 ? START : MOVES[move][1];
  const liftedKey = lifted ? MOVES[move][0] : null;
  const targetSlot = liftedKey ? order.indexOf(liftedKey) : 0;

  return (
    <div ref={ref} className="relative mt-[24px] h-[324px] w-[576px]" aria-hidden>
      <span
        className={`absolute left-0 h-[72px] w-full rounded-[12px] border-[1.5px] border-dashed border-[#F99621] bg-[#FFF6EB] transition-opacity duration-[450ms] ${
          lifted ? "opacity-100" : "opacity-0"
        }`}
        style={{ top: targetSlot * ROW_STEP }}
      />
      {START.map((key) => {
        const row = ROWS[key];
        const isLifted = key === liftedKey;
        return (
          <div
            key={key}
            className={`absolute left-0 flex h-[72px] w-full items-center gap-[14px] rounded-[12px] pl-[18px] pr-[18px] transition-[top,transform,background-color,box-shadow] duration-[450ms] ease-figma-out ${
              isLifted
                ? "z-10 translate-x-[16px] bg-white shadow-[inset_0_0_0_1px_#F4F4F5,0_16px_32px_rgba(51,26,0,0.12)]"
                : "bg-[#FAFAFA] shadow-[inset_0_0_0_1px_#F4F4F5]"
            }`}
            style={{ top: order.indexOf(key) * ROW_STEP }}
          >
            <span className="relative mr-[2px] flex w-[10px] shrink-0 justify-center">
              <span className={`transition-opacity duration-[450ms] ${isLifted ? "opacity-0" : "opacity-100"}`}>
                <Handle />
              </span>
              <img
                src="/redesign/get-started/cursor.svg"
                alt=""
                width={13}
                height={19}
                className={`absolute left-[-2px] top-[-4px] transition-opacity duration-[450ms] ${isLifted ? "opacity-100" : "opacity-0"}`}
              />
            </span>
            <span className={tile}>
              <img src={`/redesign/get-started/${row.icon}.svg`} alt="" width={18} height={18} />
            </span>
            <span className="flex-1 text-[16px] leading-[24px] text-[#18181B]">{row.q}</span>
            {row.answer ? (
              <span className="flex h-[30px] items-center rounded-full bg-[#FFF6EB] px-[16px] text-[14px] font-medium leading-[20px] text-[#A65A08] shadow-[inset_0_0_0_1px_#E07E0B]">
                {row.answer}
              </span>
            ) : (
              <span className="flex h-[34px] w-[163px] items-center rounded-[8px] bg-white px-[12px] text-[14px] leading-[20px] text-[#71717A] shadow-[inset_0_0_0_1px_#71717A]">
                name@company.com
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function GetStarted() {
  return (
    <section className="bg-[#FAFAFA] py-[112px]">
      <div className="flex flex-col items-center text-center">
        <h2 className="w-[720px] text-[40px] font-semibold leading-[48px] tracking-[-0.4px] text-[#18181B]">
          Tell us who you need.
          <br />
          We&apos;ll send a shortlist in 48 hours.
        </h2>
        <p className="mt-[16px] text-[18px] leading-[28px] text-[#52525B]">
          Four quick questions. No commitment and no hidden fees.
        </p>
        <a
          href="tel:+16145021440"
          className="mt-[24px] flex items-center gap-[8px] text-[14px] font-medium leading-[20px] text-[#52525B] hover:text-[#18181B]"
        >
          <img src="/redesign/get-started/phone.svg" alt="" width={20} height={20} />
          Prefer to talk? +1 (614) 502-1440
        </a>

        <div className="mt-[56px] flex w-[640px] flex-col gap-[24px] text-left">
          <div className="rounded-[16px] bg-white p-[33px] shadow-[inset_0_0_0_1px_#F4F4F5,0_2px_8px_rgba(0,0,0,0.04)]">
            <h3 className="text-[24px] font-semibold leading-[32px] text-[#18181B]">Your hiring brief</h3>
            <p className="mt-[8px] text-[16px] leading-[24px] text-[#52525B]">
              Four quick questions. No commitment and no hidden fees.
            </p>
            <div className="mt-[24px] flex h-[72px] items-center gap-[14px] rounded-[12px] bg-[#FAFAFA] px-[24px] shadow-[inset_0_0_0_1px_#F4F4F5]">
              <span className={tile}>
                <img src="/redesign/get-started/like.svg" alt="" width={18} height={18} />
              </span>
              <span className="text-[16px] leading-[24px] text-[#18181B]">Ready to see your shortlist in 48 hours?</span>
            </div>
          </div>

          <div className="relative h-[556px] rounded-[16px] bg-white p-[32px] shadow-[inset_0_0_0_1px_#F4F4F5,0_2px_8px_rgba(0,0,0,0.04)]">
            <h3 className="text-[20px] font-semibold leading-[28px] text-[#18181B]">Role details</h3>
            <p className="mt-[8px] text-[16px] leading-[24px] text-[#71717A]">Takes under a minute</p>
            <span
              aria-hidden
              className="absolute right-[32px] top-[30px] flex h-[36px] w-[36px] items-center justify-center rounded-[8px] bg-white shadow-[inset_0_0_0_1px_#E4E4E7]"
            >
              <img src="/redesign/get-started/menu-dots.svg" alt="" width={18} height={18} />
            </span>
            <BriefBuilder />
            <Button href={ROUTES.getTalentz} className="mt-[28px] w-full">
              Get my shortlist
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
