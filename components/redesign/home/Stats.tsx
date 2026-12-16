"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import Button from "@/components/redesign/Button";
import { ArrowRight, Calendar, ShieldCheck, Stopwatch, WalletMoney } from "@/components/redesign/icons";
import { ROUTES } from "@/lib/redesign/routes";

// Figma: Home · Desktop › Stats (160:1620). 1440×906 at desktop.
// Each counter is a column of values (target first, counting down to zero);
// on entering the viewport it rolls from the bottom value up to the target.

type Stat = {
  key: string;
  label: string;
  values: string[];
  note: string;
  Icon: typeof WalletMoney;
  Chart: () => React.ReactElement;
};

const ROLL_MS = 1400;

function Counter({ values, run }: { values: string[]; run: boolean }) {
  const last = values.length - 1;
  return (
    <div className="relative h-[48px] shrink-0 overflow-hidden">
      {/* Width comes from the target value; the column rolls beneath it. */}
      <span className="invisible block whitespace-nowrap text-[40px] font-semibold leading-[48px] tracking-[-0.4px]">
        {values[0]}
      </span>
      <span className="sr-only">{values[0]}</span>
      <div
        aria-hidden
        className="absolute left-0 top-0 flex flex-col motion-reduce:!transform-none motion-reduce:!transition-none"
        style={{
          transform: `translateY(${run ? 0 : -48 * last}px)`,
          transition: run ? `transform ${ROLL_MS}ms cubic-bezier(0.16, 1, 0.3, 1)` : "none",
        }}
      >
        {values.map((v) => (
          <span
            key={v}
            className="block h-[48px] whitespace-nowrap text-[40px] font-semibold leading-[48px] tracking-[-0.4px] text-[#18181B]"
          >
            {v}
          </span>
        ))}
      </div>
    </div>
  );
}

// Charts loop on a shared 4s cycle (globals.css › "Home › Stats chart loops").
// Each one's resting style is its final frame, so reduced motion shows it complete.

function Donut() {
  // Outer radius 42, inner radius 0.6 → ring 16.8px wide, centre line r=33.6.
  // pathLength=100 makes the dash maths percentages: 75 drawn, rest gap.
  return (
    <div className="flex h-[90px] items-start gap-[20px]">
      <svg width="84" height="84" viewBox="0 0 84 84" aria-hidden>
        <circle cx="42" cy="42" r="33.6" fill="none" stroke="#FFE9CC" strokeWidth="16.8" />
        <circle
          cx="42"
          cy="42"
          r="33.6"
          fill="none"
          stroke="#F99621"
          strokeWidth="16.8"
          pathLength={100}
          strokeDasharray="75 100"
          transform="rotate(-90 42 42)"
          className="chart-draw"
          style={{ "--chart-from": 75 } as React.CSSProperties}
        />
      </svg>
      <ul className="mt-[20px] flex flex-col gap-[8px] text-[12px] leading-[16px] text-[#52525B]">
        <li className="flex items-center gap-[6px]">
          <span className="h-[8px] w-[8px] rounded-full bg-[#F99621]" />
          Savings · up to 75%
        </li>
        <li className="flex items-center gap-[6px]">
          <span className="h-[8px] w-[8px] rounded-full bg-[#FFE9CC]" />
          Your cost · from 25%
        </li>
      </ul>
    </div>
  );
}

function LineChart() {
  // Desktop and mobile both render this chart, so the gradient id must be unique.
  const gid = `stats-area-${useId().replace(/:/g, "")}`;
  return (
    <div className="relative h-[90px] w-[230px]" aria-hidden>
      <svg width="232" height="70" viewBox="0 0 232 70" fill="none" className="chart-reveal absolute left-0 top-[14px]">
        <defs>
          <linearGradient id={gid} x1="116" y1="0" x2="116" y2="70" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F99621" stopOpacity="0.32" />
            <stop offset="1" stopColor="#F99621" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 44C28 44 40 12 70 14C100 16 112 50 142 46C172 42 184 6 214 2L232 0V70H0V44Z" fill={`url(#${gid})`} />
      </svg>
      <svg width="235" height="49" viewBox="0 0 235 49" fill="none" className="absolute left-[-1.25px] top-[12.75px]">
        <path
          d="M1.25266 45.3465C29.3124 45.3465 41.3379 13.2782 71.4019 15.2825C101.466 17.2868 113.491 51.3592 143.555 47.3507C173.619 43.3422 185.645 7.26545 215.709 3.25693L233.747 1.25266"
          stroke="#F99621"
          strokeWidth="2.50533"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray="100 100"
          className="chart-draw"
          style={{ "--chart-from": 100 } as React.CSSProperties}
        />
      </svg>
      <span className="chart-pop absolute left-[227px] top-[9px] h-[10px] w-[10px] rounded-full bg-[#F99621] shadow-[inset_0_0_0_2px_#fff]" />
      <span className="chart-pop absolute left-[195px] top-[28px] origin-right text-[12px] font-medium leading-[16px] text-[#A65A08]">
        Day 7
      </span>
    </div>
  );
}

