"use client";

import { motion, MotionConfig } from "framer-motion";
import Button from "@/components/redesign/Button";
import { ROUTES } from "@/lib/redesign/routes";

// Figma: Agency › Compare · Agency vs Enterprise (1440×984; Mobile 390×812). The ticks pop in row by
// row when the table scrolls into view.

const GROUPS: { title: string; rows: [string, boolean, boolean][] }[] = [
  {
    title: "Staffing",
    rows: [
      ["Full-time staff required", false, true],
      ["40 hrs/week or custom hours", true, false],
    ],
  },
  {
    title: "Management",
    rows: [
      ["Dedicated Account Manager", true, true],
      ["Performance reporting", true, true],
    ],
  },
  { title: "Flexibility", rows: [["Scale up or down, no penalties", true, false]] },
];

function Mark({ on, delay }: { on: boolean; delay: number }) {
  return (
    <motion.span
      role="img"
      aria-label={on ? "Included" : "Not included"}
      className={`flex h-[22px] w-[22px] items-center justify-center rounded-full ${on ? "bg-[#F99621]" : "bg-[#F4F4F5]"}`}
      initial={{ scale: 0.4, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 1 }}
      transition={{ type: "spring", stiffness: 420, damping: 18, delay }}
    >
      {on ? (
        <svg width="12" height="10" viewBox="-1 -1 12 9.5" fill="none" aria-hidden>
          <path
            d="M0 4L3.5 7.5L10 0"
            stroke="#09090B"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <span className="h-[2px] w-[8px] rounded-full bg-[#71717A]" />
      )}
    </motion.span>
  );
}

// Columns: feature | Agency | Enterprise. Desktop 528/240/240 with dividers; mobile 1fr/80/80.
const cols = "grid grid-cols-[1fr_80px_80px] lg:grid-cols-[528px_240px_240px]";

function Table() {
  let n = 0;
  return (
    <div className="flex flex-col gap-[12px] lg:gap-[20px]">
      <div className={`${cols} h-[28px] items-center lg:h-auto`}>
        <span />
        <span className="text-center text-[14px] font-semibold leading-[20px] text-[#18181B] lg:text-[20px] lg:leading-[28px]">
          Agency
        </span>
        <span className="text-center text-[14px] font-semibold leading-[20px] text-[#18181B] lg:text-[20px] lg:leading-[28px]">
          Enterprise
        </span>
      </div>
      {GROUPS.map((g) => (
        <div
          key={g.title}
          className="relative overflow-hidden rounded-[16px] bg-white shadow-[inset_0_0_0_1px_#F4F4F5,0_4px_12px_rgba(0,0,0,0.03)]"
        >
          <span
            aria-hidden
            className="absolute bottom-0 left-[528px] top-0 hidden w-px bg-[#F4F4F5] lg:block"
          />
          <span
            aria-hidden
            className="absolute bottom-0 left-[768px] top-0 hidden w-px bg-[#F4F4F5] lg:block"
          />
          <div className="flex h-[52px] items-center bg-[#FAFAFA] px-[16px] text-[16px] font-medium leading-[24px] text-[#18181B] lg:px-[24px]">
            {g.title}
          </div>
          {g.rows.map(([label, agency, enterprise]) => {
            const d = 0.08 * n++;
            return (
              <div
                key={label}
                className={`${cols} min-h-[56px] items-center border-t border-[#F4F4F5]`}
              >
                <span className="w-[156px] py-[8px] pl-[16px] text-[14px] leading-[20px] text-[#52525B] lg:w-auto lg:pl-[24px] lg:text-[16px] lg:leading-[24px]">
                  {label}
                </span>
                <span className="flex justify-center">
                  <Mark on={agency} delay={d} />
                </span>
                <span className="flex justify-center">
                  <Mark on={enterprise} delay={d + 0.04} />
                </span>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function Actions() {
  return (
    <div className="flex gap-[12px]">
      <Button href={ROUTES.contact} variant="outline" className="[&>svg]:hidden">
        Talk to our team
      </Button>
      <Button href={ROUTES.contact}>Work with us</Button>
    </div>
  );
}

export default function Compare() {
  return (
    <MotionConfig reducedMotion="user">
      <section aria-labelledby="ag-compare" className="bg-white">
        <div className="flex flex-col gap-[16px] px-[24px] py-[48px] lg:hidden">
          <h2 className="text-center text-[29px] font-semibold leading-[36px] tracking-[-0.29px] text-[#18181B]">
            Compare engagement models
          </h2>
          <p className="text-center text-[16px] leading-[20px] text-[#52525B]">
            Two ways to work with All Talentz. Pick the one that fits how you hire.
          </p>
          <Table />
          <Actions />
        </div>

        <div className="desk-zoom hidden h-[984px] lg:block">
          <div className="mx-auto flex w-[1008px] flex-col items-center pt-[104px]">
            <h2
              id="ag-compare"
              className="text-[40px] font-semibold leading-[48px] tracking-[-0.4px] text-[#18181B]"
            >
              Compare engagement models
            </h2>
            <p className="mt-[12px] text-[16px] leading-[24px] text-[#52525B]">
              Two ways to work with All Talentz. Pick the one that fits how you hire.
            </p>
            <div className="mt-[56px] w-full">
              <Table />
            </div>
            <div className="mt-[48px]">
              <Actions />
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
