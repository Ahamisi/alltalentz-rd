import type { CSSProperties, ReactNode } from "react";
import { Cursor } from "./parts";
import PlayWhenVisible from "./PlayWhenVisible";
import type { ChartCardContent, ChipTone, WindowCardContent } from "./types";

// Figma: <Industry> › Why it matters — Desktop 1440×660 (Healthcare 270:2507), Mobile 390×1296
// (Healthcare 1031:23702). Same two cards on every industry page: a tilted window of rows with one
// flagged, and icon orbs around a rising chart. Their loops live in globals.css.

const vars = (v: Record<string, number>) => Object.fromEntries(Object.entries(v).map(([k, n]) => [`--${k}`, n])) as CSSProperties;

const CHIP: Record<ChipTone, string> = {
  green: "bg-[#EDFDF4] text-[#0B6E41] shadow-[inset_0_0_0_1px_#0B7F48]",
  red: "bg-[#FEF2F2] text-[#B91C1C] shadow-[inset_0_0_0_1px_#DC2626]",
  amber: "bg-[#FFFBEB] text-[#92400E] shadow-[inset_0_0_0_1px_#D97706]",
};
function Chip({ tone, children, i }: { tone: ChipTone; children: ReactNode; i: number }) {
  return (
    <span className={`ind-chip whitespace-nowrap rounded-full px-[8px] py-[3px] text-[12px] font-medium leading-[16px] ${CHIP[tone]}`} style={vars({ i })}>
      {children}
    </span>
  );
}
const outlineChip = "whitespace-nowrap rounded-[8px] text-[12px] font-medium leading-[16px] text-[#52525B] shadow-[inset_0_0_0_1px_#E4E4E7]";

// White window with the 3px brand-gradient border (stroke inside, 45° gradient).
function GradientWindow({ className = "", style, children }: { className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div className={`rounded-[18px] bg-[linear-gradient(135deg,#F7D90F,#F99621)] shadow-[0_18px_40px_rgba(77,38,0,0.18)] ${className}`} style={style}>
      <div className="absolute inset-[3px] rounded-[15px] bg-white" />
      {children}
    </div>
  );
}

const rowBg = (flagged?: boolean) => (flagged ? "bg-[#FEF2F2]" : "bg-[#FAFAFA]");
// The flagged row pulses a red ring (its own layer: the row itself runs the cascade-in loop).
const Flag = () => <span aria-hidden className="ind-flag pointer-events-none absolute inset-0 rounded-[8px]" />;

function RowsWindow({ c }: { c: WindowCardContent }) {
  return (
    <GradientWindow className="absolute left-[104px] top-[168px] h-[240px] w-[470px]" style={{ transform: "rotate(-4deg)", transformOrigin: "0 0" }}>
      {["#DC2626", "#F59E0B", "#0B7F48"].map((col, i) => (
        <span key={col} className="absolute top-[14px] h-[7px] w-[7px] rounded-full" style={{ left: 16 + 12 * i, background: col }} />
      ))}
      <span className="absolute left-[20px] top-[40px] text-[16px] font-medium leading-[24px] text-[#18181B]">{c.title}</span>
      <span className={`${outlineChip} absolute right-[20px] top-[38px] px-[10px] py-[4px]`}>{c.filter}</span>
      {c.rows.map((r, i) => (
        <div
          key={r.label}
          className={`ind-row absolute left-[20px] flex h-[32px] w-[430px] items-center rounded-[8px] px-[12px] ${rowBg(r.flagged)}`}
          style={{ top: 80 + 38 * i, ...vars({ i }) }}
        >
          {r.flagged && <Flag />}
          <span className="w-[128px] text-[12px] font-medium leading-[16px] text-[#18181B]">{r.label}</span>
          <span className="text-[12px] leading-[16px] text-[#52525B]">{r.detail}</span>
          <span className="ml-auto">
            <Chip tone={r.tone} i={i}>
              {r.chip}
            </Chip>
          </span>
        </div>
      ))}
    </GradientWindow>
  );
}

// Orbs around the chart: [x, y, icon index (null: empty orb), orange?] in card coordinates.
const ORBS = [
  [20, 190, 0, false],
  [20, 300, 1, true],
  [90, 245, 2, false],
  [480, 180, 3, true],
  [540, 250, 4, false],
  [480, 320, 5, true],
  [-20, 250, null, false],
  [560, 360, null, false],
] as const;

const LINE = "M0 58C30 54 50 46 80 48C110 50 130 28 160 32C190 36 210 12 240 8L264 0";

function RisingChart({ c, id }: { c: ChartCardContent; id: string }) {
  return (
    <div className="relative h-[220px] w-[300px] rounded-[18px] bg-white shadow-[inset_0_0_0_1px_#F4F4F5,0_16px_36px_rgba(77,38,0,0.14)]">
      <span className="absolute left-[18px] top-[16px] text-[14px] font-medium leading-[20px] text-[#18181B]">{c.title}</span>
      <span className={`${outlineChip} absolute right-[18px] top-[14px] px-[8px] py-[3px]`}>{c.chip}</span>
      <span className="absolute left-[18px] top-[40px] whitespace-nowrap text-[40px] font-semibold leading-[48px] tracking-[-0.4px] text-[#18181B]">
        {c.value}
      </span>
      <svg width="264" height="84" viewBox="0 0 264 84" fill="none" aria-hidden className="absolute left-[18px] top-[120px] overflow-visible">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F99621" stopOpacity="0.45" />
            <stop offset="1" stopColor="#F99621" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="ind-area" d={`${LINE}L264 84L0 84Z`} fill={`url(#${id})`} />
        <path className="ind-line" pathLength={1} d={LINE} stroke="#F99621" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <span className="ind-tag absolute right-[20px] top-[92px] whitespace-nowrap rounded-[8px] bg-[#F99621] px-[8px] py-[4px] text-[12px] font-medium leading-[16px] text-[#09090B]">
        {c.tag}
      </span>
      <span className="ind-pop absolute left-[277px] top-[115px] h-[10px] w-[10px] rounded-full bg-[#F99621] shadow-[inset_0_0_0_2px_#fff]" />
    </div>
  );
}

