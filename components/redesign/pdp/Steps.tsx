import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import Play from "../Play";

// Figma: "How to apply" (473:2, 1440×864; Mobile 1036:26224, 390×2074). The motion is the frame's own
// timeline: the cards rise in, then each illustration hops in turn every 4s. Keyframes are "pd-" in
// globals.css; each card runs only while it is on screen.

const vars = (v: Record<string, string>) => v as CSSProperties;
const BOX = "pd-hop absolute rounded-[14px] bg-white shadow-[0_12px_24px_rgba(102,51,0,0.18)]";
const T14 = "text-[14px] font-medium leading-[20px] text-[#17110C]";
const T12 = "text-[12px] leading-[16px]";

function Submit() {
  return (
    <>
      <div
        className={`${BOX} left-[30px] top-[30px] h-[160px] w-[230px] px-[16px] pt-[14px]`}
        style={vars({ "--d": "1.4s" })}
      >
        <p className={T14}>Application</p>
        {["Full name", "Industry", "Upload CV"].map((f, i) => (
          <p
            key={f}
            className={`${i ? "mt-[8px]" : "mt-[10px]"} rounded-[6px] bg-[#FAFAFA] px-[10px] py-[5px] text-[#71717A] ${T12}`}
          >
            {f}
          </p>
        ))}
      </div>
      <span className="pd-pulse absolute left-[244px] top-[20px] flex h-[28px] w-[28px] items-center justify-center rounded-full bg-[#F99621]">
        <svg width="13" height="10" viewBox="-1 -1 13 10" fill="none">
          <path
            d="M0 4L4 8L11 0"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </>
  );
}

const BARS = [6, 27.2, 17.3, 21.1, 25.4, 10.7, 28, 13, 24.2, 22.8, 15.2, 27.7, 8.4, 26.4];
// Figma ends the bars 1px from the timer; they start 7px further left here.
// Every bar steps between full height and a peak or dip. Peaks repeat every 4 bars; dips and speed every 3.
const PEAKS = [
  [1, 1.167],
  [1.25, 1.083],
  [1.167, 1],
  [1.083, 1.25],
];
const DIPS = [
  [0.45, 0.35, 0.55],
  [0.55, 0.45, 0.35],
  [0.35, 0.55, 0.45],
];
const CYCLE = [9.6, 11.4, 13.2];

function Audition() {
  return (
    <div
      className={`${BOX} left-[26px] top-[30px] h-[150px] w-[238px]`}
      style={vars({ "--d": "1.9s" })}
    >
      <p className={`pd-blink absolute inset-x-0 top-[14px] text-center ${T14}`}>Recording…</p>
      <span className="pd-breathe absolute left-[16px] top-[62px] h-[32px] w-[32px] overflow-hidden rounded-full">
        <Image src="/redesign/pdp/you.webp" alt="" fill sizes="32px" />
      </span>
      <p className={`absolute left-[54px] top-[70px] font-medium text-[#17110C] ${T12}`}>You</p>
      {BARS.map((h, i) => (
        <span
          key={i}
          className="pd-bar absolute w-[3px] rounded-[2px] bg-[#F99621]"
          style={{
            left: 85 + i * 7,
            top: 78 - h / 2,
            height: h,
            ...vars({
              "--a": `${PEAKS[i % 4][0]}`,
              "--b": `${PEAKS[i % 4][1]}`,
              "--l1": `${DIPS[i % 3][0]}`,
              "--l2": `${DIPS[i % 3][1]}`,
              "--l3": `${DIPS[i % 3][2]}`,
              "--t": `${CYCLE[i % 3]}s`,
              "--d": `${1.2 + i * 0.05}s`,
            }),
          }}
        />
      ))}
      <p className={`pd-tick absolute right-[16px] top-[70px] font-medium text-[#17110C] ${T12}`}>
        00:45
      </p>
      <p className={`absolute inset-x-0 top-[116px] text-center text-[#71717A] ${T12}`}>
        Keep it to 1 minute
      </p>
    </div>
  );
}

function Person({ img, title, sub }: { img: string; title: string; sub: string }) {
  return (
    <>
      <span className="absolute left-[16px] top-[16px] h-[36px] w-[36px] overflow-hidden rounded-full">
        <Image src={`/redesign/pdp/${img}.webp`} alt="" fill sizes="36px" />
      </span>
      <p className={`absolute left-[60px] top-[18px] ${T14}`}>{title}</p>
      <p className={`absolute left-[60px] top-[36px] whitespace-nowrap text-[#52525B] ${T12}`}>
        {sub}
      </p>
    </>
  );
}

function Interview() {
  return (
    <div
      className={`${BOX} left-[26px] top-[26px] h-[160px] w-[238px]`}
      style={vars({ "--d": "2.4s" })}
    >
      <Person img="interviewer" title="Interview" sub="Tue · 10:00 AM" />
      {["9:00", "10:00", "11:00"].map((t, i) => (
        <span
          key={t}
          className={`absolute top-[72px] rounded-full px-[10px] py-[5px] font-medium ${T12} ${i === 1 ? "bg-[#F99621] text-[#09090B]" : "bg-[#FAFAFA] text-[#52525B]"}`}
          style={{ left: 16 + i * 72 }}
        >
          {t}
        </span>
      ))}
      <span
        className={`absolute inset-x-[16px] top-[112px] rounded-[10px] bg-[#17110C] py-[9px] text-center font-medium text-white ${T12}`}
      >
        Confirm interview
      </span>
    </div>
  );
}

