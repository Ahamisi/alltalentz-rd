import Image from "next/image";
import type { CSSProperties } from "react";

// Figma: Get Talentz · Desktop (454:7637) hero, 1440×900; Mobile (1036:25441) 390×698.
// Motion comes from the frame's timeline (see "Get Talentz hero" in globals.css).

// x, y, rotation, then the timeline: entrance delay, float distance, half period, float delay.
// `m` is the order in the mobile row.
const CARDS = [
  {
    k: "admin",
    l: "Admin",
    x: -120,
    y: 560,
    w: 220,
    h: 260,
    rot: -6,
    d: 1,
    f: -12,
    p: 3.1,
    fd: 3.7,
    m: 3,
  },
  {
    k: "ar",
    l: "AR Specialist",
    x: 70,
    y: 450,
    w: 250,
    h: 290,
    rot: -8,
    d: 0.8,
    f: -12,
    p: 2.5,
    fd: 2.9,
    m: 1,
  },
  {
    k: "finance",
    l: "Finance",
    x: 330,
    y: 640,
    w: 240,
    h: 320,
    rot: 0,
    d: 0.6,
    f: -12,
    p: 2.8,
    fd: 2.1,
    m: 6,
  },
  {
    k: "vacancy",
    l: "Vacancy",
    x: 600,
    y: 560,
    w: 250,
    h: 290,
    rot: 3,
    d: 0.5,
    f: -8,
    p: 2.5,
    fd: 1.7,
    m: 4,
  },
  {
    k: "estimator",
    l: "Estimator",
    x: 880,
    y: 640,
    w: 240,
    h: 320,
    rot: 0,
    d: 0.7,
    f: -8,
    p: 3.1,
    fd: 2.5,
    m: 7,
  },
  {
    k: "tech",
    l: "Tech",
    x: 1120,
    y: 440,
    w: 250,
    h: 290,
    rot: 8,
    d: 0.9,
    f: -8,
    p: 2.8,
    fd: 3.3,
    m: 2,
  },
  {
    k: "reviewer",
    l: "Reviewer",
    x: 1360,
    y: 560,
    w: 220,
    h: 260,
    rot: 6,
    d: 1.1,
    f: -8,
    p: 2.5,
    fd: 4.1,
    m: 5,
  },
];
type Card = (typeof CARDS)[number];

const vars = (v: Record<string, string>) => v as CSSProperties;
const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A65A08]";

function Tag({ c, className }: { c: Card; className: string }) {
  const vacant = c.k === "vacancy";
  return (
    <span
      className={`absolute left-1/2 flex h-[30px] -translate-x-1/2 items-center gap-[6px] whitespace-nowrap rounded-full pl-[10px] pr-[14px] text-[12px] font-medium leading-[16px] ${vacant ? "bg-[#F99621] text-[#09090B]" : "bg-white/[0.85] text-[#18181B] backdrop-blur-[6px]"} ${className}`}
    >
      <span
        className={`h-[8px] w-[8px] rounded-full ${vacant ? "bg-[#09090B]" : "bg-[#0B7F48]"}`}
      />
      {c.l}
    </span>
  );
}

function RoleCard({ c }: { c: Card }) {
  if (c.k === "vacancy")
    return (
      <a
        href="#request"
        aria-label="Your next hire: request talent"
        className={`relative block h-full w-full rounded-[32px] bg-white/[0.55] backdrop-blur-[10px] transition-colors duration-200 hover:bg-white/80 ${FOCUS}`}
      >
        <svg aria-hidden className="absolute inset-0 h-full w-full" fill="none">
          <rect
            x="1"
            y="1"
            width={c.w - 2}
            height={c.h - 2}
            rx="31"
            stroke="#F99621"
            strokeWidth="2"
            strokeDasharray="8 6"
          />
        </svg>
        <span className="gt-pulse absolute left-1/2 top-[85px] -ml-[32px] flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#F99621] text-[#09090B]">
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
            <path d="M10 1.5V18.5M1.5 10H18.5" stroke="currentColor" strokeWidth="3" />
          </svg>
        </span>
        <span className="absolute inset-x-0 top-[165px] text-center text-[14px] font-medium leading-[20px] text-[#52525B]">
          Your next hire
        </span>
        <Tag c={c} className="top-[240px]" />
      </a>
    );
  const round = c.h === 320;
  return (
    <div
      className={`relative h-full w-full overflow-hidden shadow-[0_20px_40px_rgba(128,64,0,0.18)] ${round ? "rounded-[120px]" : "rounded-[32px]"}`}
    >
      <Image
        src={`/redesign/get-talentz/${c.k}.webp`}
        alt=""
        fill
        priority
        sizes="250px"
        className="object-cover"
      />
      <span className="absolute inset-0 rounded-[inherit] border-[4px] border-white/90" />
      <Tag c={c} className={round ? "bottom-[84px]" : "bottom-[20px]"} />
    </div>
  );
}

