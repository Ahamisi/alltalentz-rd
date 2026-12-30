"use client";

import { useId, useState } from "react";
import Button from "@/components/redesign/Button";
import { homepageFAQs } from "@/lib/homepage-faqs";
import { ROUTES } from "@/lib/redesign/routes";

// Figma: Home · Desktop › FAQ (179:2031). 1440×1040 at desktop with the first answer open.
// Chat-style accordion: one answer open at a time (opening a question closes the
// others; clicking the open one closes it), smart animate 300ms. The frame is drawn with 4/4 dashed guide lines (#3F3F46).

const DASH = "#3F3F46 0 4px, transparent 4px 8px";
const hLine = { backgroundImage: `repeating-linear-gradient(90deg, ${DASH})` };
const vLine = { backgroundImage: `repeating-linear-gradient(180deg, ${DASH})` };
const T = "duration-300 ease-figma-out motion-reduce:transition-none";

function Plus() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path d="M6 0V12M0 6H12" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

export function FaqItem({
  q,
  a,
  open,
  onToggle,
  mobile = false,
}: {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
  mobile?: boolean;
}) {
  const id = useId();
  return (
    <div className="flex flex-col">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={id}
        className={`group flex items-center self-start text-left outline-none ${mobile ? "gap-[8px] pl-[28px]" : "gap-[10px] pl-[36px]"}`}
      >
        <span
          className={`rounded-[20px_20px_20px_6px] text-[16px] ${mobile ? "px-[16px] py-[12px]" : "px-[18px] py-[14px]"} leading-[24px] transition-colors group-focus-visible:ring-2 group-focus-visible:ring-[#F99621] group-focus-visible:ring-offset-2 ${T} ${
            open ? "bg-[#F99621] text-[#09090B]" : "bg-[#18181B] text-white group-hover:bg-[#27272A]"
          }`}
        >
          {q}
        </span>
        <span
          className={`flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full transition-[background-color,color,transform] ${T} ${
            open ? "rotate-45 bg-[#18181B] text-white" : "bg-[#E4E4E7] text-[#18181B]"
          }`}
        >
          <Plus />
        </span>
      </button>
      <div
        id={id}
        role="region"
        aria-hidden={!open}
        className={`grid transition-[grid-template-rows,opacity] ${T} ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        {/* Padding/negative margin give the bubble's shadow room inside the clip without changing layout. */}
        <div className="pointer-events-none -mx-[32px] -mb-[40px] overflow-hidden px-[32px] pb-[40px]">
          <div className={`pointer-events-auto flex items-end pt-[8px] ${mobile ? "gap-[6px]" : "gap-[8px]"}`}>
            <span className={`flex shrink-0 items-center ${mobile ? "h-[22px] w-[22px]" : "h-[28px] w-[28px]"} justify-center rounded-full bg-[#F99621] text-[10px] font-bold leading-[13px] text-[#09090B] shadow-[inset_0_0_0_2px_#fff]`}>
              AT
            </span>
            <p className={`rounded-[6px_20px_20px_20px] bg-white ${mobile ? "flex-1 px-[16px] py-[15px]" : "w-[440px] px-[18px] py-[17px]"} text-[14px] leading-[20px] text-[#18181B] shadow-[inset_0_0_0_1px_#F4F4F5,0_12px_28px_rgba(51,26,0,0.1)]`}>
              {a}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  const toggle = (i: number) => setOpen((o) => (o === i ? null : i));

  return (
    <section className="bg-[#FAFAFA]">
      {/* Figma: Home · Mobile › FAQ (1027:23187, guide frame 1043:26130). Same accordion, one outer guide frame. */}
      <div className="px-[24px] py-[48px] lg:hidden">
        <div className="relative flex flex-col p-px">
          <span aria-hidden className="absolute inset-x-0 top-0 h-px" style={hLine} />
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-px" style={hLine} />
          <span aria-hidden className="absolute inset-y-0 left-0 w-px" style={vLine} />
          <span aria-hidden className="absolute inset-y-0 right-0 w-px" style={vLine} />
          <div className="flex flex-col gap-[12px] px-[20px] pb-[33px] pt-[32px] text-center">
            <h2 className="text-[28px] font-semibold leading-[36px] tracking-[-0.28px] text-[#18181B]">FAQ</h2>
            <p className="text-[16px] leading-[24px] text-[#52525B]">
              Questions, answered.
              <br />
              Can&apos;t find what you need? Book a call and ask us directly.
            </p>
          </div>
          <div className="flex min-h-[670px] flex-col gap-[12px] px-[11px] py-[28px]">
            {homepageFAQs.map((f, i) => (
              <FaqItem key={f.question} q={f.question} a={f.answer} open={open === i} onToggle={() => toggle(i)} mobile />
            ))}
          </div>
          <div className="flex justify-center pb-[25px] pt-[24px]">
            <Button href={ROUTES.faq} variant="outline" className="[&>svg]:hidden">
              Read all FAQ
            </Button>
          </div>
        </div>
      </div>

    <div className="desk-zoom hidden px-[64px] py-[56px] lg:block">
      <div className="relative mx-auto flex w-[1312px] flex-col p-px">
        {/* Guide frame */}
        <span aria-hidden className="absolute inset-x-0 top-0 h-px" style={hLine} />
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-px" style={hLine} />
        <span aria-hidden className="absolute inset-y-0 left-0 w-px" style={vLine} />
        <span aria-hidden className="absolute inset-y-0 right-0 w-px" style={vLine} />

        <div className="relative flex flex-col items-center gap-[12px] pb-[57px] pt-[56px] text-center">
          <h2 className="text-[48px] font-bold leading-[56px] tracking-[-0.48px] text-[#18181B]">FAQ</h2>
          <p className="text-[18px] leading-[28px] text-[#52525B]">
            Questions, answered.
            <br />
            Can&apos;t find what you need? Book a call and ask us directly.
          </p>
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-px" style={hLine} />
        </div>

        <div className="flex justify-center">
          <div className="relative flex min-h-[576px] w-[760px] flex-col gap-[14px] pb-[56px] pl-[80px] pr-[40px] pt-[56px]">
            <span aria-hidden className="absolute inset-y-0 left-0 w-px" style={vLine} />
            <span aria-hidden className="absolute inset-y-0 right-0 w-px" style={vLine} />
            {homepageFAQs.map((f, i) => (
              <FaqItem
                key={f.question}
                q={f.question}
                a={f.answer}
                open={open === i}
                onToggle={() => toggle(i)}
              />
            ))}
          </div>
        </div>

        <div className="relative flex justify-center pb-[28px] pt-[29px]">
          <span aria-hidden className="absolute inset-x-0 top-0 h-px" style={hLine} />
          <Button href={ROUTES.faq} variant="outline" className="[&>svg]:hidden">
            Read all FAQ
          </Button>
        </div>
      </div>
    </div>
    </section>
  );
}
