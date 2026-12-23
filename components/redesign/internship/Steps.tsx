import type { CSSProperties, ReactNode } from "react";
import Play from "../Play";
import Icon, { type IconName } from "../Icon";

// Figma: "How to apply" (490:2, 1440×856; Mobile 1036:29250, 390×1480, where the cards are the same at 0.89).
// The motion is the frame's own timeline; keyframes are "it-" in globals.css.

const vars = (v: Record<string, string>) => v as CSSProperties;

const TILES = [
  { l: "Full name", v: "Maria Santos", c: "#F99621" },
  { l: "Field of study", v: "Economics", c: "#F7D90F" },
  { l: "Team", v: "Marketing", c: "#FFB27A" },
  { l: "Status", v: "In review", c: "#5C534C" },
];
// Start angle and length in degrees.
const ARCS: [number, number, string][] = [
  [-90, 77.35, "#F99621"],
  [-8.64, 64.74, "#FFB27A"],
  [60.12, 50.42, "#F7D90F"],
  [114.55, 151.26, "#3D352F"],
];

function Form() {
  return (
    <>
      {TILES.map((t, i) => (
        <div
          key={t.l}
          className="it-tile absolute h-[72px] w-[162px] rounded-[14px] bg-[#1E1813] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
          style={{
            left: i % 2 ? 186 : 12,
            top: i > 1 ? 214 : 132,
            ...vars({ "--n": `it-tile-${i}` }),
          }}
        >
          <span
            className="absolute left-[14px] top-[17px] h-[8px] w-[8px] rounded-full"
            style={{ background: t.c }}
          />
          <p className="absolute left-[28px] top-[14px] text-[11px] font-medium leading-[14px] text-white/[0.55]">
            {t.l}
          </p>
          <p className="absolute left-[14px] top-[36px] text-[17px] font-semibold leading-[22px] text-white">
            {t.v}
          </p>
        </div>
      ))}
      <div className="it-ring absolute left-[95px] top-[-38px] h-[170px] w-[170px] text-center [filter:drop-shadow(0_12px_15px_rgba(0,0,0,0.5))]">
        <svg
          width="170"
          height="170"
          viewBox="-85 -85 170 170"
          fill="none"
          className="absolute inset-0"
        >
          <defs>
            <radialGradient id="intern-halo">
              <stop stopColor="#F99621" stopOpacity="0.35" />
              <stop offset="0.6" stopColor="#F7D90F" stopOpacity="0.08" />
              <stop offset="1" stopColor="#F7D90F" stopOpacity="0" />
            </radialGradient>
          </defs>
          {ARCS.map(([a, len, c]) => (
            <circle
              key={c}
              r="73.95"
              stroke={c}
              strokeWidth="22.1"
              pathLength="360"
              strokeDasharray={`${len} 360`}
              transform={`rotate(${a})`}
            />
          ))}
          <circle r="58.5" fill="#17110C" stroke="#fff" strokeOpacity="0.1" />
          <circle r="49" fill="url(#intern-halo)" />
        </svg>
        <p className="absolute inset-x-0 top-[56px] text-[30px] font-semibold leading-[39px] text-white">
          1/3
        </p>
        <p className="absolute inset-x-0 top-[94px] text-[11px] font-medium leading-[14px] text-white/60">
          Steps done
        </p>
      </div>
    </>
  );
}

const FILE: { x: number; icon: IconName; l: string; v: string }[] = [
  { x: 18, icon: "file", l: "Size", v: "240 KB" },
  { x: 130, icon: "codeFile", l: "Type", v: "PDF" },
  { x: 242, icon: "clock", l: "Time", v: "0:04s" },
];

function Upload() {
  return (
    <>
      <Icon name="fileText" size={20} className="absolute left-[18px] top-[20px] text-white" />
      <p className="absolute left-[46px] top-[16px] text-[14px] font-semibold leading-[18px] text-white">
        Uploading resume
      </p>
      <p className="absolute left-[46px] top-[35px] text-[11px] leading-[14px] text-white/50">
        Maria_Santos_CV.pdf
      </p>
      <p className="absolute right-[20px] top-[20px] text-[13px] font-medium leading-[17px] text-white/80">
        0:04s
      </p>
      <span className="absolute left-[18px] top-[85px] h-[2px] w-[324px] bg-white/[0.08]" />
      <p className="it-pill absolute left-[110px] top-[72px] h-[28px] w-[140px] rounded-full bg-[#F99621] text-center text-[11px] font-semibold leading-[28px] text-[#17110C]">
        Resume uploaded
      </p>
      <p className="it-count absolute left-[18px] top-[132px] text-[56px] font-semibold leading-[73px] tracking-[-0.03em] text-white">
        100
      </p>
      <p className="absolute left-[119px] top-[142px] text-[20px] font-semibold leading-[26px] text-[#F99621]">
        %
      </p>
      <p className="absolute left-[20px] top-[198px] text-[12px] leading-[16px] text-white/[0.55]">
        Uploaded
      </p>
      <svg
        width="134"
        height="72"
        viewBox="-1 -1 134 72"
        fill="none"
        className="it-chart absolute left-[195px] top-[135px]"
      >
        <linearGradient id="intern-chart" x2="0" y2="1">
          <stop stopColor="#F99621" stopOpacity="0.55" />
          <stop offset="1" stopColor="#F99621" stopOpacity="0" />
        </linearGradient>
        <path
          d="M0 70L34 22L52 46L96 0L132 70Z"
          fill="url(#intern-chart)"
          stroke="#F99621"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
      <span className="absolute left-[18px] top-[232px] h-px w-[324px] bg-white/[0.08]" />
      {FILE.map((f) => (
        <div key={f.l} className="absolute top-[249px]" style={{ left: f.x }}>
          <p className="flex items-center gap-[6px] text-[11px] leading-[14px] text-white/[0.55]">
            <Icon name={f.icon} size={14} className="text-white" />
            {f.l}
          </p>
          <p className="mt-[5px] text-[15px] font-semibold leading-[20px] text-white">{f.v}</p>
        </div>
      ))}
    </>
  );
}

