"use client";

import Link from "next/link";
import { useState } from "react";
import { FaqItem } from "@/components/redesign/home/FAQ";
import { ROUTES } from "@/lib/redesign/routes";
import { H, V } from "../faq/Questions";
import { FAQS } from "./data";
import { Open } from "./Dialogs";

// Figma: PDP › FAQ (477:2, 1440×1042; Mobile 1036:27942, 390×958). The chat accordion from Home in its
// dashed guide frame. The minimum heights keep the section still while answers open and close.

const PILL =
  "rounded-full px-[20px] py-[12px] text-[14px] font-medium leading-[20px] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A65A08]";

export default function PdpFaq() {
  const [open, setOpen] = useState<number | null>(0);
  const list = (mobile: boolean) =>
    FAQS.map((f, i) => (
      <FaqItem
        key={f.q}
        {...f}
        open={open === i}
        onToggle={() => setOpen((o) => (o === i ? null : i))}
        mobile={mobile}
      />
    ));

  return (
    <section aria-labelledby="pdp-faq" className="bg-[#FAFAFA]">
      <div className="desk-zoom px-[24px] py-[48px] lg:px-[64px] lg:py-[72px]">
        <div className="relative mx-auto p-px lg:w-[1312px]">
          <H className="inset-x-0 top-0" />
          <H className="inset-x-0 bottom-0" />
          <V className="inset-y-0 left-0" />
          <V className="inset-y-0 right-0" />

          <div className="relative flex flex-col gap-[12px] px-[20px] pb-[33px] pt-[32px] text-center lg:px-0 lg:pb-[53px] lg:pt-[52px]">
            <h2
              id="pdp-faq"
              className="text-[28px] font-semibold leading-[36px] tracking-[-0.28px] text-[#18181B] lg:text-[48px] lg:font-bold lg:leading-[56px] lg:tracking-[-0.48px]"
            >
              Frequently Asked <br className="hidden lg:block" />
              Questions
            </h2>
            <p className="text-[16px] leading-[24px] text-[#52525B] lg:text-[18px] lg:leading-[28px]">
              Everything you need to know before you apply.
            </p>
            <H className="inset-x-0 bottom-0 hidden lg:block" />
          </div>

          <div className="flex min-h-[570px] flex-col gap-[12px] px-[11px] py-[28px] lg:hidden">
            {list(true)}
          </div>
          <div className="relative mx-auto hidden min-h-[542px] w-[760px] flex-col gap-[14px] py-[52px] pl-[60px] pr-[40px] lg:flex">
            <V className="inset-y-0 left-0" />
            <V className="inset-y-0 right-0" />
            {list(false)}
          </div>

          <div className="relative flex flex-wrap justify-center gap-[8px] pb-[25px] pt-[24px] lg:gap-[12px] lg:pb-[26px] lg:pt-[27px]">
            <H className="inset-x-0 top-0 hidden lg:block" />
            <Link
              href={ROUTES.faq}
              className={`${PILL} bg-[#F4F4F5] text-[#18181B] hover:bg-[#E4E4E7]`}
            >
              Read all FAQ
            </Link>
            <Open
              which="apply"
              className={`${PILL} bg-[#F99621] text-[#09090B] hover:bg-[#FFA63D]`}
            >
              Apply to the PDP
            </Open>
          </div>
        </div>
      </div>
    </section>
  );
}
