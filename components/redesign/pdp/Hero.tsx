import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ROUTES } from "@/lib/redesign/routes";
import { Open } from "./Dialogs";

// Figma: PDP · Desktop (461:7760) hero, 1440×960; Mobile (1036:26088) 390×735. Figma has no motion here:
// the cards rise in and lift on hover, as on the other heroes. The left column sits 20px higher than in
// Figma, where the next section cuts off its bottom edge; it now lines up with the right one. The
// group photo is moved down a little, as Figma crops the faces.

const vars = (v: Record<string, string>) => v as CSSProperties;
const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A65A08]";
// Makes the whole card clickable.
const COVER =
  "after:absolute after:inset-0 after:z-[1] after:rounded-[24px] after:content-[''] outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-[#A65A08]";

const DARK = "linear-gradient(#2A1A0E,#17110C)";
const ORANGE = "linear-gradient(#F7C531,#F99621)";

function Bar({ label, dark }: { label: string; dark?: boolean }) {
  return (
    <span
      className={`flex h-[52px] items-center justify-between rounded-[16px] pl-[16px] pr-[6px] text-[14px] font-medium leading-[20px] ${dark ? "bg-white/[0.12] text-white" : "bg-white/[0.55] text-[#17110C]"}`}
    >
      {label}
      <span
        className={`flex h-[40px] w-[40px] items-center justify-center rounded-full ${dark ? "bg-[#F99621] text-[#17110C]" : "bg-[#17110C] text-white"}`}
      >
        <svg width="11" height="11" viewBox="-1 -1 11 11" fill="none" aria-hidden>
          <path
            d="M0 9L9 0M3 0L9 0L9 6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </span>
  );
}

const TITLE = "text-[18px] font-semibold leading-[24px] lg:text-[24px] lg:leading-[32px]";

function Photo({ src, tag, title }: { src: string; tag: string; title: ReactNode }) {
  return (
    <>
      <Image src={src} alt="" fill priority sizes="300px" className="object-cover" />
      <span className="absolute inset-0 bg-[linear-gradient(transparent_40%,rgba(0,0,0,0.75))]" />
      <span className="absolute left-[16px] top-[16px] rounded-full bg-black/40 px-[12px] py-[5px] text-[14px] font-medium leading-[20px] text-white/90 backdrop-blur-[6px]">
        {tag}
      </span>
      <h2 className={`absolute bottom-[36px] left-[20px] text-white lg:bottom-[20px] ${TITLE}`}>
        {title}
      </h2>
    </>
  );
}

