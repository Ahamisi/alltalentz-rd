"use client";

import { animate, motion, MotionConfig, useInView, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { WaxSeal } from "../industry/parts";

// Figma: Our Global Talentz › "How we vet" (1440×982; Mobile 390×1672, the same cards at 0.9).
// Three 380×500 cards fan out on view, then each one plays its step once: the CV gets screened, the
// skills test fills to 92%, the certificate is sealed and the talent is ready to place.

const POP = { type: "spring", stiffness: 380, damping: 18 } as const;

// Plays once its card is in view.
function Pop({
  on,
  delay,
  className,
  children,
  from = 0.5,
}: {
  on: boolean;
  delay: number;
  className?: string;
  children: React.ReactNode;
  from?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: from }}
      animate={on ? { opacity: 1, scale: 1 } : undefined}
      transition={{ ...POP, delay }}
    >
      {children}
    </motion.div>
  );
}

function Screening({ on }: { on: boolean }) {
  return (
    <>
      <div className="absolute left-[90px] top-[200px] h-[230px] w-[200px] overflow-hidden rounded-[16px] bg-[#3A3A3A]">
        <span className="absolute left-[72px] top-[24px] h-[56px] w-[56px] overflow-hidden rounded-full border-2 border-[#F99621]">
          <Image
            src="/redesign/global/p3.webp"
            alt=""
            fill
            sizes="56px"
            className="scale-[1.15] object-cover"
          />
        </span>
        <span className="absolute left-[40px] top-[96px] h-[8px] w-[120px] rounded-[4px] bg-white/50" />
        <span className="absolute left-[35px] top-[114px] h-[8px] w-[130px] rounded-[4px] bg-white/[0.18]" />
        <span className="absolute left-[45px] top-[132px] h-[8px] w-[110px] rounded-[4px] bg-white/[0.18]" />
        <div className="absolute inset-x-0 bottom-0 h-[60px] bg-white">
          <span className="absolute left-[16px] top-[20px] text-[12px] font-medium leading-[16px] text-[#1E1E1E]">
            CV received
          </span>
          <Pop
            on={on}
            delay={0.9}
            className="absolute right-[16px] top-[18px] rounded-full bg-[#EDFDF4] px-[8px] py-[3px] text-[12px] font-medium leading-[16px] text-[#0B6E41]"
          >
            Screened
          </Pop>
        </div>
      </div>
      <div className="absolute left-[82px] top-[444px] flex gap-[40px] text-[12px] font-medium leading-[16px] text-white/[0.45]">
        {["Role", "Industry", "Experience"].map((t, i) => (
          <motion.span
            key={t}
            animate={
              on
                ? { color: ["rgba(255,255,255,0.45)", "#F99621", "rgba(255,255,255,0.45)"] }
                : undefined
            }
            transition={{ duration: 0.6, delay: 0.3 + i * 0.2 }}
          >
            {t}
          </motion.span>
        ))}
      </div>
    </>
  );
}

function Test({
  name,
  pct,
  on,
  main,
  className,
}: {
  name: string;
  pct: number;
  on: boolean;
  main?: boolean;
  className: string;
}) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduce) {
      setN(pct);
      return;
    }
    if (!on) return;
    const c = animate(0, pct, {
      duration: 1.2,
      delay: 0.5,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: setN,
    });
    return () => c.stop();
  }, [on, pct, reduce]);
  return (
    <div className={`absolute rounded-[14px] bg-[#3A3A3A] ${className}`}>
      <span className="absolute left-[14px] top-[14px] text-[14px] font-medium leading-[20px] text-white/90">
        {name}
      </span>
      <span
        className={`absolute inset-x-[14px] h-[8px] overflow-hidden rounded-[4px] bg-white/[0.15] ${main ? "top-[100px]" : "top-[70px]"}`}
      >
        <span
          className="block h-full origin-left rounded-[4px] bg-[#F99621]"
          style={{ width: `${n}%` }}
        />
      </span>
      <span
        className={`absolute right-[14px] text-[12px] font-medium leading-[16px] text-white/60 ${main ? "top-[114px]" : "top-[84px]"}`}
      >
        {Math.round(n)}%
      </span>
    </div>
  );
}