const card = "rounded-[24px] bg-[#FAFAFA] shadow-[inset_0_0_0_1px_#F4F4F5,0_8px_24px_rgba(77,38,0,0.05)]";
const statDesk = "absolute left-[40px] top-[40px] w-[540px] text-[28px] font-semibold leading-[36px] tracking-[-0.28px] text-[#18181B]";
const statMobile = "text-[23px] font-semibold leading-[29px] tracking-[-0.23px] text-[#18181B]";

export default function WhyItMatters({ c }: { c: { window: WindowCardContent; chart: ChartCardContent } }) {
  const { window: w, chart } = c;
  return (
    <section aria-labelledby="ind-why" className="relative bg-white">
      <PlayWhenVisible />
      <div className="flex flex-col gap-[16px] px-[24px] py-[48px] lg:hidden">
        <h2 id="ind-why" className="text-[35px] font-bold leading-[44px] tracking-[-0.35px] text-[#18181B]">
          Why it matters
        </h2>
        <div className={`${card} flex flex-col gap-[12px] px-[21px] py-[25px]`}>
          <p className={statMobile}>{w.stat}</p>
          <div className="relative rounded-[18px] bg-[linear-gradient(135deg,#F7D90F,#F99621)] p-[3px] shadow-[0_18px_40px_rgba(77,38,0,0.18)]">
            {/* Compact on purpose (Figma stacks each row ~120px tall): label and detail on the left,
                chip on the right, like the desktop rows. */}
            <div className="flex flex-col gap-[8px] rounded-[15px] bg-white px-[16px] py-[18px]">
              <div className="mb-[4px] flex items-center justify-between gap-[8px]">
                <span className="text-[15px] font-medium leading-[20px] text-[#18181B]">{w.title}</span>
                <span className={`${outlineChip} shrink-0 px-[10px] py-[4px]`}>{w.filter}</span>
              </div>
              {w.rows.map((r, i) => (
                <div
                  key={r.label}
                  className={`ind-row relative flex items-center justify-between gap-[8px] rounded-[8px] px-[12px] py-[10px] ${rowBg(r.flagged)}`}
                  style={vars({ i })}
                >
                  {r.flagged && <Flag />}
                  <span className="flex min-w-0 flex-col gap-[2px]">
                    <span className="text-[12px] font-medium leading-[16px] text-[#18181B]">{r.label}</span>
                    <span className="text-[12px] leading-[16px] text-[#52525B]">{r.detail}</span>
                  </span>
                  <span className="flex shrink-0">
                    <Chip tone={r.tone} i={i}>
                      {r.chip}
                    </Chip>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className={`${card} flex flex-col gap-[12px] px-[21px] py-[25px]`}>
          <p className={statMobile}>{chart.stat}</p>
          <RisingChart c={chart} id="ind-rise-m" />
        </div>
      </div>

      <div className="desk-zoom relative hidden h-[660px] lg:block">
        <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
          <h2 className="absolute left-[90px] top-[72px] text-[48px] font-bold leading-[56px] tracking-[-0.48px] text-[#18181B]">Why it matters</h2>

          <div className={`${card} absolute left-[90px] top-[156px] h-[420px] w-[620px] overflow-hidden`}>
            <p className={statDesk}>{w.stat}</p>
            <svg width="470" height="230" aria-hidden className="absolute left-[56px] top-[170px] opacity-35">
              <rect x="0.5" y="0.5" width="469" height="229" rx="17.5" fill="none" stroke="#3F3F46" strokeDasharray="5 5" />
            </svg>
            <RowsWindow c={w} />
            <Cursor className="ind-cursor absolute left-[360px] top-[300px]" />
          </div>

          <div className={`${card} absolute left-[730px] top-[156px] h-[420px] w-[620px] overflow-hidden`}>
            <p className={statDesk}>{chart.stat}</p>
            {ORBS.map(([x, y, icon, orange], i) => {
              const I = icon === null ? null : chart.orbs[icon];
              return (
                <span
                  key={i}
                  aria-hidden
                  className={`ind-float absolute flex h-[64px] w-[64px] items-center justify-center rounded-full bg-white shadow-[0_6px_14px_rgba(77,38,0,0.1),inset_-2px_-2px_4px_rgba(255,255,255,0.9)] ${orange ? "text-[#E07E0B]" : "text-[#3F3F46]"}`}
                  style={{ left: x, top: y, "--float-dur": `${5 + (i % 4) * 0.7}s`, "--float-delay": `${-0.9 * i}s` } as CSSProperties}
                >
                  {I && <I width={26} height={26} />}
                </span>
              );
            })}
            <div className="absolute left-[160px] top-[168px]">
              <RisingChart c={chart} id="ind-rise-d" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
