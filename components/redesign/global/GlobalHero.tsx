"use client";

import { motion, MotionConfig } from "framer-motion";
import Image from "next/image";

// Figma: Our Global Talentz · Desktop (365:6441) hero, 1440×850; Mobile (1034:25781) "Hero", 390×843.
// Taped-up prints: a back row of portraits and a front row at work. They drop in one by one on load
// and straighten on hover.

type Print = { src: string; alt: string; x: number; y: number; w: number; h: number; r: number };

const WOMAN_TEE = "Smiling professional with curly hair in a white T-shirt";
const MAN_SHIRT = "Professional with a moustache in a patterned shirt";
const WOMAN_BLOUSE = "Professional resting her chin on her hand";
const MAN_BEANIE = "Smiling professional in a yellow beanie";
const WOMAN_RED = "Professional in a red jumper celebrating";
const MAN_PROFILE = "Professional laughing in profile";

// Figma transforms: rotated about the top-left corner.
const BACK: Print[] = [
  { src: "p1", alt: WOMAN_TEE, x: -20, y: 410, w: 250, h: 290, r: 5 },
  { src: "p2", alt: MAN_SHIRT, x: 224, y: 416, w: 250, h: 300, r: -3 },
  { src: "p3", alt: WOMAN_BLOUSE, x: 470, y: 406, w: 280, h: 320, r: 2 },
  { src: "p4", alt: MAN_BEANIE, x: 740, y: 414, w: 260, h: 300, r: -4 },
  { src: "p5", alt: WOMAN_RED, x: 990, y: 402, w: 260, h: 300, r: 3 },
  { src: "p6", alt: MAN_PROFILE, x: 1230, y: 418, w: 250, h: 300, r: -5 },
];
// Repeats outside the 1440 frame, so the row still reaches the edges of wide windows.
const WIDE: Print[] = [
  { src: "p5", alt: "", x: -540, y: 404, w: 260, h: 300, r: 3 },
  { src: "p4", alt: "", x: -292, y: 420, w: 260, h: 300, r: -3 },
  { src: "p3", alt: "", x: 1488, y: 400, w: 260, h: 300, r: 3 },
  { src: "p2", alt: "", x: 1736, y: 420, w: 260, h: 300, r: -4 },
];
const FRONT: Print[] = [
  {
    src: "w1",
    alt: "Two colleagues reviewing files together",
    x: 110,
    y: 610,
    w: 190,
    h: 170,
    r: 6,
  },
  { src: "w3", alt: "Three healthcare workers in scrubs", x: 620, y: 624, w: 160, h: 180, r: 4 },
  {
    src: "w5",
    alt: "Support agent with a headset at two monitors",
    x: 1110,
    y: 610,
    w: 190,
    h: 170,
    r: 5,
  },
  {
    src: "w2",
    alt: "Estimator in a hard hat holding a tablet",
    x: 380,
    y: 646,
    w: 180,
    h: 160,
    r: -5,
  },
  {
    src: "w4",
    alt: "Customer service professional on a headset call",
    x: 860,
    y: 650,
    w: 180,
    h: 150,
    r: -6,
  },
];
// Mobile gallery: [print, height], three to a row.
const MOBILE: [Print, number][] = [
  [BACK[0], 125],
  [BACK[1], 130],
  [BACK[2], 123],
  [BACK[3], 124],
  [BACK[4], 124],
  [BACK[5], 130],
  [FRONT[0], 95],
  [FRONT[2], 95],
  [FRONT[3], 94],
  [FRONT[1], 122],
  [FRONT[4], 88],
];

const SUB = "Every professional we place is vetted, trained, and ready to work.";

function Photo({ p, delay }: { p: Print; delay: number }) {
  return (
    <motion.div
      className="absolute origin-top-left hover:z-10"
      style={{ left: p.x, top: p.y, width: p.w, height: p.h }}
      initial={{ opacity: 0, y: -60, rotate: p.r * 2.5 }}
      animate={{ opacity: 1, y: 0, rotate: p.r }}
      transition={{
        type: "spring",
        stiffness: 140,
        damping: 16,
        delay,
        opacity: { duration: 0.2, delay },
      }}
      whileHover={{ rotate: 0, y: -8, transition: { type: "spring", stiffness: 260, damping: 20 } }}
    >
      <div className="relative h-full w-full rounded-[6px] bg-white shadow-[0_14px_28px_rgba(51,31,13,0.16)]">
        <span className="absolute inset-[7px] overflow-hidden rounded-[3px]">
          <Image
            src={`/redesign/global/${p.src}.webp`}
            alt={p.alt}
            fill
            sizes="280px"
            className="object-cover"
            priority
          />
        </span>
      </div>
    </motion.div>
  );
}

export default function GlobalHero() {
  return (
    <MotionConfig reducedMotion="user">
      <section aria-labelledby="gt-hero" className="relative overflow-hidden bg-[#FAF7F2]">
        <div className="flex flex-col gap-[16px] px-[24px] py-[48px] lg:hidden">
          <h1 className="text-center text-[43px] font-semibold leading-[54px] tracking-[-1.29px] text-[#18181B]">
            The people behind <span className="block text-[#F99621]">your result.</span>
          </h1>
          <p className="text-center text-[18px] leading-[23px] text-[#52525B]">{SUB}</p>
          <div className="mx-auto grid w-full max-w-[341px] grid-cols-3 items-start gap-[10px]">
            {MOBILE.map(([p, h], i) => (
              <motion.span
                key={p.src}
                className="relative block overflow-hidden rounded-[16px]"
                style={{ height: h }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 + i * 0.05 }}
              >
                <Image
                  src={`/redesign/global/${p.src}.webp`}
                  alt={p.alt}
                  fill
                  sizes="107px"
                  className="object-cover"
                  priority={i < 6}
                />
              </motion.span>
            ))}
          </div>
        </div>

        <div className="desk-zoom relative hidden h-[850px] lg:block">
          <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
            <h1
              id="gt-hero"
              className="absolute inset-x-0 top-[150px] text-center text-[72px] font-semibold leading-[78px] tracking-[-2.16px] text-[#18181B]"
            >
              The people behind <span className="block text-[#F99621]">your result.</span>
            </h1>
            <p className="absolute inset-x-0 top-[326px] text-center text-[18px] leading-[28px] text-[#52525B]">
              {SUB}
            </p>
            {WIDE.map((p) => (
              <Photo key={p.x} p={p} delay={0.1} />
            ))}
            {BACK.map((p, i) => (
              <Photo key={p.src} p={p} delay={0.1 + i * 0.08} />
            ))}
            {FRONT.map((p, i) => (
              <Photo key={p.src} p={p} delay={0.65 + i * 0.1} />
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
