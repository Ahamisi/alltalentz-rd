import { QUOTES } from "./data";

// Figma: "Words from past participants" (477:69, 1440×916; Mobile 1036:28141, 390×1463). Three columns on
// desktop, one on mobile, where the cards are the same at 0.878.

// Indexes into QUOTES, which is in mobile order.
const COLUMNS = [[0, 4], [1], [2, 3]];

function Quote({ i }: { i: number }) {
  const q = QUOTES[i];
  const dark = i === 1;
  return (
    <figure
      style={{ order: i }}
      className={`flex w-full flex-col gap-[14.1px] rounded-[17.6px] p-[25.5px] lg:gap-[16px] lg:rounded-[20px] ${dark ? "bg-[#17110C] shadow-[0_18px_36px_rgba(0,0,0,0.22)] lg:p-[28px]" : "bg-white shadow-[inset_0_0_0_1px_#F4F4F5] lg:p-[29px]"}`}
    >
      <span
        aria-hidden
        className="h-[35.1px] font-serif text-[63.2px] italic leading-[35.1px] text-[#F99621] lg:h-[40px] lg:text-[72px] lg:leading-[40px]"
      >
        “
      </span>
      <blockquote
        className={`text-[14.1px] leading-[21.1px] lg:text-[16px] lg:leading-[24px] ${dark ? "text-white/90" : "text-[#18181B]"}`}
      >
        {q.text}
      </blockquote>
      <figcaption className="flex items-center gap-[10.5px] lg:gap-[12px]">
        <span
          aria-hidden
          className={`flex h-[35.1px] w-[35.1px] shrink-0 items-center justify-center rounded-full text-[11.4px] font-bold lg:h-[40px] lg:w-[40px] lg:text-[13px] ${dark ? "bg-[#F99621] text-[#17110C]" : "bg-[#FFF6EB] text-[#A65A08]"}`}
        >
          {q.initials}
        </span>
        <span className="flex flex-col gap-[1.8px] lg:gap-[2px]">
          <span
            className={`text-[12.3px] font-medium leading-[17.6px] lg:text-[14px] lg:leading-[20px] ${dark ? "text-white" : "text-[#18181B]"}`}
          >
            {q.by}
          </span>
          <span
            className={`text-[10.5px] leading-[14.1px] lg:text-[12px] lg:leading-[16px] ${dark ? "text-white/[0.55]" : "text-[#52525B]"}`}
          >
            {q.at}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function Quotes() {
  return (
    <section aria-labelledby="pdp-quotes" className="bg-white">
      <div className="desk-zoom px-[24px] py-[48px] lg:px-0 lg:pb-[112px] lg:pt-[104px]">
        <div className="mx-auto lg:w-[1208px]">
          <span className="inline-block rounded-full border border-[#F4F4F5] bg-[#FAFAFA] px-[14px] py-[6px] align-top text-[12px] font-medium leading-[16px] text-[#18181B]">
            Testimonials
          </span>
          <h2
            id="pdp-quotes"
            className="mt-[16px] text-[35px] font-bold leading-[44px] tracking-[-0.35px] text-[#18181B] lg:mt-[14px] lg:text-[48px] lg:leading-[56px] lg:tracking-[-0.48px]"
          >
            Words from past participants
          </h2>
          <div className="mt-[16px] flex flex-col gap-[16px] lg:mt-[48px] lg:flex-row lg:items-start lg:gap-[20px]">
            {COLUMNS.map((c) => (
              <div
                key={c[0]}
                className="contents lg:flex lg:w-0 lg:flex-1 lg:flex-col lg:gap-[20px]"
              >
                {c.map((i) => (
                  <Quote key={i} i={i} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