// x, y, w, h are the card without its 18px tab; tab: which side. `m` is the order in the mobile row.
const CARDS: {
  k: string;
  x: number;
  y: number;
  w: number;
  h: number;
  right?: boolean;
  tab: string;
  bg: string;
  m: number;
  body: ReactNode;
}[] = [
  {
    k: "steps",
    x: 70,
    y: 476,
    w: 260,
    h: 290,
    tab: DARK,
    bg: DARK,
    m: 2,
    body: (
      <>
        <svg
          aria-hidden
          className="absolute left-0 top-[70px]"
          width="260"
          height="76"
          viewBox="0 0 260 76"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.06"
          strokeWidth="10"
        >
          <path d="M0 40L60 10L120 30L180 0L260 25M0 58L60 28L120 48L180 18L260 43M0 76L60 46L120 66L180 36L260 61" />
        </svg>
        <h2 className="absolute left-[24px] top-[28px] text-[52px] font-semibold leading-[68px] text-[#F99621]">
          4 steps
        </h2>
        <p className="absolute left-[24px] top-[104px] whitespace-nowrap text-[14px] leading-[20px] text-white/75">
          Submit Application, Video Audition,
          <br />
          Get Interviewed, Programme &amp;
          <br />
          Placement.
        </p>
        <Open
          which="apply"
          className={`absolute inset-x-[12px] bottom-[12px] text-left ${COVER} after:-left-[12px] after:-right-[12px] after:-bottom-[12px] after:-top-[226px]`}
        >
          <Bar dark label="Apply now" />
        </Open>
      </>
    ),
  },
  {
    k: "mentor",
    x: 70,
    y: 796,
    w: 260,
    h: 150,
    right: true,
    tab: "#17110C",
    bg: "#17110C",
    m: 7,
    body: (
      <>
        <svg
          aria-hidden
          className="absolute left-[22px] top-[54px]"
          width="54"
          height="36"
          viewBox="-2 -2 54 36"
          fill="none"
        >
          <path d="M0 16C10 38 40 38 50 16" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          <circle cx="3" cy="5" r="3" fill="#fff" />
          <circle cx="37" cy="5" r="3" fill="#fff" />
        </svg>
        <h2 className={`absolute left-[96px] top-[40px] text-white ${TITLE}`}>
          Mentorship
          <br />
          all the way
        </h2>
      </>
    ),
  },
  {
    k: "training",
    x: 350,
    y: 576,
    w: 220,
    h: 300,
    tab: "#17120D",
    bg: "#17120D",
    m: 3,
    body: (
      <Photo
        src="/redesign/pdp/training.webp"
        tag="Training"
        title={
          <>
            Industry Specific
            <br />
            Training
          </>
        }
      />
    ),
  },
  {
    k: "placement",
    x: 590,
    y: 656,
    w: 250,
    h: 220,
    right: true,
    tab: "#FFF1E2",
    bg: "#FFF1E2",
    m: 5,
    body: (
      <>
        <h2 className="absolute inset-x-0 top-[44px] text-center text-[20px] font-semibold leading-[28px] tracking-[-0.2px] text-[#17110C] lg:text-[28px] lg:leading-[36px] lg:tracking-[-0.28px]">
          Real placement
          <br />
          Opportunity
        </h2>
        <Link
          href={ROUTES.successStories}
          className={`absolute inset-x-[12px] bottom-[12px] ${COVER} after:-bottom-[12px] after:-left-[12px] after:-right-[12px] after:-top-[156px]`}
        >
          <Bar label="See placements" />
        </Link>
      </>
    ),
  },
  {
    k: "certification",
    x: 860,
    y: 576,
    w: 220,
    h: 300,
    right: true,
    tab: "#17120D",
    bg: "#17120D",
    m: 4,
    body: (
      <Photo
        src="/redesign/pdp/certification.webp"
        tag="Certification"
        title={
          <>
            Certification on
            <br />
            completion
          </>
        }
      />
    ),
  },
  {
    k: "explore",
    x: 1100,
    y: 476,
    w: 280,
    h: 290,
    tab: ORANGE,
    bg: ORANGE,
    m: 1,
    body: (
      <>
        <span className="absolute inset-x-[12px] top-[12px] h-[170px] overflow-hidden rounded-[16px]">
          <Image
            src="/redesign/pdp/placement.webp"
            alt=""
            fill
            priority
            sizes="256px"
            className="object-cover object-[50%_18%]"
          />
        </span>
        <a
          href="#highlights"
          className={`absolute inset-x-[12px] bottom-[12px] ${COVER} after:-bottom-[12px] after:-left-[12px] after:-right-[12px] after:-top-[226px]`}
        >
          <Bar label="Explore the programme" />
        </a>
      </>
    ),
  },
  {
    k: "highlights",
    x: 1100,
    y: 796,
    w: 280,
    h: 150,
    right: true,
    tab: "#17110C",
    bg: "#17110C",
    m: 6,
    body: (
      <>
        <svg
          aria-hidden
          className="absolute left-[22px] top-[52px]"
          width="45"
          height="41"
          viewBox="-2 -2 45 41"
          fill="none"
        >
          <path
            d="M20.42 36.22L2.42 18.22C-3.58 10.22 2.42 -1.78 11.42 0.22C15.42 1.22 18.42 4.22 20.42 7.22C22.42 4.22 25.42 1.22 29.42 0.22C38.42 -1.78 44.42 10.22 38.42 18.22L20.42 36.22Z"
            stroke="#F99621"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
        <a
          href="#highlights"
          className={`absolute left-[92px] top-[40px] text-[#F99621] ${TITLE} ${COVER} after:-left-[92px] after:-top-[40px] after:h-[150px] after:w-[280px]`}
        >
          Programme
          <br />
          Highlights
        </a>
      </>
    ),
  },
];

