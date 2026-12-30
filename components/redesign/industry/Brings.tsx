import type { CSSProperties } from "react";
import { GradientPill, Star, Tick, WaxSeal } from "./parts";
import PlayWhenVisible from "./PlayWhenVisible";

// The two labels that differ between industries (e.g. "Verified · HIPAA-compliant", "Cost-efficient").
type BringsContent = { certified: string; costLabel: string };

// Figma: What All Talentz brings — Desktop (274:2534) 1440×720, Mobile (1031:23878) 390×1289.
// Three 400×400 cards; on mobile they are the same cards at 342 (0.855).
// Each card plays an 8s loop (globals.css, "Brings"): Certified stamps its seals and the cursor clicks
// the verified pill; Fast draws its timeline from the orb to the three steps; Cost Efficient grows
// both bars, then shrinks the All Talentz one to a quarter. Reduced motion shows the Figma state.

const MOBILE_SCALE = 342 / 400;

const cardBase = "relative h-[400px] w-[400px] overflow-hidden rounded-[24px] bg-[#FAFAFA] shadow-[inset_0_0_0_1px_#F4F4F5]";
const label = "absolute left-[28px] top-[344px] text-[20px] font-semibold leading-[28px] text-[#18181B]";
const vars = (v: Record<string, number | string>) => Object.fromEntries(Object.entries(v).map(([k, n]) => [`--${k}`, n])) as CSSProperties;
const wash = (a: string, b: string) => `linear-gradient(180deg, ${a} 0%, ${b} 55%, rgba(250,250,250,0) 100%)`;

function Certified({ pill }: { pill: string }) {
  return (
    <div className={cardBase}>
      <span aria-hidden className="absolute inset-x-0 top-0 h-[300px]" style={{ background: wash("#FDE68A", "rgba(255,197,138,0.85)") }} />
      <div className="ind-stamp absolute left-[78px] top-[52px] h-[136.4px] w-[136.4px]" style={vars({ i: 0 })}>
        <WaxSeal k="iso" size={136.4} rot={8} alt="ISO 27001 certified" />
      </div>
      <div className="ind-stamp absolute left-[196px] top-[64px] h-[136.4px] w-[136.4px]" style={vars({ i: 1 })}>
        <WaxSeal k="soc" size={136.4} rot={-7} alt="SOC 2 Type 2 audited" />
      </div>
      <GradientPill className="ind-b-pill absolute left-[87.3px] top-[228px] h-[36.4px] gap-[6px] pl-[12px] pr-[14px]">
        <span className="ind-b-check flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#0B7F48]">
          <Tick w={8} h={6.5} color="#fff" stroke={1.8} />
        </span>
        <span className="text-[14px] font-medium leading-[20px] text-[#18181B]">{pill}</span>
      </GradientPill>
      <svg width="20" height="24" viewBox="0 0 20 24" fill="none" aria-hidden className="ind-b-cursor absolute left-[230px] top-[262px] overflow-visible">
        <path d="M0 0L6 24L10 14L20 10L0 0Z" fill="#18181B" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <h3 className={label}>Certified</h3>
    </div>
  );
}

const softPill = "ind-b-step absolute flex h-[34px] items-center gap-[6px] rounded-full bg-white/70 pl-[12px] pr-[14px] opacity-75 shadow-[0_6px_14px_rgba(102,51,0,0.12)]";
// Timeline from the orb: trunk, then the spine both ways, then the three branches.
const SEGMENTS = ["M0 46L60 46", "M60 46L60 0", "M60 46L60 92", "M60 0L90 0", "M60 46L90 46", "M60 92L90 92"];
const SEG_STEP = [0, 1, 1, 2, 2, 2];

function Fast() {
  return (
    <div className={cardBase}>
      <span aria-hidden className="absolute inset-x-0 top-0 h-[300px]" style={{ background: wash("#FFB27A", "rgba(255,214,176,0.85)") }} />
      <span aria-hidden className="absolute left-[36px] top-[104px] h-[92px] w-[92px] rounded-full bg-white/35 shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.8)]" />
      {[0, 1].map((i) => (
        <span
          key={i}
          aria-hidden
          className="ind-ripple absolute left-[36px] top-[104px] h-[92px] w-[92px] rounded-full shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.9)]"
          style={vars({ i })}
        />
      ))}
      <span
        aria-hidden
        className="absolute left-[47px] top-[115px] h-[70px] w-[70px] rounded-full bg-[radial-gradient(closest-side,#FFF4D6_0%,#FFB45A_50%,#F2701E_100%)] shadow-[0_6px_20px_rgba(255,128,26,0.45)]"
      />
      <svg width="90" height="92" viewBox="0 0 90 92" fill="none" aria-hidden className="absolute left-[128px] top-[104px] overflow-visible">
        {SEGMENTS.map((d, i) => (
          <path key={d} className="ind-b-seg" pathLength={1} d={d} stroke="#fff" strokeOpacity="0.9" strokeWidth="1.5" style={vars({ i: SEG_STEP[i] })} />
        ))}
      </svg>
      <span className={`${softPill} left-[222px] top-[87px]`} style={vars({ i: 0, o: 0.75 })}>
        <span className="h-[12px] w-[12px] rounded-full bg-[#E4E4E7]" />
        <span className="text-[14px] font-medium leading-[20px] text-[#18181B]">Brief · Day 0</span>
      </span>
      <GradientPill className="ind-b-step ind-b-step-hl absolute left-[222px] top-[131.8px] h-[36.4px] gap-[6px] pl-[12px] pr-[14px]" style={vars({ i: 1, o: 1 })}>
        <span className="ind-ping h-[12px] w-[12px] rounded-full bg-[#0B7F48]" />
        <span className="text-[14px] font-medium leading-[20px] text-[#18181B]">Shortlist · 48 h</span>
      </GradientPill>
      <span className={`${softPill} left-[222px] top-[179px]`} style={vars({ i: 2, o: 0.75 })}>
        <span className="h-[12px] w-[12px] rounded-full bg-[#E4E4E7]" />
        <span className="text-[14px] font-medium leading-[20px] text-[#18181B]">Working · Day 7</span>
      </span>
      <h3 className={label}>Fast</h3>
    </div>
  );
}