function Skills({ on }: { on: boolean }) {
  return (
    <>
      <Test
        name="Excel"
        pct={70}
        on={on}
        className="left-[-30px] top-[207px] h-[110px] w-[120px] opacity-[0.35]"
      />
      <Test
        name="English"
        pct={80}
        on={on}
        className="left-[290px] top-[207px] h-[110px] w-[120px] opacity-[0.35]"
      />
      <Test
        name="Xactimate test"
        pct={92}
        on={on}
        main
        className="left-[80px] top-[192px] h-[140px] w-[220px] after:pointer-events-none after:absolute after:inset-0 after:rounded-[14px] after:border-2 after:border-[#F99621]"
      />
      <p className="absolute inset-x-0 top-[430px] text-center text-[16px] font-medium leading-[24px] text-white">
        Role-specific skills test
      </p>
    </>
  );
}

function Training({ on }: { on: boolean }) {
  return (
    <>
      <div className="absolute left-[40px] top-[200px] h-[220px] w-[170px] rounded-[14px] bg-[#FFF7EC] shadow-[0_10px_20px_rgba(0,0,0,0.3)]">
        <span className="absolute inset-0 overflow-hidden rounded-[14px]">
          <span className="block h-[8px] bg-[#F99621]" />
        </span>
        <p className="absolute inset-x-0 top-[28px] text-center text-[14px] font-medium leading-[20px] text-[#1E1E1E]">
          Certificate of
          <br />
          Completion
        </p>
        <span className="absolute left-[30px] top-[86px] h-[6px] w-[110px] rounded-[3px] bg-[#1E1E1E]/[0.15]" />
        <span className="absolute left-[38px] top-[100px] h-[6px] w-[94px] rounded-[3px] bg-[#1E1E1E]/[0.15]" />
        <span className="absolute left-[46px] top-[114px] h-[6px] w-[78px] rounded-[3px] bg-[#1E1E1E]/[0.15]" />
        <Pop
          on={on}
          delay={0.6}
          from={1.8}
          className="absolute left-[49.8px] top-[140px] h-[70.4px] w-[70.4px]"
        >
          <WaxSeal k="iso" size={70.4} rot={0} alt="" />
        </Pop>
      </div>
      <div className="absolute left-[196px] top-[236px] h-[150px] w-[120px] overflow-hidden rounded-[14px] bg-[#3A3A3A]">
        <Image
          src="/redesign/global/p4.webp"
          alt=""
          fill
          sizes="120px"
          className="object-cover opacity-50"
        />
        <svg
          width="22"
          height="16"
          viewBox="-2 -2 22 16"
          className="absolute left-[49px] top-[50px]"
          aria-hidden
        >
          <motion.path
            d="M0 6L6 12L18 0"
            fill="none"
            stroke="#fff"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={on ? { pathLength: 1, opacity: 1 } : undefined}
            transition={{ duration: 0.35, delay: 1.1, opacity: { duration: 0.01, delay: 1.1 } }}
          />
        </svg>
        <span className="absolute inset-x-0 top-[80px] text-center text-[12px] font-medium leading-[16px] text-white">
          Ready to place
        </span>
      </div>
      <p className="absolute inset-x-0 top-[430px] text-center text-[14px] leading-[20px] text-white/[0.85]">
        Industry training completed before
        <br />
        every placement
      </p>
    </>
  );
}

