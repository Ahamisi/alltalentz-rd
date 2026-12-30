"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// Figma: Our Global Talentz › "Meet the talent" (1440×912; Mobile 390×1101). Component "Talent profile
// stack" (369:2…172): it steps every 4s (0.6s ease in-out). The card leaves upwards, the next one
// rises from below and the coloured sheets behind rotate. The arrows step it by hand.

type Profile = {
  name: string;
  role: string;
  img: string;
  rating: number;
  languages: string;
  industry: string;
  experience: string;
  hobbies: string[];
  draft?: boolean;
};

// Figma only has the first profile; the other three are bracketed placeholders there. They are
// marked `draft` and left out of production builds until real details are filled in.
const PLACEHOLDER = {
  name: "[Talent name]",
  role: "[Role]",
  rating: 4,
  languages: "[Languages]",
  industry: "[Industry]",
  experience: "[Years]",
  hobbies: ["[Hobby]", "[Hobby]"],
  draft: true,
};
const ALL: Profile[] = [
  {
    name: "Louis Plaine",
    role: "Estimator",
    img: "louis",
    rating: 4,
    languages: "English, French",
    industry: "Restoration & Healthcare",
    experience: "4 years",
    hobbies: ["Reading", "Video Games", "Football"],
  },
  { ...PLACEHOLDER, img: "p3" },
  { ...PLACEHOLDER, img: "p6" },
  { ...PLACEHOLDER, img: "p1" },
];
const PROFILES = ALL.filter((p) => !p.draft || process.env.NODE_ENV !== "production");
const MANY = PROFILES.length > 1;

const SHEETS = ["#F99621", "#F7D90F", "#5B5BD6", "#1F8A84"];
const EASE = [0.65, 0, 0.35, 1] as const;
const STEP_MS = 4000;