// x, y (from the visual), angle, scale, blur, colour, drift, speed, delay
const FIGURES: [number, number, number, number, number, string, number, number, number][] = [
  [6, 116, -8, 1, 5.5, "#F99621", -12, 2, 1],
  [144, -6, 6, 0.7, 4.5, "#F7D90F", 12, 2.5, 1.5],
  [250, 138, 14, 1.05, 5.5, "#FFB27A", -12, 3, 2],
];

function Touch() {
  return (
    <>
      <svg width="360" height="300" viewBox="0 0 360 300" fill="none" className="absolute inset-0">
        <radialGradient id="intern-core">
          <stop stopColor="#fff" stopOpacity="0.18" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <g stroke="#fff">
          <circle cx="180" cy="150" r="110" strokeOpacity="0.1" />
          <circle cx="180" cy="150" r="81" strokeOpacity="0.1" />
          <path d="M80 150H146M214 150H280" strokeOpacity="0.25" strokeDasharray="3 4" />
        </g>
        <circle cx="180" cy="150" r="70" fill="url(#intern-core)" />
      </svg>
      <span className="it-core absolute left-[148px] top-[118px] h-[64px] w-[64px] rounded-full bg-[#2A221C] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.25)]" />
      <Icon name="letter" size={28} className="absolute left-[166px] top-[136px] text-white" />
      {(["user", "check"] as const).map((n, i) => (
        <span
          key={n}
          style={{ left: i ? 282 : 48 }}
          className="absolute top-[135px] flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#17110C] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.35)]"
        >
          <Icon name={n} size={16} />
        </span>
      ))}
      {FIGURES.map(([x, y, r, s, blur, c, dx, t, delay]) => (
        <span
          key={c}
          className="it-drift absolute"
          style={{
            left: x,
            top: y,
            ...vars({ "--x": `${dx}px`, "--t": `${t}s`, "--d": `${delay}s` }),
          }}
        >
          <svg
            width={110 * s}
            height={120 * s}
            viewBox="0 0 110 120"
            fill="none"
            overflow="visible"
            className="origin-top-left opacity-[0.92]"
            style={{ transform: `rotate(${r}deg)`, filter: `blur(${blur}px)` }}
          >
            <path
              d="M26 0L18 32M0 10L24 4L46 18M18 32L0 62M18 32L38 52L46 72"
              stroke={c}
              strokeWidth="15"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="58" cy="16" r="12" fill={c} />
          </svg>
        </span>
      ))}
    </>
  );
}

const STEPS: { t: string; d: string; icon: IconName; Art: () => ReactNode }[] = [
  {
    t: "Complete the form",
    d: "Tell us who you are, what you studied, and the team you want to grow with.",
    icon: "document",
    Art: Form,
  },
  {
    t: "Submit your resume",
    d: "Attach your CV so we can get to know your background and experience.",
    icon: "plane",
    Art: Upload,
  },
  {
    t: "We’ll be in touch",
    d: "Shortlisted applicants will be contacted with the next steps. Keep an eye on your inbox.",
    icon: "check",
    Art: Touch,
  },
];

export default function Steps() {
  return (
    <section aria-labelledby="intern-steps" className="relative overflow-hidden bg-[#17110C]">
      <div className="desk-zoom relative px-[24px] py-[48px] lg:px-0 lg:pb-[110px] lg:pt-[112px]">
        <span
          aria-hidden
          className="absolute left-1/2 top-[-260px] h-[420px] w-[600px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(249,150,33,0.22),rgba(249,150,33,0))]"
        />
        <div className="relative text-center">
          <p className="text-[14px] font-medium uppercase leading-[18px] tracking-[0.14em] text-[#F99621]">
            How to apply
          </p>
          <h2
            id="intern-steps"
            className="mt-[16px] text-[35px] font-semibold leading-[46px] tracking-[-0.02em] text-white lg:mt-[14px] lg:text-[48px] lg:leading-[62px]"
          >
            Three simple steps
          </h2>
        </div>
        <ol className="relative mt-[16px] flex flex-col items-center gap-[16px] lg:mt-[70px] lg:flex-row lg:justify-center lg:gap-[24px]">
          {STEPS.map(({ t, d, icon, Art }, i) => (
            <li key={t}>
              <Play amount={0.3}>
                <div
                  className="gt-in relative h-[470px] w-[384px] rounded-[24px] bg-[#1E1813] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] max-lg:[zoom:0.8906] max-[389px]:[zoom:0.8125] max-[359px]:[zoom:0.708]"
                  style={vars({ "--d": `${0.1 + i * 0.15}s`, "--y": "40px" })}
                >
                  <div
                    aria-hidden
                    className="absolute left-[12px] top-[12px] h-[300px] w-[360px] rounded-[18px] bg-[#120D09] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
                  >
                    <Art />
                  </div>
                  <p className="absolute left-[24px] top-[334px] flex items-center gap-[8px] text-[12px] font-semibold uppercase leading-[18px] tracking-[0.12em] text-[#F99621]">
                    <Icon name={icon} size={18} />
                    Step {i + 1}
                  </p>
                  <h3 className="absolute left-[24px] top-[362px] text-[20px] font-semibold leading-[26px] text-white">
                    {t}
                  </h3>
                  <p className="absolute left-[24px] top-[396px] w-[336px] text-[15px] leading-[22px] text-white/60">
                    {d}
                  </p>
                </div>
              </Play>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