const SPARKS = [
  [60, 60],
  [330, 80],
  [90, 210],
  [320, 200],
] as const;

function CostEfficient({ label: text }: { label: string }) {
  return (
    <div className={cardBase}>
      <span aria-hidden className="absolute inset-x-0 top-0 h-[300px]" style={{ background: wash("#FFD9A8", "rgba(255,233,207,0.85)") }} />
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[300px] [background-image:linear-gradient(90deg,rgba(255,255,255,0.45)_1px,transparent_1px),linear-gradient(180deg,rgba(255,255,255,0.45)_1px,transparent_1px)] [background-size:48px_48px]"
      />
      {SPARKS.map(([x, y], i) => (
        <span key={`${x}-${y}`} className="ind-twinkle absolute flex" style={{ left: x, top: y, ...vars({ i }) }}>
          <Star size={12} color="#fff" />
        </span>
      ))}
      <span aria-hidden className="ind-float absolute left-[130px] top-[72px] h-[90px] w-[140px] rounded-[16px] bg-white/55" style={vars({ "float-dur": "6s", "float-delay": "-2s" })} />
      <span aria-hidden className="ind-float absolute left-[120px] top-[84px] h-[100px] w-[160px] rounded-[16px] bg-white/80" style={vars({ "float-dur": "6s", "float-delay": "-1s" })} />
      <div className="absolute left-[110px] top-[100px] h-[116px] w-[180px] rounded-[22px] bg-white shadow-[0_14px_30px_rgba(102,51,0,0.14)]">
        <span className="absolute left-[18px] top-[20px] text-[12px] leading-[16px] text-[#52525B]">Local hire</span>
        <span className="ind-bar-local absolute left-[18px] top-[40px] h-[8px] w-[144px] rounded-[4px] bg-[#E4E4E7]" />
        <span className="absolute left-[18px] top-[62px] text-[12px] leading-[16px] text-[#A65A08]">All Talentz</span>
        {/* The loop grows it to match the local bar, then shrinks it to Figma's 36 (a quarter). */}
        <span className="ind-bar-us absolute left-[18px] top-[82px] h-[8px] w-[36px] rounded-[4px] bg-[#F99621]" />
      </div>
      <GradientPill className="ind-b-save absolute left-[116.3px] top-[236px] h-[36.4px] pl-[12px] pr-[14px]">
        <span className="text-[14px] font-medium leading-[20px] text-[#18181B]">Up to 75% lower cost</span>
      </GradientPill>
      <h3 className={label}>{text}</h3>
    </div>
  );
}

function Cards({ certified, costLabel }: BringsContent) {
  return [<Certified key="c" pill={certified} />, <Fast key="f" />, <CostEfficient key="e" label={costLabel} />];
}

export default function Brings({ c }: { c: BringsContent }) {
  const eyebrow = "bg-[linear-gradient(90deg,#E8B400,#F2701E)] bg-clip-text text-[12px] font-semibold uppercase leading-[16px] tracking-[0.48px] text-transparent";
  return (
    <section aria-labelledby="brings-title" className="relative bg-white">
      <PlayWhenVisible />
      <div className="flex flex-col gap-[16px] px-[24px] py-[48px] lg:hidden">
        <p className={`${eyebrow} self-start leading-[15px]`}>Core strengths</p>
        <h2 id="brings-title" className="text-center text-[35px] font-bold leading-[44px] tracking-[-0.35px] text-[#18181B]">
          What All Talentz Brings
        </h2>
        {Cards(c).map((c) => (
          <div key={c.key} className="relative mx-auto h-[342px] w-[342px]">
            <div className="absolute left-0 top-0 origin-top-left" style={{ transform: `scale(${MOBILE_SCALE})` }}>
              {c}
            </div>
          </div>
        ))}
      </div>

      <div className="desk-zoom relative hidden h-[720px] lg:block">
        <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
          <p className={`${eyebrow} absolute inset-x-0 top-[88px] mx-auto w-fit`}>Core strengths</p>
          <h2 className="absolute inset-x-0 top-[112px] text-center text-[48px] font-bold leading-[56px] tracking-[-0.48px] text-[#18181B]">
            What All Talentz Brings
          </h2>
          {Cards(c).map((c, i) => (
            <div key={c.key} className="absolute top-[220px]" style={{ left: 96 + 424 * i }}>
              {c}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
