"use client";

import { motion, MotionConfig } from "framer-motion";
import { Medal } from "../agency/Certifications";

// Figma: Company › "Restoring Excellence · Certifications" (1440×990; Mobile 390×908). The same gold
// medals as the Agency page (symbols 326:2/36/70/104) on a dark glass panel.

const AWARDS = [
  { k: "iso", label: "ISO 27001" },
  { k: "soc", label: "SOC 2 TYPE II" },
  { k: "gptw", label: "GREAT PLACE TO WORK" },
  { k: "hipaa", label: "HIPAA COMPLIANT" },
];

const BG = "linear-gradient(163deg, #121212 8%, #1C140E 50%, #3A210C 92%)";
// 2px dots, 40px apart, staggered: (20, 20) and (60, 60) in an 80px tile.
const DOTS = {
  backgroundImage:
    "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1.5px), radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1.5px)",
  backgroundSize: "80px 80px",
  backgroundPosition: "-19px -19px, 21px 21px",
};
const HEADING_FILL = {
  backgroundImage: "linear-gradient(90deg, #FFFFFF 0%, #FFE2BC 60%, #F99621 100%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
} as const;
const PANEL =
  "rounded-[32px] border border-white/[0.12] bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-[30px]";

function Award({ k, label, i, mobile }: { k: string; label: string; i: number; mobile?: boolean }) {
  return (
    <motion.figure
      className={`flex flex-col items-center ${mobile ? "w-[153px] gap-[8px]" : "w-[240px] gap-[10px]"}`}
      initial={{ opacity: 0, scale: 1.25, y: -12 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ type: "spring", stiffness: 260, damping: 16, delay: i * 0.15 }}
    >
      <div className={mobile ? "h-[204px] w-[153px]" : "h-[320px] w-[240px]"}>
        <div
          className="origin-top-left transition-transform duration-300 ease-out hover:-translate-y-[6px] hover:rotate-[-3deg] motion-reduce:transition-none"
          style={mobile ? { transform: "scale(0.6375)" } : undefined}
        >
          <Medal k={k} />
        </div>
      </div>
      <figcaption
        className={`text-center font-medium uppercase tracking-[0.08em] text-[#F7D774] ${mobile ? "text-[11px] leading-[16px]" : "text-[14px] leading-[20px]"}`}
      >
        {label}
      </figcaption>
    </motion.figure>
  );
}

export default function Standard() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="co-standard"
        className="relative overflow-hidden"
        style={{ background: BG }}
      >
        <div aria-hidden className="absolute inset-0" style={DOTS} />

        <div className="relative flex flex-col gap-[16px] px-[24px] py-[48px] lg:hidden">
          <span
            aria-hidden
            className="absolute -left-[120px] -top-[80px] h-[360px] w-[420px] rounded-full bg-[#F99621] opacity-[0.22] blur-[120px]"
          />
          <span
            aria-hidden
            className="absolute -right-[80px] bottom-[60px] h-[360px] w-[420px] rounded-full bg-[#F99621] opacity-[0.2] blur-[120px]"
          />
          <p className="relative text-center text-[14px] font-medium leading-[18px] text-[#F99621]">
            Our standard
          </p>
          <h2 className="relative text-center text-[34px] font-bold leading-[43px] tracking-[-0.68px]">
            <span style={HEADING_FILL}>Restoring Excellence Globally</span>
          </h2>
          <p className="relative text-center text-[18px] leading-[23px] text-white/70">
            We connect skilled talent to the businesses that need them, and we do it right.
          </p>
          <div
            className={`relative flex flex-col items-center gap-[20px] px-[12px] py-[28px] ${PANEL} rounded-[24px]`}
          >
            <h3 className="text-center text-[26px] font-semibold leading-[33px] tracking-[-0.26px] text-white">
              Certifications
            </h3>
            <div className="grid grid-cols-2 gap-x-[12px] gap-y-[24px]">
              {AWARDS.map((a, i) => (
                <Award key={a.k} {...a} i={i} mobile />
              ))}
            </div>
          </div>
        </div>

        <div className="desk-zoom relative hidden h-[990px] lg:block">
          <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
            <span
              aria-hidden
              className="absolute -left-[200px] -top-[120px] h-[520px] w-[700px] rounded-full bg-[#F99621] opacity-[0.22] blur-[180px]"
            />
            <span
              aria-hidden
              className="absolute left-[980px] top-[60px] h-[420px] w-[560px] rounded-full bg-[#F7D90F] opacity-[0.12] blur-[180px]"
            />
            <span
              aria-hidden
              className="absolute left-[300px] top-[760px] h-[420px] w-[900px] rounded-full bg-[#F99621] opacity-[0.2] blur-[180px]"
            />
            <p className="absolute inset-x-0 top-[120px] text-center text-[14px] font-medium leading-[20px] text-[#F99621]">
              Our standard
            </p>
            <h2
              id="co-standard"
              className="absolute inset-x-0 top-[154px] text-center text-[56px] font-bold leading-[64px] tracking-[-1.12px]"
            >
              <span style={HEADING_FILL}>Restoring Excellence Globally</span>
            </h2>
            <p className="absolute inset-x-0 top-[236px] text-center text-[18px] leading-[28px] text-white/70">
              We connect skilled talent to the businesses that need them, and we do it right.
            </p>
            <div className={`absolute left-[116px] top-[336px] h-[534px] w-[1208px] ${PANEL}`}>
              <h3 className="absolute inset-x-0 top-[48px] text-center text-[32px] font-semibold leading-[40px] tracking-[-0.32px] text-white">
                Certifications
              </h3>
              <div className="absolute left-[64px] top-[132px] flex gap-[40px]">
                {AWARDS.map((a, i) => (
                  <Award key={a.k} {...a} i={i} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