function Card({ c }: { c: (typeof CARDS)[number] }) {
  return (
    <div
      className="relative pt-[18px] transition-transform duration-300 ease-figma-in-out [filter:drop-shadow(0_16px_16px_rgba(77,38,0,0.14))] hover:-translate-y-[6px] motion-reduce:transition-none"
      style={{ width: c.w }}
    >
      <span
        aria-hidden
        className="absolute top-0 h-[40px] rounded-[14px]"
        style={{ background: c.tab, width: "42%", [c.right ? "right" : "left"]: "8%" }}
      />
      <div
        className="relative overflow-hidden rounded-[24px]"
        style={{ background: c.bg, height: c.h }}
      >
        {c.body}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section aria-labelledby="pdp-heading" className="relative overflow-hidden bg-white">
      <div className="desk-zoom relative py-[48px] lg:h-[960px] lg:py-0">
        <span
          aria-hidden
          className="absolute left-1/2 top-[20px] h-[300px] w-[420px] -translate-x-1/2 rounded-full bg-[#FFF6EB] blur-[70px] lg:top-[60px] lg:h-[420px] lg:w-[820px]"
        />
        <div className="relative flex flex-col items-center px-[24px] text-center lg:px-0 lg:pt-[150px]">
          <h1
            id="pdp-heading"
            style={vars({ "--d": "0.1s" })}
            className="gt-in text-[36px] font-semibold leading-[45px] tracking-[-1.08px] text-[#18181B] max-[359px]:text-[30px] max-[359px]:leading-[38px] lg:text-[60px] lg:leading-[66px] lg:tracking-[-1.8px]"
          >
            Build the skills. Get the placement.
            <span className="block text-[#F99621]">Change your career.</span>
          </h1>
          <p
            style={vars({ "--d": "0.25s" })}
            className="gt-in mt-[16px] text-[18px] leading-[23px] text-[#52525B] lg:mt-[18px] lg:leading-[28px]"
          >
            The All Talentz Professional Development Programme opens{" "}
            <br className="hidden lg:block" />
            doors to real, paid placements with U.S. businesses.
          </p>
          <div
            style={vars({ "--d": "0.4s" })}
            className="gt-in mt-[16px] flex flex-wrap justify-center gap-[12px] text-[14px] font-medium leading-[20px] lg:mt-[28px]"
          >
            <Open
              which="apply"
              className={`h-[46px] rounded-full bg-[#17110C] px-[24px] text-white transition-colors duration-200 hover:bg-[#3A2A1E] ${FOCUS}`}
            >
              Apply to the PDP
            </Open>
            <Open
              which="videos"
              className={`flex h-[46px] items-center gap-[8px] rounded-full bg-[#FAFAFA] px-[24px] text-[#18181B] transition-colors duration-200 hover:bg-[#F4F4F5] ${FOCUS}`}
            >
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
                <path d="M0.5 0L10 5L0.5 10Z" fill="currentColor" />
              </svg>
              What is PDP
            </Open>
          </div>
        </div>

        {/* One list: a row to swipe on mobile, Figma's fixed places on desktop. */}
        <div className="-mb-[48px] mt-[8px] overflow-x-auto pb-[48px] pt-[8px] [scrollbar-width:none] lg:absolute lg:inset-y-0 lg:left-1/2 lg:m-0 lg:w-[1440px] lg:-translate-x-1/2 lg:overflow-visible lg:p-0 lg:pointer-events-none">
          <ul className="flex w-max gap-[12px] px-[24px] lg:contents">
            {CARDS.map((c, i) => (
              <li
                key={c.k}
                className="gt-in pointer-events-auto shrink-0 max-lg:[order:var(--m)] lg:absolute lg:left-[var(--x)] lg:top-[var(--t)]"
                style={vars({
                  "--m": String(c.m),
                  "--x": `${c.x}px`,
                  "--t": `${c.y - 18}px`,
                  "--d": `${0.5 + [0, 1, 2, 3, 2, 0, 1][i] * 0.1}s`,
                  "--y": "50px",
                })}
              >
                <Card c={c} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