// In Figma's stacking order: the middle card lies on top. [left, top, rotation] on desktop.
const STEPS = [
  {
    n: "01",
    title: "Application Screening",
    body: "We review every application against role, industry and experience requirements.",
    Art: Screening,
    at: [136, 328, -3],
    star: 201,
  },
  {
    n: "02",
    title: "Skills Assessment",
    body: "Candidates are tested on the real tools and tasks of the role.",
    Art: Skills,
    at: [530, 298, 0],
    star: 203.5,
  },
  {
    n: "03",
    title: "Training & Certification",
    body: "Shortlisted talent completes industry training before placement.",
    Art: Training,
    at: [924, 328, 3],
    star: 204,
  },
];

function Card({ i }: { i: number }) {
  const s = STEPS[i];
  const ref = useRef<HTMLElement>(null);
  const on = useInView(ref, { once: true, amount: 0.6 });
  return (
    <article
      ref={ref}
      className="relative h-[500px] w-[380px] overflow-hidden rounded-[28px] bg-[#1E1E1E]"
    >
      <span
        aria-hidden
        className="absolute left-[24px] top-[276px] h-[200px] w-[332px] rounded-[20px] bg-[#2B2B2B]"
      />
      <p className="absolute inset-x-0 top-[32px] text-center text-[26px] font-bold leading-[34px] text-white">
        {s.n}
      </p>
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        className="absolute top-[26px]"
        style={{ left: s.star }}
        aria-hidden
      >
        <path d="M9 0L11.2 6.8L18 9L11.2 11.2L9 18L6.8 11.2L0 9L6.8 6.8Z" fill="#F99621" />
      </svg>
      <h3 className="absolute inset-x-0 top-[74px] text-center text-[28px] font-semibold leading-[36px] tracking-[-0.28px] text-white">
        {s.title}
      </h3>
      <p className="absolute inset-x-0 top-[122px] mx-auto max-w-[296px] text-center text-[14px] leading-[20px] text-white/[0.55]">
        {s.body}
      </p>
      <div aria-hidden>
        <s.Art on={on} />
      </div>
    </article>
  );
}

const SHADOW = "rounded-[28px] shadow-[0_24px_48px_rgba(0,0,0,0.22)]";

export default function Vetting() {
  return (
    <MotionConfig reducedMotion="user">
      <section aria-labelledby="gt-vet" className="relative overflow-hidden bg-white">
        <div className="flex flex-col items-center gap-[16px] px-[24px] py-[48px] lg:hidden">
          <p className="w-full text-center text-[14px] font-medium leading-[18px] text-[#A65A08]">
            How we vet
          </p>
          <h2 className="text-center text-[29px] font-semibold leading-[36px] tracking-[-0.29px] text-[#18181B]">
            Every professional is screened, <br />
            tested and trained before you meet them
          </h2>
          {STEPS.map((s, i) => (
            <div
              key={s.n}
              className={`${SHADOW} [zoom:0.9] max-[389px]:[zoom:0.82] max-[359px]:[zoom:0.71]`}
            >
              <Card i={i} />
            </div>
          ))}
        </div>

        <div className="desk-zoom relative hidden h-[982px] lg:block">
          <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
            <p className="absolute inset-x-0 top-[104px] text-center text-[14px] font-medium leading-[20px] text-[#A65A08]">
              How we vet
            </p>
            <h2
              id="gt-vet"
              className="absolute inset-x-0 top-[138px] text-center text-[40px] font-semibold leading-[48px] tracking-[-0.4px] text-[#18181B]"
            >
              Every professional is screened,
              <br />
              tested and trained before you meet them
            </h2>
            {STEPS.map(({ n, at: [x, y, r] }, i) => (
              <motion.div
                key={n}
                className={`absolute origin-top-left ${SHADOW} ${i === 1 ? "z-[1]" : ""}`}
                style={{ left: x, top: y }}
                initial={{ x: 530 - x, y: 80, rotate: 0, opacity: 0 }}
                whileInView={{ x: 0, y: 0, rotate: r, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  type: "spring",
                  stiffness: 110,
                  damping: 18,
                  delay: i === 1 ? 0 : 0.15,
                }}
              >
                <Card i={i} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