function Arrow({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous profile" : "Next profile"}
      className={`absolute top-[238px] z-10 flex h-[56px] w-[56px] items-center justify-center rounded-full border border-white/80 bg-white/[0.55] shadow-[0_6px_16px_rgba(0,0,0,0.08)] backdrop-blur-[16px] transition-colors hover:bg-white/80 ${dir === "prev" ? "left-0" : "left-[340px]"}`}
    >
      <svg
        width="16"
        height="10"
        viewBox="-2 -2 16 10"
        aria-hidden
        className={dir === "prev" ? "" : "rotate-180"}
      >
        <path
          d="M0 6L6 0L12 6"
          fill="none"
          stroke="#18181B"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

// 396×536: the card stack, arrows and dots.
function Stack({ at, go }: { at: number; go: (i: number) => void }) {
  const reduce = useReducedMotion();
  const n = PROFILES.length;
  return (
    <div className="relative h-[536px] w-[396px]">
      {[3, 2, 1].map((k) => (
        <motion.span
          key={k}
          aria-hidden
          className="absolute h-[460px] rounded-[22px]"
          style={{
            left: 28 + 12 * k,
            top: 36 - 12 * k,
            width: 340 - 24 * k,
            opacity: 1 - 0.18 * k,
          }}
          initial={false}
          animate={{ backgroundColor: SHEETS[(at + k) % 4] }}
          transition={{ duration: 0.6, ease: EASE }}
        />
      ))}
      {PROFILES.map((p, i) => {
        const on = i === at;
        const gone = i === (at - 1 + n) % n;
        return (
          <motion.div
            key={p.img}
            aria-hidden={!on}
            className="absolute left-[28px] top-[36px] h-[460px] w-[340px] overflow-hidden rounded-[22px] shadow-[0_24px_48px_rgba(51,31,13,0.2)]"
            initial={false}
            animate={{ opacity: on ? 1 : 0, y: on ? 0 : gone ? -30 : 60 }}
            transition={{ duration: reduce ? 0 : 0.6, ease: EASE }}
          >
            <Image
              src={`/redesign/global/${p.img}.webp`}
              alt={on ? p.name : ""}
              fill
              sizes="340px"
              className="object-cover"
            />
            <span className="absolute inset-x-0 top-0 h-[160px] bg-[linear-gradient(rgba(0,0,0,0.55),rgba(0,0,0,0))]" />
            <p className="absolute inset-x-0 top-[26px] text-center text-[24px] font-bold leading-[31px] text-white">
              {p.name}
            </p>
            <p className="absolute inset-x-0 top-[58px] text-center text-[14px] font-medium leading-[20px] text-white/[0.85]">
              {p.role}
            </p>
          </motion.div>
        );
      })}
      {MANY && (
        <>
          <Arrow dir="prev" onClick={() => go((at - 1 + n) % n)} />
          <Arrow dir="next" onClick={() => go((at + 1) % n)} />
          <div aria-hidden className="absolute inset-x-0 top-[528px] flex justify-center gap-[6px]">
            {PROFILES.map((p, i) => (
              <span
                key={p.img}
                className={`h-[8px] rounded-[4px] transition-all duration-500 ${i === at ? "w-[24px] bg-[#F99621]" : "w-[8px] bg-[#3F3F46]/30"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Stars({ n }: { n: number }) {
  return (
    <div role="img" aria-label={`Rated ${n} out of 5`} className="flex gap-[3px]">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          width="18"
          height="18"
          viewBox="0 0 18 18"
          aria-hidden
          opacity={i < n ? 1 : 0.45}
        >
          <path
            d="M9 0L11.1 6.2L17.6 6.2L12.4 10.1L14.3 16.3L9 12.6L3.7 16.3L5.6 10.1L0.4 6.2L6.9 6.2Z"
            fill="#F7D90F"
          />
        </svg>
      ))}
    </div>
  );
}

function Details({ p, mobile }: { p: Profile; mobile?: boolean }) {
  const rows = [
    ["Languages", p.languages],
    ["Industry", p.industry],
    ["Experience", p.experience],
  ];
  return (
    <div
      className={`rounded-[28px] border border-white/90 bg-white/60 shadow-[0_20px_44px_rgba(77,38,0,0.1)] backdrop-blur-[30px] ${mobile ? "min-h-[377px] w-full px-[20px] py-[24px]" : "h-[367px] w-[560px] px-[36px] py-[32px]"}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={p.img}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <h3
            className={`font-semibold text-[#18181B] ${mobile ? "text-[24px] leading-[32px] tracking-[-0.24px]" : "text-[32px] leading-[40px] tracking-[-0.32px]"}`}
          >
            {p.name}
          </h3>
          <p className="mb-[10px] text-[16px] leading-[24px] text-[#52525B]">{p.role}</p>
          <Stars n={p.rating} />
          <dl className="mt-[18px] text-[14px] leading-[20px]">
            {rows.map(([k, v]) => (
              <div
                key={k}
                className="flex h-[49px] items-center justify-between border-b border-[#F99621]"
              >
                <dt className="text-[#71717A]">{k}</dt>
                <dd className="font-medium text-[#18181B]">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-[18px] flex flex-wrap items-center gap-[8px]">
            <span className="text-[14px] leading-[20px] text-[#71717A]">Hobbies:</span>
            {p.hobbies.map((h, i) => (
              <span
                key={i}
                className="rounded-full bg-[#F99621] px-[12px] py-[5px] text-[12px] font-medium leading-[16px] text-[#09090B]"
              >
                {h}
              </span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function Talent() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!MANY || !inView || paused || reduce) return;
    const id = setTimeout(() => setAt((a) => (a + 1) % PROFILES.length), STEP_MS);
    return () => clearTimeout(id);
  }, [at, inView, paused, reduce]);

  const p = PROFILES[at];
  return (
    <section
      ref={ref}
      aria-labelledby="gt-talent"
      className="relative overflow-hidden bg-[#F7F4EF]"
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative flex flex-col gap-[16px] px-[24px] py-[48px] lg:hidden">
        <span
          aria-hidden
          className="absolute left-[180px] top-[100px] h-[320px] w-[300px] rounded-full bg-[#FFE2BC]/60 blur-[80px]"
        />
        <span
          aria-hidden
          className="absolute left-[60px] top-[560px] h-[360px] w-[380px] rounded-full bg-[#F99621]/[0.18] blur-[80px]"
        />
        <span
          aria-hidden
          className="absolute left-[-120px] top-[120px] h-[380px] w-[360px] rounded-full bg-[#F7D90F]/25 blur-[80px]"
        />
        <p className="relative text-center text-[14px] font-medium leading-[18px] text-[#A65A08]">
          Meet the talent
        </p>
        <h2 className="relative text-center text-[35px] font-bold leading-[44px] tracking-[-0.35px] text-[#18181B]">
          Real people. Vetted skills.
        </h2>
        <div className="relative flex flex-col gap-[24.4px] pb-[10px]">
          <div className="flex justify-center [zoom:0.85] max-[389px]:[zoom:0.78] max-[359px]:[zoom:0.68]">
            <Stack at={at} go={setAt} />
          </div>
          <Details p={p} mobile />
        </div>
      </div>

      <div className="desk-zoom relative hidden h-[912px] lg:block">
        <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
          <span
            aria-hidden
            className="absolute left-[160px] top-[200px] h-[520px] w-[620px] rounded-full bg-[#F7D90F]/25 blur-[80px]"
          />
          <span
            aria-hidden
            className="absolute left-[560px] top-[320px] h-[480px] w-[620px] rounded-full bg-[#F99621]/[0.18] blur-[80px]"
          />
          <span
            aria-hidden
            className="absolute left-[900px] top-[140px] h-[420px] w-[500px] rounded-full bg-[#FFE2BC]/60 blur-[80px]"
          />
          <p className="absolute inset-x-0 top-[104px] text-center text-[14px] font-medium leading-[20px] text-[#A65A08]">
            Meet the talent
          </p>
          <h2
            id="gt-talent"
            className="absolute inset-x-0 top-[136px] text-center text-[48px] font-bold leading-[56px] tracking-[-0.48px] text-[#18181B]"
          >
            Real people. Vetted skills.
          </h2>
          <div className="absolute left-[218px] top-[294px]">
            <Stack at={at} go={setAt} />
          </div>
          <div className="absolute left-[716px] top-[360px]">
            <Details p={p} />
          </div>
        </div>
      </div>
    </section>
  );
}
