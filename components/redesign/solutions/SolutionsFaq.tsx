"use client";

import Link from "next/link";
import { useState } from "react";
import { FaqItem } from "@/components/redesign/home/FAQ";
import { ROUTES } from "@/lib/redesign/routes";

// Figma: Our Solutions › FAQ (311:37), 1440×582; Mobile 390×670. Same chat accordion as Home, four
// questions, the first open. Figma only writes the first answer; the others come from the FAQ page
// (data/faqData.ts).
const FAQS = [
  {
    q: "What is All Talentz?",
    a: "All Talentz places pre-vetted, industry-trained remote professionals with US businesses. Your hire is deployed within 7 days and supported 24/7 from day one.",
  },
  {
    q: "Is All Talentz a job board?",
    a: "No. Rather than browsing resumes or posting ads, you tell us what you need and we match you with the right professional from our vetted talent pool.",
  },
  {
    q: "Can I find any type of remote talent here?",
    a: "We cover administrative, digital, software development, marketing and industry roles. If a role isn't listed, contact us and we'll find a suitable professional for you.",
  },
  {
    q: "I need hybrid employees. Can I find them here?",
    a: "All Talentz provides remote professionals today. Talk to us about your hybrid needs and we'll work out the best setup for your situation.",
  },
];

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="transition-transform duration-200 group-hover:-translate-y-[1px] group-hover:translate-x-[1px]">
      <path d="M4.5 11.5L11.5 4.5M5.5 4.5H11.5V10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SeeAll() {
  return (
    <Link
      href={ROUTES.faq}
      className="group inline-flex h-[40px] items-center gap-[8px] self-start rounded-full bg-[#FFF6EB] pl-[16px] pr-[14px] text-[14px] font-medium leading-[20px] text-[#A65A08] transition-colors hover:bg-[#FFEBD2]"
    >
      See all questions
      <Arrow />
    </Link>
  );
}

export default function SolutionsFaq() {
  const [open, setOpen] = useState<number | null>(0);
  const toggle = (i: number) => setOpen((o) => (o === i ? null : i));
  const list = (mobile: boolean) =>
    FAQS.map((f, i) => <FaqItem key={f.q} q={f.q} a={f.a} open={open === i} onToggle={() => toggle(i)} mobile={mobile} />);

  return (
    <section aria-labelledby="sol-faq" className="bg-white">
      <div className="flex flex-col gap-[24px] px-[24px] py-[48px] lg:hidden">
        <h2 className="text-[28px] font-semibold leading-[36px] tracking-[-0.28px] text-[#18181B]">Frequently asked questions</h2>
        <div className="flex min-h-[414px] flex-col gap-[12px]">{list(true)}</div>
        <SeeAll />
      </div>

      <div className="desk-zoom relative hidden h-[582px] lg:block">
        <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
          <div className="absolute left-[116px] top-[112px] flex flex-col gap-[24px]">
            <h2 id="sol-faq" className="text-[48px] font-bold leading-[56px] tracking-[-0.48px] text-[#18181B]">
              Frequently asked
              <br />
              questions
            </h2>
            <SeeAll />
          </div>
          <div className="absolute left-[684px] top-[112px] flex w-[640px] flex-col gap-[16px]">{list(false)}</div>
        </div>
      </div>
    </section>
  );
}