function Placement() {
  return (
    <>
      <div
        className={`${BOX} left-[26px] top-0 h-[110px] w-[238px]`}
        style={vars({ "--d": "2.9s" })}
      >
        <Person img="placed" title="Placed · Day 7" sub="U.S. restoration company" />
        <span className="absolute inset-x-[16px] top-[74px] h-[6px] rounded-[3px] bg-[#0B7F48]" />
        <p className={`absolute left-[16px] top-[86px] text-[#0B6E41] ${T12}`}>Training complete</p>
      </div>
      <p
        className={`pd-pill absolute left-[26px] top-[166px] flex h-[52px] w-[238px] items-center gap-[10px] rounded-[14px] bg-[#17120D] px-[16px] font-medium text-white text-[14px] leading-[20px]`}
      >
        <svg width="16" height="16" viewBox="0 0 18 18">
          <path d="M9 0L11.2 6.8L18 9L11.2 11.2L9 18L6.8 11.2L0 9L6.8 6.8Z" fill="#fff" />
        </svg>
        Your placement
      </p>
      <svg
        width="23"
        height="55"
        viewBox="-1.5 -1 23 55"
        fill="none"
        className="pd-arrow absolute left-[28.5px] top-[111px]"
      >
        <path
          d="M20.32 0C-5.68 16.8 -5.68 42 14.32 53M6.32 49L14.32 53L10.32 44"
          stroke="#18181B"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </>
  );
}

const STEPS: { t: string; d: string; Art: () => ReactNode }[] = [
  {
    t: "Submit Application",
    d: "Tell us about your background, your industry and the role you want.",
    Art: Submit,
  },
  {
    t: "Video Audition",
    d: "Record a 1-minute video so we can hear how you communicate.",
    Art: Audition,
  },
  {
    t: "Get Interviewed",
    d: "Meet our team for a conversation about your skills and goals.",
    Art: Interview,
  },
  {
    t: "Programme & Placement",
    d: "Complete industry training, then get placed with a U.S. business.",
    Art: Placement,
  },
];

export default function Steps() {
  return (
    <section
      aria-labelledby="pdp-steps"
      className="overflow-hidden bg-[linear-gradient(104deg,#F99621_14.3%,#F7B54A_53.6%,#FFE3B8_85.7%)] lg:bg-[linear-gradient(155.8deg,#F99621_14.3%,#F7B54A_53.6%,#FFE3B8_85.7%)]"
    >
      <div className="desk-zoom px-[24px] py-[48px] lg:px-0 lg:pb-[112px] lg:pt-[96px]">
        <div className="flex flex-col items-start lg:items-center">
          <span className="rounded-full bg-white px-[16px] py-[7px] text-[14px] font-medium leading-[20px] text-[#17110C]">
            How to apply
          </span>
          <h2
            id="pdp-steps"
            className="mt-[16px] text-[35px] font-bold leading-[44px] tracking-[-0.35px] text-white lg:mt-[18px] lg:text-[48px] lg:leading-[56px] lg:tracking-[-0.48px]"
          >
            4 easy steps to your placement
          </h2>
          <p className="mt-[16px] text-[18px] leading-[23px] text-white/[0.85] lg:w-[760px] lg:text-center lg:leading-[28px]">
            Apply, audition, interview and train. Our team guides you from your first submission to
            a real, paid role with a U.S. business.
          </p>
        </div>
        <div className="mt-[16px] flex flex-col items-center gap-[12px] lg:mx-auto lg:mt-[56px] lg:w-[1208px] lg:flex-row lg:gap-[16px]">
          {STEPS.map(({ t, d, Art }, i) => (
            <Play key={t} amount={0.3}>
              <div className="gt-in" style={vars({ "--d": `${0.1 + i * 0.15}s`, "--y": "40px" })}>
                <article className="relative h-[420px] w-[290px] rounded-[18px] bg-white/[0.22] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.6)] backdrop-blur-[12px] max-[337px]:[zoom:0.93]">
                  <h3 className="absolute left-[22px] top-[24px] max-w-[220px] text-[16px] font-semibold leading-[24px] text-white lg:text-[20px] lg:leading-[28px]">
                    {t}
                  </h3>
                  <span
                    aria-hidden
                    className="absolute right-[22px] top-[24px] text-[16px] font-semibold leading-[24px] text-white lg:text-[20px] lg:leading-[28px]"
                  >
                    {i + 1}
                  </span>
                  <p
                    className={`absolute left-[22px] w-[246px] text-[14px] leading-[20px] text-white/80 ${i === 3 ? "top-[62px] lg:top-[90px]" : "top-[62px]"}`}
                  >
                    {d}
                  </p>
                  <div aria-hidden className="absolute inset-x-0 bottom-0 h-[220px]">
                    <Art />
                  </div>
                </article>
              </div>
            </Play>
          ))}
        </div>
      </div>
    </section>
  );
}
