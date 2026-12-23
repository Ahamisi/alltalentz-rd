"use client";

import { motion, MotionConfig } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ROUTES } from "@/lib/redesign/routes";

// Figma: Our Solutions › Pricing · comparison (307:25), 1440×1040; Mobile 390×1717.5.
// A glass panel over a dark amber backdrop with a mirrored 3D ribbon (blend: lighten). In Figma the
// toggle has no prototype action; here it is a real switch: picking "Hire in the US" dims the
// All Talentz card.
// Motion on entering view: the US price gets struck through, the cost meter fills, the cursor
// clicks "Get Talentz".

const US_ROWS = ["Salary", "Taxes", "Benefits", "Office", "Recruitment"];
const AT_ROWS = [
  "Pre-vetted talent",
  "Industry-specific training",
  "ISO 27001 & SOC-2 certified",
  "Deployed within 7 days",
  "24/7 operational support",
];
const EASE = [0.65, 0, 0.35, 1] as const;
// Multi-layer fills (Figma stacks a gradient over flat tints), kept inline: Tailwind can't build them.
const US_BG =
  "linear-gradient(135deg,rgba(255,255,255,0.12),rgba(255,255,255,0.03) 50%,rgba(255,255,255,0.07)),linear-gradient(rgba(250,56,71,0.12),rgba(250,56,71,0.12)),rgba(64,18,23,0.55)";
const AT_BG =
  "linear-gradient(135deg,rgba(255,191,102,0.28),rgba(255,255,255,0.06)),linear-gradient(rgba(255,255,255,0.2),rgba(255,255,255,0.2)),rgba(51,36,26,0.4)";
const PANEL_BG =
  "linear-gradient(135deg,rgba(255,255,255,0.14),rgba(255,255,255,0.04) 50%,rgba(255,255,255,0.08)),rgba(255,255,255,0.12)";
const inner = "inset 0 1px 0 rgba(255,255,255,0.35), inset 0 0 24px rgba(255,255,255,0.12)";

const Cross = () => (
  <span className="flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full bg-[#FB3748]/[0.18]">
    <svg width="9" height="9" viewBox="0 0 9 9" fill="none" aria-hidden>
      <path d="M1 1L8 8M8 1L1 8" stroke="#FB3748" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  </span>
);
const Tick = () => (
  <span className="flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full bg-[#F99621]/[0.22]">
    <svg width="10" height="9" viewBox="0 0 10 9" fill="none" aria-hidden>
      <path
        d="M1 4.6L3.7 7.2L9 1.4"
        stroke="#FBA943"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </span>
);
const Chip = ({ className, children }: { className: string; children: React.ReactNode }) => (
  <span
    className={`rounded-full px-[12px] py-[5px] text-[12px] font-medium leading-[16px] ${className}`}
  >
    {children}
  </span>
);

