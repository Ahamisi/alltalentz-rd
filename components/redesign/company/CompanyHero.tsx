"use client";

import { motion, MotionConfig } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/redesign/routes";

// Figma: Company · Desktop (345:6026) hero, 1440×896; Mobile (1034:25406) "Hero", 390×693 below the 64px header.
// Five photo cards fan out from the middle one on load, then lift on hover.

// [left, top, rotation, stacking] for the five 232×248 cards (Figma transforms, rotated about the top-left).
const CARDS: [number, number, number, number][] = [
  [175.9, 415.4, -8, 1],
  [389.6, 382.4, -4, 3],
  [604, 364, 0, 5],
  [818.9, 366.2, 4, 4],
  [1034.4, 383.1, 8, 2],
];
// Mobile gallery order (3 + 2) as in the frame.
const MOBILE = [2, 3, 4, 1, 5];
const ALT = [
  "Smiling professional in a denim jacket",
  "Smiling professional in a white T-shirt holding a laptop",
  "Professional with long curly hair in a mustard jumper",
  "Smiling professional in a checked shirt typing on a laptop",
  "Smiling professional in a blue shirt and orange scarf",
];

function Actions() {
  return (
    <div className="flex gap-[10px]">
      <Link
        href={ROUTES.contact}
        className="flex h-[44px] items-center rounded-full bg-[#18181B] px-[20px] text-[14px] font-medium leading-[20px] text-white transition-colors hover:bg-[#27272A]"
      >
        Work with us
      </Link>
      <a
        href="#our-story"
        className="flex h-[44px] items-center rounded-full bg-white px-[20px] text-[14px] font-medium leading-[20px] text-[#18181B] shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[0_4px_14px_rgba(0,0,0,0.1)]"
      >
        Our story
      </a>
    </div>
  );
}

const HEADING = "We started with one belief!";
const SUB =
  "Great talent should not cost a fortune, and great businesses should not have to compromise to find it.";

export default function CompanyHero() {
  return (
    <MotionConfig reducedMotion="user">
      <section aria-labelledby="co-hero" className="relative">
        <div className="flex flex-col gap-[16px] px-[24px] py-[48px] lg:hidden">
          <h1 className="text-center text-[53px] font-medium leading-[66px] tracking-[-2.12px] text-[#18181B]">
            {HEADING}
          </h1>
          <p className="text-center text-[18px] leading-[23px] text-[#18181B]">{SUB}</p>
          <Actions />
          <div className="grid h-[238px] w-[342px] grid-cols-[repeat(3,107px)] gap-[10px]">
            {MOBILE.map((n, i) => (
              <motion.span
                key={n}
                className="relative h-[114px] w-[107px] overflow-hidden rounded-[16px]"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 + i * 0.07 }}
              >
                <Image
                  src={`/redesign/company/hero-${n}.webp`}
                  alt={ALT[n - 1]}
                  fill
                  sizes="107px"
                  className="object-cover"
                  priority={i < 3}
                />
              </motion.span>
            ))}
          </div>
        </div>

        <div className="desk-zoom relative hidden h-[896px] lg:block">
          <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
            <h1
              id="co-hero"
              className="absolute left-[418px] top-[148px] w-[604px] text-center text-[88px] font-medium leading-[88px] tracking-[-3.52px] text-[#18181B]"
            >
              We started with
              <br />
              one belief!
            </h1>
            {CARDS.map(([x, y, r, z], i) => (
              <motion.div
                key={i}
                className="absolute h-[248px] w-[232px] origin-top-left"
                style={{ left: x, top: y, zIndex: z }}
                initial={{ x: 604 - x, y: 364 - y, rotate: 0, opacity: i === 2 ? 1 : 0 }}
                animate={{ x: 0, y: 0, rotate: r, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 120,
                  damping: 18,
                  delay: 0.25 + Math.abs(i - 2) * 0.08,
                }}
              >
                <div className="relative h-full w-full overflow-hidden rounded-[20px] shadow-[0_20px_40px_rgba(51,38,26,0.18)] transition-transform duration-300 ease-out hover:-translate-y-[10px] hover:scale-[1.03] motion-reduce:transition-none">
                  <Image
                    src={`/redesign/company/hero-${i + 1}.webp`}
                    alt={ALT[i]}
                    fill
                    sizes="232px"
                    className="object-cover"
                    priority
                  />
                </div>
              </motion.div>
            ))}
            <p className="absolute left-[473.5px] top-[676px] w-[493px] text-center text-[18px] leading-[28px] text-[#18181B]">
              Great talent should not cost a fortune, and great businesses
              <br />
              should not have to compromise to find it.
            </p>
            <div className="absolute left-[601px] top-[756px]">
              <Actions />
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
