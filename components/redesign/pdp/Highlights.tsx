import Image from "next/image";
import { Open } from "./Dialogs";

// Figma: "Programme Highlights" (470:2, 1440×876; Mobile 1036:26151, 390×2080). On mobile Figma leaves three
// of the photos at 205px beside an empty space; here all four fill the width, at Figma's heights.

const ITEMS = [
  {
    t: "Industry Specific Training",
    d: "Role-ready skills for the industry you will work in.",
    img: "training",
    alt: "Trainee with a headset working through an annotation task",
    pos: "lg:left-[116px] lg:top-[328px] lg:w-[236px]",
    h: "h-[261px] lg:h-[300px]",
  },
  {
    t: "Mentorship",
    d: "Guidance from experienced professionals at every step.",
    img: "mentorship",
    alt: "Three healthcare professionals laughing together",
    pos: "lg:left-[372px] lg:top-[318px] lg:w-[360px]",
    h: "h-[351px] lg:h-[370px]",
  },
  {
    t: "Certification on completion",
    d: "A recognised certificate when you finish the programme.",
    img: "certification",
    alt: "Two professionals reviewing documents at a desk",
    pos: "lg:left-[752px] lg:top-[348px] lg:w-[300px]",
    h: "h-[198px] lg:h-[290px]",
  },
  {
    t: "Real placement Opportunity",
    d: "A paid role with a U.S. business at the end of the programme.",
    img: "placement",
    alt: "Three colleagues talking in an office",
    pos: "lg:left-[1072px] lg:top-[368px] lg:w-[236px]",
    h: "h-[226px] lg:h-[260px]",
  },
];

export default function Highlights() {
  return (
    <section
      id="highlights"
      aria-labelledby="pdp-highlights"
      className="scroll-mt-[64px] overflow-hidden bg-[linear-gradient(98deg,#FFFBF5,#FFE9CF_71.4%)] lg:scroll-mt-0 lg:bg-[linear-gradient(141deg,#FFFBF5,#FFE9CF_71.4%)]"
    >
      <div className="desk-zoom px-[24px] py-[48px] lg:h-[876px] lg:p-0">
        <div className="relative mx-auto flex flex-col gap-[16px] lg:block lg:h-full lg:w-[1440px]">
          <p className="text-[14px] font-medium leading-[18px] text-[#52525B] lg:absolute lg:left-[116px] lg:top-[110px] lg:leading-[20px]">
            /Programme Highlights
          </p>
          <h2
            id="pdp-highlights"
            className="text-[39px] font-medium leading-[49px] tracking-[-0.975px] text-[#18181B] lg:absolute lg:left-[116px] lg:top-[144px] lg:whitespace-nowrap lg:text-[54px] lg:leading-[60px] lg:tracking-[-1.35px]"
          >
            Everything you need to <br className="hidden lg:block" />
            land a real placement
          </h2>
          <svg
            aria-hidden
            width="22"
            height="22"
            viewBox="-2 -2 22 22"
            className="absolute left-[672px] top-[216px] hidden lg:block"
          >
            <path
              d="M0 14L6 10M4 4L8 0M10 18L18 18"
              stroke="#F99621"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
          <p className="text-[16px] leading-[20px] text-[#52525B] lg:absolute lg:left-[880px] lg:top-[158px] lg:whitespace-nowrap lg:leading-[24px]">
            Industry training, mentorship and certification, built{" "}
            <br className="hidden lg:block" />
            around one goal: a paid placement with a U.S. business.
          </p>
          <Open
            which="apply"
            className="group flex h-[50px] items-center gap-[14px] self-start rounded-full bg-[#17110C] pl-[22px] pr-[6px] text-[14px] font-medium leading-[20px] text-white shadow-[0_8px_16px_rgba(0,0,0,0.18)] transition-colors duration-200 hover:bg-[#3A2A1E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A65A08] lg:absolute lg:left-[880px] lg:top-[230px]"
          >
            Apply to the PDP
            <span className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#F7D90F] text-[#17110C]">
              <svg
                width="11"
                height="11"
                viewBox="-1 -1 11 11"
                fill="none"
                aria-hidden
                className="transition-transform duration-200 group-hover:-translate-y-[1px] group-hover:translate-x-[1px]"
              >
                <path
                  d="M0 9L9 0M3 0L9 0L9 6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Open>

          {ITEMS.map((it) => (
            <div key={it.img} className={`flex flex-col lg:absolute ${it.pos}`}>
              <div
                className={`group relative overflow-hidden rounded-[20px] lg:rounded-[26px] ${it.h}`}
              >
                <Image
                  src={`/redesign/pdp/${it.img}.webp`}
                  alt={it.alt}
                  fill
                  sizes="(min-width: 1024px) 360px, 100vw"
                  className="object-cover object-[50%_18%] transition-transform duration-500 ease-figma-in-out group-hover:scale-[1.04] motion-reduce:transition-none"
                />
              </div>
              <h3 className="mt-[16px] text-[18px] font-semibold leading-[23px] text-[#18181B] lg:mt-[14px] lg:text-[20px] lg:leading-[28px]">
                {it.t}
              </h3>
              <p className="mt-[16px] text-[14px] leading-[18px] text-[#52525B] lg:mt-[14px] lg:leading-[20px]">
                {it.d}
              </p>
            </div>
          ))}

          <Open
            which="videos"
            aria-label="Watch interviews with past participants"
            className="group relative flex h-[130px] w-[130px] items-center justify-center rounded-full bg-white text-[#17110C] shadow-[0_8px_20px_rgba(0,0,0,0.15)] transition-transform duration-300 ease-figma-in-out hover:scale-[1.05] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A65A08] motion-reduce:transition-none lg:absolute lg:left-[702px] lg:top-[528px]"
          >
            <svg
              viewBox="0 0 130 130"
              className="pd-spin absolute inset-0 h-full w-full"
              aria-hidden
            >
              <defs>
                <path id="pdp-ring" d="M65 18A47 47 0 1 1 64.99 18" />
              </defs>
              <text fill="currentColor" fontSize="10" fontWeight="500">
                <textPath href="#pdp-ring" textLength="292" lengthAdjust="spacing">
                  Let&apos;s start learning · Let&apos;s start learning ·{" "}
                </textPath>
              </text>
            </svg>
            <svg
              width="17"
              height="19"
              viewBox="0 0 17 19"
              aria-hidden
              className="relative ml-[4px]"
            >
              <path d="M0 0L16.5 9.5L0 19Z" fill="currentColor" />
            </svg>
          </Open>
        </div>
      </div>
    </section>
  );
}