export default function Hero() {
  return (
    <section
      aria-labelledby="get-heading"
      className="relative overflow-hidden bg-[linear-gradient(#FFF1E2,#FFEEDB)]"
    >
      <div className="desk-zoom relative pb-[48px] pt-[48px] lg:h-[900px] lg:py-0">
        <div
          aria-hidden
          className="absolute inset-y-0 left-1/2 hidden w-[1440px] -translate-x-1/2 lg:block"
        >
          <span className="absolute left-[-200px] top-[-100px] h-[500px] w-[700px] rounded-full bg-[#F99621]/25 blur-[80px]" />
          <span className="absolute left-[900px] top-[-80px] h-[420px] w-[600px] rounded-full bg-[#F7D90F]/25 blur-[80px]" />
          <span className="absolute left-[300px] top-[520px] h-[400px] w-[900px] rounded-full bg-[#FF8A5C]/20 blur-[80px]" />
        </div>

        <div className="relative z-10 flex flex-col items-center px-[24px] text-center lg:px-0 lg:pt-[150px]">
          <h1
            id="get-heading"
            style={vars({ "--d": "0.1s" })}
            className="gt-in text-[38px] font-semibold leading-[48px] tracking-[-1.14px] text-[#18181B] lg:text-[64px] lg:leading-[70px] lg:tracking-[-1.92px]"
          >
            Your next{" "}
            <span className="bg-[linear-gradient(90deg,#F08419,#E0640A)] bg-clip-text text-transparent [box-decoration-break:clone]">
              remote professional
            </span>{" "}
            <br className="hidden lg:block" />
            is{" "}
            <span className="bg-[linear-gradient(90deg,#EF8117,#E97512)] bg-clip-text text-transparent">
              7 days
            </span>{" "}
            away.
          </h1>
          <p
            style={vars({ "--d": "0.25s" })}
            className="gt-in mt-[16px] text-[18px] leading-[23px] text-[#52525B] lg:mt-[18px] lg:leading-[28px]"
          >
            No commitment required. We&apos;ll be in touch within 24 business hours.
          </p>
          <div
            style={vars({ "--d": "0.4s" })}
            className="gt-in mt-[16px] flex flex-wrap items-center justify-center gap-x-[22px] gap-y-[12px] text-[14px] font-medium leading-[20px] lg:mt-[28px]"
          >
            <a
              href="#request"
              className={`flex h-[44px] items-center rounded-full bg-[#18181B] px-[22px] text-white shadow-[0_6px_14px_rgba(0,0,0,0.15)] transition-colors duration-200 hover:bg-[#3F3F46] ${FOCUS}`}
            >
              Get Talentz
            </a>
            <a href="#talk" className={`group rounded text-[#18181B] ${FOCUS}`}>
              Prefer to talk first?{" "}
              <span
                aria-hidden
                className="inline-block transition-transform duration-200 group-hover:translate-x-[3px]"
              >
                →
              </span>
            </a>
          </div>
        </div>

        {/* Desktop: the fan of cards, cut off by the section's edge. */}
        <div className="absolute inset-y-0 left-1/2 hidden w-[1440px] -translate-x-1/2 lg:block">
          {CARDS.map((c) => (
            <div
              key={c.k}
              className="gt-in absolute"
              style={{
                left: c.x,
                top: c.y,
                width: c.w,
                height: c.h,
                ...vars({ "--d": `${c.d}s`, "--y": "80px", "--r": "0.9s" }),
              }}
            >
              <div
                className="gt-float h-full w-full"
                style={vars({ "--f": `${c.f}px`, "--p": `${c.p}s`, "--fd": `${c.fd}s` })}
              >
                <div
                  className="h-full w-full origin-top-left"
                  style={{ transform: `rotate(${c.rot}deg)` }}
                >
                  <RoleCard c={c} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: a row to swipe. The padding leaves room for the shadows inside the scroller. */}
        <div
          className="gt-in -mb-[48px] mt-[16px] overflow-x-auto pb-[48px] [scrollbar-width:none] lg:hidden"
          style={vars({ "--d": "0.5s" })}
        >
          <ul className="flex h-[320px] w-max gap-[12px] px-[24px]">
            {[...CARDS]
              .sort((a, b) => a.m - b.m)
              .map((c) => (
                <li key={c.k} className="shrink-0" style={{ width: c.w, height: c.h }}>
                  <RoleCard c={c} />
                </li>
              ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
