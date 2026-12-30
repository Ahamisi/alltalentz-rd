"use client";

import { trackContactClick, trackOutboundClick } from "@/utils/analytics";

// Figma: "Prefer to talk first" (457:54, 1440×332; Mobile 1036:25965, 390×330). On desktop Figma puts the
// band on the section's top edge with 112px below; here it is centred, as it is on mobile. Both buttons
// go to Contact in the prototype; these keep the previous page's phone and booking links.

const PHONE = "tel:+16145021440";
const BOOKING = "https://calendly.com/mnwoseh";
const AT = "request_talent_talk_band";
const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function Talk() {
  return (
    <section id="talk" aria-labelledby="get-talk" className="bg-[#FFF5EA]">
      <div className="desk-zoom px-[16px] py-[48px] lg:px-0 lg:py-[56px]">
        <div className="relative mx-auto flex flex-col gap-[12px] overflow-hidden rounded-[28px] bg-[linear-gradient(to_bottom_right,#1E140C_14.3%,#3A230F_85.7%)] px-[24px] py-[36px] lg:h-[220px] lg:w-[1208px] lg:flex-row lg:items-center lg:justify-between lg:rounded-[32px] lg:px-[64px] lg:py-0">
          <span
            aria-hidden
            className="absolute left-[120px] top-[-80px] h-[240px] w-[300px] rounded-full bg-[#F99621]/30 blur-[60px] lg:left-[820px] lg:h-[300px] lg:w-[500px]"
          />
          <div className="relative flex flex-col gap-[12px] lg:gap-[10px]">
            <h2
              id="get-talk"
              className="text-[28px] font-semibold leading-[36px] tracking-[-0.28px] text-white lg:text-[40px] lg:leading-[48px] lg:tracking-[-0.4px]"
            >
              Prefer to talk first?
            </h2>
            <p className="text-[16px] leading-[24px] text-white/[0.65] lg:text-[18px] lg:leading-[28px]">
              Book a 15-minute call or ring us on{" "}
              <span className="whitespace-nowrap">+1 (614) 502-1440.</span>
            </p>
          </div>
          <div className="relative flex flex-wrap gap-[12px] text-[16px] font-medium leading-[24px]">
            <a
              href={PHONE}
              onClick={() => trackContactClick("call_us", AT, "phone", PHONE)}
              className={`flex h-[54px] items-center rounded-full border border-white/25 bg-white/10 px-[24px] text-white transition-colors duration-200 hover:bg-white/20 ${FOCUS}`}
            >
              Call us
            </a>
            <a
              href={BOOKING}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackOutboundClick("book_a_call", AT, BOOKING, true)}
              className={`flex h-[54px] items-center rounded-full bg-[#F99621] px-[24px] text-[#17110C] transition-colors duration-200 hover:bg-[#FFB04D] ${FOCUS}`}
            >
              Book a call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