function Bars() {
  const heights = [34, 52, 44, 84, 58, 46, 64];
  return (
    <div className="flex h-[90px] items-end gap-[6px] pb-[6px]" aria-hidden>
      {heights.map((h, i) => (
        <span
          key={i}
          className={`chart-grow w-[28px] rounded-t-[6px] ${i === 3 ? "bg-[#F99621]" : "bg-[#FFE9CC]"}`}
          style={{ height: h, animationDelay: `${i * 70}ms` }}
        />
      ))}
    </div>
  );
}

function Certs() {
  return (
    <div className="flex h-[90px] flex-col items-start gap-[8px] pt-[8px]">
      {["ISO 27001 certified", "SOC 2 Type 2 audited"].map((t) => (
        <span
          key={t}
          className="flex h-[28px] items-center gap-[6px] rounded-full bg-[#EDFDF4] pl-[10px] pr-[12px] text-[12px] font-medium leading-[16px] text-[#0B6E41]"
        >
          <img src="/redesign/icons/shield-check-sm.svg" alt="" width={16} height={16} />
          {t}
        </span>
      ))}
    </div>
  );
}

const STATS: Stat[] = [
  {
    key: "savings",
    label: "Cost savings vs a local hire",
    values: ["75%", "60%", "45%", "30%", "15%", "0%"],
    note: "up to, on total cost",
    Icon: WalletMoney,
    Chart: Donut,
  },
  {
    key: "days",
    label: "Time to a working hire",
    values: ["7 days", "6 days", "5 days", "4 days", "3 days", "2 days", "1 day"],
    note: "from kickoff to first task",
    Icon: Calendar,
    Chart: LineChart,
  },
  {
    key: "shortlist",
    label: "Time to first shortlist",
    values: ["48 h", "36 h", "24 h", "12 h", "0 h"],
    note: "vetted candidates in your inbox",
    Icon: Stopwatch,
    Chart: Bars,
  },
  {
    key: "audits",
    label: "Security & compliance",
    values: ["2 audits", "1 audit", "0 audits"],
    note: "both certified",
    Icon: ShieldCheck,
    Chart: Certs,
  },
];

function StatCard({ stat, run }: { stat: Stat; run: boolean }) {
  const { Icon, Chart } = stat;
  return (
    <div className="group flex h-[272px] w-[272px] flex-col gap-[12px] rounded-[20px] bg-white p-[20px] shadow-[inset_0_0_0_1px_#F4F4F5,0_6px_16px_rgba(102,51,0,0.08)] transition-shadow duration-[250ms] ease-figma-out hover:shadow-[inset_0_0_0_1px_#F99621,0_18px_36px_rgba(153,77,0,0.18)]">
      <span className="flex h-[36px] w-[36px] items-center justify-center rounded-[10px] bg-[#FFE9CC] text-[#E07E0B] transition-colors duration-[250ms] ease-figma-out group-hover:bg-[#F99621] group-hover:text-[#09090B]">
        <Icon width={20} height={20} />
      </span>
      <p className="text-[14px] leading-[20px] text-[#52525B]">{stat.label}</p>
      <div className="flex h-[48px] items-center gap-[10px]">
        <Counter values={stat.values} run={run} />
        <p className="flex-1 text-[12px] leading-[16px] text-[#52525B]">{stat.note}</p>
      </div>
      <Chart />
    </div>
  );
}