function UsCard() {
  return (
    <div
      className={`relative flex flex-col rounded-[22px] px-[20px] py-[24px] backdrop-blur-[50px] lg:h-[540px] lg:w-[440px] lg:px-[28px] lg:py-[28px]`}
      style={{
        background: US_BG,
        boxShadow: `inset 0 0 0 1.5px rgba(251,55,72,0.7), 0 20px 50px rgba(250,56,71,0.18), ${inner}`,
      }}
    >
      <div className="flex">
        <Chip className="bg-[#FB3748]/[0.18] text-[#FF8A95]">
          ⚠&nbsp; High risk · Not recommended
        </Chip>
      </div>
      <h3 className="mt-[22px] text-[22px] font-semibold leading-[28px] text-white lg:text-[24px] lg:leading-[32px]">
        US Full Time Salary
      </h3>
      <p className="relative mt-[10px] self-start text-[35px] font-bold leading-[44px] tracking-[-0.35px] text-white/[0.55] lg:text-[48px] lg:leading-[56px] lg:tracking-[-0.48px]">
        $85k-$127k
        <motion.span
          aria-hidden
          className="absolute left-[-4px] right-[-4px] top-[calc(50%-1.5px)] h-[3px] origin-left rounded-full bg-[#FB3748]"
          initial={{ scaleX: 0, rotate: 4 }}
          whileInView={{ scaleX: 1, rotate: 4 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
        />
        <span className="sr-only"> (struck through)</span>
      </p>
      <span className="mt-[4px] text-[14px] leading-[20px] text-white/[0.55]">Per year</span>
      <span aria-hidden className="mt-[20px] h-px bg-white/[0.14]" />
      <ul className="mt-[22px] flex flex-col gap-[16px]">
        {US_ROWS.map((r) => (
          <li key={r} className="flex items-center gap-[12px]">
            <Cross />
            <span className="text-[16px] leading-[24px] text-white/75">{r}</span>
            <span className="ml-auto text-[12px] font-medium leading-[16px] text-[#FF8A95]">
              + cost
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-[24px] flex flex-col gap-[10px] rounded-[12px] bg-[#FB3748]/[0.12] px-[14px] pb-[16px] pt-[10px] shadow-[inset_0_0_0_1px_rgba(251,55,72,0.4)] lg:mt-auto">
        <span className="text-[12px] leading-[16px] text-[#FF8A95]">
          Salary + taxes + benefits + office + recruitment
        </span>
        <span className="relative h-[6px] overflow-hidden rounded-[3px] bg-white/[0.12]">
          <motion.span
            className="absolute inset-y-0 left-0 w-[95%] origin-left rounded-[3px] bg-[linear-gradient(90deg,#F99621,#FB3748)]"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.5 }}
          />
        </span>
      </div>
    </div>
  );
}

function AtCard({ dim }: { dim: boolean }) {
  return (
    <div
      className={`relative flex flex-col rounded-[22px] px-[20px] py-[24px] backdrop-blur-[56px] transition-opacity duration-300 lg:h-[540px] lg:w-[440px] lg:px-[28px] lg:py-[28px] ${dim ? "opacity-60" : ""}`}
      style={{ background: AT_BG, boxShadow: `0 24px 60px rgba(250,150,33,0.3), ${inner}` }}
    >
      <span
        aria-hidden
        className="grad-border rounded-[22px]"
        style={
          { "--gb": "linear-gradient(135deg,#FFCC80,rgba(255,255,255,0.3))" } as React.CSSProperties
        }
      />
      <div className="flex justify-between gap-[8px]">
        <Chip className="bg-[#FBA943] text-[#09090B]">Recommended</Chip>
        <Chip className="bg-[#21C45E]/30 text-[#99F2B8]">Save up to 75%</Chip>
      </div>
      <h3 className="mt-[22px] text-[22px] font-semibold leading-[28px] text-white lg:text-[24px] lg:leading-[32px]">
        All Talentz
      </h3>
      <p className="mt-[10px] text-[35px] font-bold leading-[44px] tracking-[-0.35px] text-[#FBA943] lg:text-[48px] lg:leading-[56px] lg:tracking-[-0.48px]">
        $6,000
      </p>
      <span className="mt-[4px] text-[14px] leading-[20px] text-white/[0.65]">Per year</span>
      <span aria-hidden className="mt-[20px] h-px bg-white/[0.18]" />
      <ul className="mt-[22px] flex flex-col gap-[10px] lg:gap-[14px]">
        {AT_ROWS.map((r) => (
          <li key={r} className="flex items-center gap-[12px]">
            <Tick />
            <span className="text-[16px] leading-[24px] text-white/90">{r}</span>
          </li>
        ))}
      </ul>
      <span className="mt-[18px] text-[14px] font-medium leading-[20px] text-[#6EE7A0]">
        75% back in your budget — every year
      </span>
      <div className="relative mt-[20px] lg:mt-auto">
        <Link
          href={ROUTES.getTalentz}
          className="flex h-[44px] items-center justify-center rounded-full bg-[#FBA943] text-[14px] font-medium leading-[20px] text-[#09090B] shadow-[0_10px_24px_rgba(250,150,33,0.4)] transition-colors hover:bg-brand-500 lg:h-[52px] lg:text-[16px] lg:leading-[24px]"
        >
          Get Talentz
        </Link>
        <motion.svg
          width="14"
          height="21"
          viewBox="0 0 14 21"
          fill="none"
          aria-hidden
          className="pointer-events-none absolute right-[48px] top-[36px] hidden lg:block"
          initial={{ opacity: 0, x: 60, y: 50 }}
          whileInView={{
            opacity: [0, 1, 1, 1],
            x: [60, 0, 0, 0],
            y: [50, 0, 0, 0],
            scale: [1, 1, 0.82, 1],
          }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.4, times: [0, 0.6, 0.75, 0.9], ease: "easeOut", delay: 1.4 }}
        >
          <path
            d="M1 1V17.5L5 13.5L7.8 19.8L10.6 18.6L7.9 12.4H13L1 1Z"
            fill="#fff"
            stroke="#000"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </motion.svg>
      </div>
    </div>
  );
}

const Vs = ({ className = "" }: { className?: string }) => (
  <span
    className={`z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full text-[14px] font-medium leading-[20px] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.25)] backdrop-blur-[24px] ${className}`}
    style={{
      background:
        "linear-gradient(rgba(255,255,255,0.12),rgba(255,255,255,0.12)),rgba(51,38,31,0.7)",
    }}
  >
    VS
  </span>
);

function Toggle({ us, setUs }: { us: boolean; setUs: (v: boolean) => void }) {
  return (
    <div className="flex items-center gap-[12px] text-[14px] font-medium leading-[20px]">
      <button
        type="button"
        onClick={() => setUs(true)}
        className={`transition-colors ${us ? "text-[#FBA943]" : "text-white/60 hover:text-white/80"}`}
      >
        Hire in the US
      </button>
      <button
        type="button"
        role="switch"
        aria-checked={!us}
        aria-label="Hire with All Talentz"
        onClick={() => setUs(!us)}
        className="relative h-[22px] w-[40px] rounded-full bg-[#FBA943] outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <span
          className={`absolute top-[3px] h-[16px] w-[16px] rounded-full bg-white transition-[left] duration-300 ease-in-out-cubic ${us ? "left-[3px]" : "left-[21px]"}`}
        />
      </button>
      <button
        type="button"
        onClick={() => setUs(false)}
        className={`transition-colors ${!us ? "text-[#FBA943]" : "text-white/60 hover:text-white/80"}`}
      >
        Hire with All Talentz
      </button>
    </div>
  );
}

export default function Pricing() {
  const [us, setUs] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-label="Pricing comparison"
        className="relative overflow-hidden bg-[linear-gradient(127deg,#1E1813,#2A1B10)]"
      >
        <div className="flex flex-col gap-[16px] px-[24px] py-[48px] lg:hidden">
          <div className="relative h-[342px] w-full overflow-hidden rounded-[20px]">
            <Image
              src="/redesign/solutions/ribbon.webp"
              alt=""
              fill
              sizes="342px"
              className="object-cover"
            />
          </div>
          <h2 className="text-[35px] font-bold leading-[44px] tracking-[-0.35px] text-white">
            Premium Talent. Honest Pricing
          </h2>
          <p className="text-[16px] leading-[20px] text-white/[0.65]">
            No hiding fees. No long-term lock-ins
          </p>
          <Toggle us={us} setUs={setUs} />
          <UsCard />
          <Vs className="-my-[34px] self-center" />
          <AtCard dim={us} />
        </div>

        <div className="desk-zoom relative hidden h-[1040px] lg:block">
          <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
            <span
              aria-hidden
              className="absolute left-[-160px] top-[520px] h-[520px] w-[640px] rounded-full bg-[#F99621] opacity-[0.35] blur-[160px]"
            />
            <span
              aria-hidden
              className="absolute left-[140px] top-[160px] h-[360px] w-[420px] rounded-full bg-[#FB3748] opacity-[0.18] blur-[160px]"
            />
            <span
              aria-hidden
              className="absolute left-[900px] top-[700px] h-[360px] w-[520px] rounded-full bg-[#F7D90F] opacity-20 blur-[160px]"
            />
            <Image
              src="/redesign/solutions/ribbon.webp"
              alt=""
              width={745}
              height={745}
              className="absolute left-[944px] top-[-156px] h-[745px] w-[745px] -scale-x-100 mix-blend-lighten"
              // The render's dark backdrop is a touch lighter than the section; fade its left and
              // bottom edges (the image is mirrored, so "left" in its own box is the screen's right).
              style={{
                maskImage:
                  "linear-gradient(to left, transparent, #000 22%), linear-gradient(to top, transparent, #000 22%)",
                WebkitMaskImage:
                  "linear-gradient(to left, transparent, #000 22%), linear-gradient(to top, transparent, #000 22%)",
                maskComposite: "intersect",
                WebkitMaskComposite: "source-in",
              }}
            />
            <div
              className="absolute left-[160px] top-[110px] h-[820px] w-[1120px] rounded-[28px] backdrop-blur-[60px]"
              style={{
                background: PANEL_BG,
                boxShadow: `inset 0 0 0 1px rgba(255,255,255,0.28), ${inner}`,
              }}
            >
              <h2 className="mt-[56px] text-center text-[48px] font-bold leading-[56px] tracking-[-0.48px] text-white">
                Premium Talent. Honest Pricing
              </h2>
              <p className="mt-[10px] text-center text-[16px] leading-[24px] text-white/[0.65]">
                No hiding fees. No long-term lock-ins
              </p>
              <div className="mt-[22px] flex justify-center">
                <Toggle us={us} setUs={setUs} />
              </div>
              <div className="absolute left-[80px] top-[230px] flex gap-[80px]">
                <UsCard />
                <AtCard dim={us} />
              </div>
              <Vs className="absolute left-[534px] top-[474px]" />
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
