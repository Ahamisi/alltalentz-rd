import type { CSSProperties, ReactNode } from "react";
import Play from "../Play";

// Figma: "What you'll gain" (481:4, 1440×785; Mobile 1036:28391, 390×1816). The motion is the frame's own
// timeline: cards spring up in turn, then the hand points, the eyes look around, the feet tap and the star
// twinkles. Keyframes are "it-" in globals.css.

const d = (v: string) => ({ "--d": v }) as CSSProperties;
const INK = "#211D1A";

function Glove() {
  const bone = { fill: "#fff", stroke: INK, strokeWidth: 3.5, strokeLinejoin: "round" as const };
  return (
    <svg
      aria-hidden
      width="290"
      height="170"
      viewBox="0 0 290 170"
      fill="none"
      className="it-point absolute left-[min(50px,calc(100%-288px))] top-[298px]"
    >
      <path
        d="M40 0C40 70 60 120 130 128C160 131 180 128 198 122"
        stroke="#18181B"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M196 104H222C234 104 238 114 238 128C238 144 232 154 218 154H196C186 154 182 144 182 129C182 114 186 104 196 104Z"
        {...bone}
      />
      <path
        d="M214 140H232C242.67 140 242.67 156 232 156H214C203.33 156 203.33 140 214 140Z"
        {...bone}
      />
      <path
        d="M214 126H236C246.67 126 246.67 142 236 142H214C203.33 142 203.33 126 214 126Z"
        {...bone}
      />
      <path d="M215 108H267C279 108 279 126 267 126H215C203 126 203 108 215 108Z" {...bone} />
      <path
        d="M192 107.25C194 97.25 204 91.25 216 95.25C224 98.25 224 107.25 216 109.25L198 111.25C194 111.25 192 109.25 192 107.25Z"
        {...bone}
      />
      <path
        d="M164 105.31C172 101.31 182 101.31 188 103.31L190 153.31C182 157.31 172 157.31 164 153.31Z"
        {...bone}
      />
      <path d="M174 106V152M181 106V152" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function Face() {
  return (
    <svg
      aria-hidden
      width="110"
      height="100"
      viewBox="0 -10 110 100"
      fill="none"
      className="absolute right-[30px] top-[18px]"
    >
      <path
        d="M4 1.49C18 -6.51 34 -6.51 48 -0.51M60 -2.51C74 -8.51 92 -6.51 104 1.49"
        stroke={INK}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="28" cy="30" r="18" stroke={INK} strokeWidth="4" />
      <circle cx="78" cy="30" r="18" stroke={INK} strokeWidth="4" />
      <g className="it-look" fill={INK}>
        <circle cx="36" cy="30" r="6" />
        <circle cx="86" cy="30" r="6" />
      </g>
      <ellipse cx="53" cy="74" rx="7" ry="8" fill={INK} />
    </svg>
  );
}

// The right leg, drawn from the middle line; the left one is its mirror image.
function Leg() {
  return (
    <>
      <path d="M44 0C46 28 54 48 70 70" strokeWidth="7" />
      <g transform="translate(46 64)">
        <path
          d="M38 4C52 0 62 10 62 22C82 22 104 32 104 46C104 56 94 60 78 60H18C6 60 0 52 2 42C4 26 18 10 38 4Z"
          fill="#fff"
          strokeWidth="4.5"
        />
        <path d="M0 50C28 54 74 54 102 48" strokeWidth="4" />
        <path d="M74 26.5C84 24.5 96 28.5 100 38.5" strokeWidth="3.5" />
        <path d="M42 14L56 20M40 23L55 29" strokeWidth="3" />
        <path d="M16 30C18 26 22 24 26 24" strokeWidth="2.5" />
      </g>
    </>
  );
}

function Legs() {
  return (
    <svg
      aria-hidden
      width="310"
      height="149"
      viewBox="-15 0 310 149"
      fill="none"
      stroke="#F99621"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="absolute left-[calc(50%-155px)] top-[302px]"
    >
      <g transform="translate(142 0) scale(-1 1)">
        <g className="it-tap" style={d("1.2s")}>
          <Leg />
        </g>
      </g>
      <g transform="translate(140 0)">
        <g className="it-tap" style={d("1.8s")}>
          <Leg />
        </g>
      </g>
    </svg>
  );
}

const STAR = Array.from({ length: 10 }, (_, i) => {
  const r = i % 2 ? 15.75 : 35;
  const a = (i * Math.PI) / 5;
  return `${(r * Math.sin(a)).toFixed(2)} ${(-r * Math.cos(a)).toFixed(2)}`;
}).join("L");

// Figma has the eyes at the left edge of the star; they are centred here.
function Star() {
  return (
    <svg
      aria-hidden
      width="100"
      height="100"
      viewBox="-50 -50 100 100"
      className="absolute right-[8.5px] top-[1px]"
    >
      <clipPath id="intern-star">
        <path d={`M${STAR}Z`} />
      </clipPath>
      <g className="it-star">
        <path
          d={`M${STAR}Z`}
          transform="rotate(-12)"
          clipPath="url(#intern-star)"
          fill="#fff"
          stroke={INK}
          strokeWidth="8"
        />
      </g>
      <ellipse cx="-6" cy="3" rx="3" ry="4" fill={INK} />
      <ellipse cx="6" cy="1" rx="3" ry="4" fill={INK} />
    </svg>
  );
}

const CARDS: {
  n: string;
  t: string;
  d: string;
  card: string;
  dot: string;
  art: ReactNode;
  pos: string;
}[] = [
  {
    n: "I",
    t: "Real project experience",
    d: "Work on live briefs that make an impact. No busywork, no photocopying; the real thing.",
    card: "bg-[#211D1A] text-white",
    dot: "bg-white text-[#211D1A]",
    art: <Glove />,
    pos: "mb-[166px] lg:left-[101px] lg:top-[295px]",
  },
  {
    n: "II",
    t: "Get Insightful Mentorship",
    d: "Learn directly from experienced teams and see how modern businesses operate, day to day.",
    card: "bg-[#F7D90F] text-[#211D1A]",
    dot: "bg-[#211D1A] text-[#F7D90F]",
    art: <Face />,
    pos: "lg:left-[407px] lg:top-[335px]",
  },
  {
    n: "III",
    t: "Gain Employable Skills",
    d: "Build the practical, professional skills that turn a CV into a callback.",
    card: "bg-white text-[#E8730A] shadow-[inset_0_0_0_1.5px_#E4E4E7]",
    dot: "bg-[#F99621] text-white",
    art: <Legs />,
    pos: "mb-[136px] lg:left-[713px] lg:top-[295px]",
  },
  {
    n: "IV",
    t: "A real head start",
    d: "Leave with confidence, a portfolio, and momentum most graduates spend years chasing.",
    card: "bg-[#F99621] text-white",
    dot: "bg-white text-[#211D1A]",
    art: <Star />,
    pos: "lg:left-[1019px] lg:top-[335px]",
  },
];

export default function Gain() {
  return (
    <section aria-labelledby="intern-gain" className="overflow-hidden bg-white">
      <div className="desk-zoom relative px-[24px] py-[48px] lg:h-[785px] lg:text-center lg:px-0 lg:py-[96px]">
        <p className="max-lg:mx-auto max-lg:max-w-[342px] text-[14px] font-medium uppercase leading-[18px] tracking-[0.14em] text-[#A65A08] lg:leading-[20px]">
          What you’ll gain
        </p>
        <h2
          id="intern-gain"
          className="max-lg:mx-auto max-lg:max-w-[342px] mt-[16px] font-serif text-[46px] italic leading-[60px] tracking-[-0.02em] text-[#18181B] lg:mt-[8px] lg:text-[76px] lg:leading-[99px]"
        >
          More than an internship
        </h2>
        <div className="mx-auto mt-[16px] flex max-w-[342px] flex-col gap-[16px] text-left lg:absolute lg:inset-y-0 lg:left-1/2 lg:m-0 lg:block lg:w-[1440px] lg:max-w-none lg:-translate-x-1/2">
          {CARDS.map((c, i) => (
            <Play key={c.n} amount={0.3} className={`lg:absolute lg:w-[320px] ${c.pos}`}>
              <article
                style={d(`${0.1 + i * 0.15}s`)}
                className={`it-pop relative flex h-[300px] flex-col justify-end gap-[10px] rounded-[22px] px-[22px] pb-[24px] ${c.card}`}
              >
                {c.art}
                <span
                  aria-hidden
                  className={`absolute left-[22px] top-[22px] flex h-[38px] w-[38px] items-center justify-center rounded-full font-serif text-[18px] italic leading-[23px] ${c.dot}`}
                >
                  {c.n}
                </span>
                <h3 className="relative text-[18px] font-bold leading-[24px] lg:text-[24px] lg:leading-[32px]">
                  {c.t}
                </h3>
                <p className="relative max-w-[264px] text-[14px] leading-[20px] opacity-[0.85]">
                  {c.d}
                </p>
              </article>
            </Play>
          ))}
        </div>
      </div>
    </section>
  );
}