export default function Stats() {
  const panel = useRef<HTMLDivElement>(null);
  const mobileRow = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    // Only one of the two layouts is displayed; whichever is visible starts the counters.
    const els = [panel.current, mobileRow.current].filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRun(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section>
      {/* Figma: Home · Mobile › Stats (1025:23086). Cards scroll sideways. */}
      <div className="relative isolate overflow-hidden bg-white py-[56px] lg:hidden">
        <Image src="/redesign/home/stats-office.webp" alt="" fill sizes="(max-width: 1023px) 100vw, 1px" className="-z-10 object-cover opacity-[0.55]" />
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[700px] bg-[linear-gradient(180deg,#FFFBF6_0%,rgba(255,251,246,0.7)_60%,rgba(255,251,246,0)_100%)]" />
        <div className="flex flex-col items-center gap-[16px] px-[24px] text-center">
          <h2>
            <span className="block text-[32px] font-medium leading-[36.8px] tracking-[-0.64px] text-[#18181B]">
              Hire faster, spend less,
            </span>
            <span className="mt-[16px] block bg-[linear-gradient(90deg,#E8730A_0%,#F99621_50%,#D9650A_100%)] bg-clip-text font-serif italic text-[40px] leading-[46px] text-transparent">
              and scale with confidence
            </span>
          </h2>
          <p className="h-[54px] text-[16px] leading-[18.4px] text-[#52525B]">
            Vetted remote specialists, matched to your industry and working inside your tools in days, not months.
          </p>
          <Link
            href={ROUTES.contact}
            className="flex h-[52px] items-center gap-[8px] rounded-full bg-[#F99621] pl-[24px] pr-[18px] text-[16px] font-medium leading-[24px] text-[#09090B]"
          >
            Book a consultation
            <ArrowRight className="h-[18px] w-[18px]" />
          </Link>
        </div>
        <div
          ref={mobileRow}
          data-run={run}
          className="-mb-[16px] mt-[16px] flex snap-x snap-mandatory scroll-px-[24px] gap-[12px] overflow-x-auto px-[24px] pb-[16px] text-left [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {STATS.map((s) => (
            <div key={s.key} className="shrink-0 snap-start">
              <StatCard stat={s} run={run} />
            </div>
          ))}
        </div>
      </div>

    <div className="desk-zoom relative isolate hidden overflow-hidden bg-[linear-gradient(180deg,#FFFBF6_0%,#FFEBD3_55%,#FFD3A1_100%)] pb-[96px] pt-[112px] lg:block">
      <Image
        src="/redesign/home/stats-office.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover opacity-[0.55]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-[1440px] -translate-x-1/2">
        <span className="absolute left-[220px] top-[560px] h-[420px] w-[1000px] rounded-full bg-[#F99621]/45 blur-[80px]" />
        <span className="absolute left-[900px] top-[420px] h-[300px] w-[500px] rounded-full bg-[#F7D90F]/25 blur-[80px]" />
      </div>
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-[linear-gradient(180deg,#FFFBF6_0%,rgba(255,251,246,0.7)_60%,rgba(255,251,246,0)_100%)]"
      />

      <div className="relative flex flex-col items-center text-center">
        <h2>
          <span className="block text-[64px] font-medium leading-[72px] tracking-[-1.28px] text-[#18181B]">
            Hire faster, spend less,
          </span>
          <span className="block bg-[linear-gradient(90deg,#E8730A_0%,#F99621_50%,#D9650A_100%)] bg-clip-text font-serif italic text-[80px] leading-[84px] text-transparent">
            and scale with confidence
          </span>
        </h2>
        <p className="mt-[20px] w-[600px] text-[18px] leading-[28px] text-[#52525B]">
          Vetted remote specialists, matched to your industry and working inside your tools in days, not months.
        </p>
        <Button href={ROUTES.contact} className="mt-[32px]">
          Book a consultation
        </Button>

        <div
          ref={panel}
          data-run={run}
          className="mt-[72px] flex h-[306px] gap-[16px] rounded-[28px] bg-white/[0.56] p-[16px] text-left shadow-[inset_0_0_0_1px_rgba(255,255,255,0.72),0_24px_60px_rgba(153,77,0,0.12)] backdrop-blur-[12px]"
        >
          {STATS.map((s) => (
            <StatCard key={s.key} stat={s} run={run} />
          ))}
        </div>
      </div>
    </div>
    </section>
  );
}
