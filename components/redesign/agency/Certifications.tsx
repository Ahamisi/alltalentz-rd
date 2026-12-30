"use client";

import { motion, MotionConfig } from "framer-motion";
import Image from "next/image";
import { useId } from "react";

// Figma: Agency › Certifications (1440×666; Mobile 390×656, 2×2). Award symbols 326:2/36/70/104:
// a gold medal (angular-gradient rims, laurel of 22 leaves, crossed red ribbons) holding the seal.
// The medals stamp in one after another on view and lift on hover.

const AWARDS = [
  { k: "iso", label: "ISO 27001" },
  { k: "soc", label: "SOC 2 TYPE II" },
  { k: "gptw", label: "GREAT PLACE TO WORK" },
  { k: "hipaa", label: "HIPAA COMPLIANT" },
];

const GOLD =
  "conic-gradient(from 90deg, #FFF3B0, #C8901E 12%, #FCE38A 25%, #A8701A 40%, #FFEFA6 55%, #B57E1E 70%, #F7D774 85%, #FFF3B0)";
const LEAVES: [number, number, number][] = [
  [148.3, 186.1, 38.4],
  [162.9, 178.7, 26.5],
  [175.8, 168.4, 14.6],
  [186.2, 155.7, 2.8],
  [193.8, 141.2, -9.1],
  [198.2, 125.4, -21],
  [199.3, 109, -32.9],
  [197, 92.7, -44.8],
  [191.3, 77.3, -56.6],
  [182.7, 63.4, -68.5],
  [171.3, 51.5, -80.4],
  [79.2, 196, -38.4],
  [62.7, 185.8, -26.5],
  [48.8, 172.5, -14.6],
  [37.8, 156.5, -2.8],
  [30.4, 138.6, 9.1],
  [26.9, 119.6, 21],
  [27.3, 100.3, 32.9],
  [31.7, 81.5, 44.8],
  [39.9, 63.9, 56.6],
  [51.5, 48.5, 68.5],
  [66, 35.7, 80.4],
];

function Ribbon({ x, rot }: { x: number; rot: number }) {
  const id = useId();
  return (
    <svg
      width="46"
      height="120"
      viewBox="0 0 46 120"
      aria-hidden
      className="absolute top-[180px] origin-top-left"
      style={{ left: x, transform: `rotate(${rot}deg)` }}
    >
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E3242B" />
          <stop offset="0.6" stopColor="#B3121A" />
          <stop offset="1" stopColor="#7A0A10" />
        </linearGradient>
        <clipPath id={`${id}c`}>
          <path d="M0 0H46V120L23 100L0 120Z" />
        </clipPath>
      </defs>
      {/* Inside stroke: draw it 4 wide and clip to the shape. */}
      <path
        d="M0 0H46V120L23 100L0 120Z"
        fill={`url(#${id}g)`}
        stroke="#F7D774"
        strokeWidth="4"
        clipPath={`url(#${id}c)`}
      />
    </svg>
  );
}

// 240×320 medal, drawn as in the Figma symbol.
export function Medal({ k }: { k: string }) {
  const hipaa = k === "hipaa";
  return (
    <div className="relative h-[320px] w-[240px]">
      <Ribbon x={62} rot={-18} />
      <Ribbon x={132} rot={18} />
      <span
        className="absolute left-0 top-0 h-[240px] w-[240px] rounded-full shadow-[0_12px_24px_rgba(0,0,0,0.35),inset_-2px_-2px_3px_rgba(255,255,255,0.7),inset_2px_3px_4px_rgba(89,51,0,0.5)]"
        style={{ background: GOLD }}
      />
      <span className="absolute left-[18px] top-[18px] h-[204px] w-[204px] rounded-full bg-[linear-gradient(135deg,#FFF1A8,#D9A436_50%,#8E5E12)] shadow-[inset_-2px_-3px_5px_rgba(102,64,0,0.6)]" />
      {LEAVES.map(([x, y, r], i) => (
        <span
          key={i}
          className="absolute h-[7px] w-[16px] origin-top-left rounded-full bg-[linear-gradient(135deg,#FFF1A8,#A8701A)]"
          style={{ left: x, top: y, transform: `rotate(${r}deg)` }}
        />
      ))}
      <span
        className="absolute left-[45px] top-[45px] h-[150px] w-[150px] rounded-full"
        style={{ background: GOLD }}
      />
      <span className="absolute left-[52px] top-[52px] h-[136px] w-[136px] rounded-full bg-[radial-gradient(circle,#fff,#F1E8D6)] shadow-[inset_0_2px_6px_rgba(89,51,0,0.35)]" />
      <span
        className={`absolute overflow-hidden ${hipaa ? "left-[55px] top-[55px] h-[130px] w-[130px] rounded-full" : "left-[72px] top-[72px] h-[96px] w-[96px]"}`}
      >
        <Image
          src={`/redesign/certs/${k}.webp`}
          alt=""
          fill
          sizes="130px"
          className={`object-contain ${hipaa ? "p-[4px]" : ""}`}
        />
      </span>
    </div>
  );
}

function Award({ k, label, i, mobile }: { k: string; label: string; i: number; mobile?: boolean }) {
  return (
    <motion.figure
      className="flex flex-col items-center"
      initial={{ opacity: 0, scale: 1.25, y: -12 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ type: "spring", stiffness: 260, damping: 16, delay: i * 0.15 }}
    >
      <div className={mobile ? "h-[208px] w-[156px]" : "h-[320px] w-[240px]"}>
        <div
          className="origin-top-left transition-transform duration-300 ease-out hover:-translate-y-[6px] hover:rotate-[-3deg] motion-reduce:transition-none"
          style={mobile ? { transform: "scale(0.65)" } : undefined}
        >
          <Medal k={k} />
        </div>
      </div>
      <figcaption
        className={`text-center font-medium uppercase tracking-[0.08em] text-[#8E5E12] ${mobile ? "mt-[8px] w-[165px] text-[11px] leading-[16px]" : "mt-[10px] text-[14px] leading-[20px]"}`}
      >
        {label}
      </figcaption>
    </motion.figure>
  );
}

export default function Certifications() {
  return (
    <MotionConfig reducedMotion="user">
      <section aria-labelledby="ag-certs" className="relative overflow-hidden bg-white">
        <div className="relative flex flex-col gap-[28px] px-[24px] py-[48px] lg:hidden">
          <span
            aria-hidden
            className="absolute left-[25px] top-[160px] h-[320px] w-[340px] rounded-full bg-[#F7D774] opacity-[0.18] blur-[160px]"
          />
          <h2 className="relative text-center text-[35px] font-bold leading-[44px] tracking-[-0.35px] text-[#18181B]">
            Certifications
          </h2>
          <div className="relative grid grid-cols-2 gap-x-[12px] gap-y-[24px]">
            {AWARDS.map((a, i) => (
              <Award key={a.k} {...a} i={i} mobile />
            ))}
          </div>
        </div>

        <div className="desk-zoom relative hidden h-[666px] lg:block">
          <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
            <span
              aria-hidden
              className="absolute left-[220px] top-[260px] h-[360px] w-[1000px] rounded-full bg-[#F7D774] opacity-[0.18] blur-[160px]"
            />
            <h2
              id="ag-certs"
              className="absolute inset-x-0 top-[96px] text-center text-[48px] font-bold leading-[56px] tracking-[-0.48px] text-[#18181B]"
            >
              Certifications
            </h2>
            <div className="absolute left-[156px] top-[216px] flex gap-[56px]">
              {AWARDS.map((a, i) => (
                <Award key={a.k} {...a} i={i} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
