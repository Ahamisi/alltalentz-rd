import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import Play from "@/components/redesign/Play";

// Figma: Agency › The Process (1440×1134; Mobile 390×1518). Four glass cards, each with a 592×230
// vignette (shown at 0.85 on mobile). They follow Figma's motion timeline (globals.css `ag-*`): the cards
// rise in one after another, each scene enters once, then repeats every 3s while on screen.

const v = (o: Record<string, number | string>) => o as CSSProperties;
const bubble =
  "absolute rounded-[22px] bg-white/[0.06] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)]";

const Dots = () => (
  <span className="flex h-full items-center justify-center gap-[6px]">
    {[0, 1, 2].map((d) => (
      <span key={d} className="h-[8px] w-[8px] rounded-full bg-white/[0.85]" />
    ))}
  </span>
);

function Discovery() {
  return (
    <>
      <span
        className={`${bubble} ag-bubble`}
        style={v({ left: 150, top: 40, width: 110, height: 52, "--i": 0 })}
      />
      <span
        className={`${bubble} ag-bubble`}
        style={v({ left: 340, top: 52, width: 100, height: 48, "--i": 1 })}
      >
        <Dots />
      </span>
      <span
        className={`${bubble} ag-bubble`}
        style={v({ left: 132, top: 140, width: 96, height: 48, "--i": 2 })}
      >
        <Dots />
      </span>
      <span
        className={`${bubble} ag-bubble`}
        style={v({ left: 350, top: 140, width: 120, height: 56, "--i": 3 })}
      />
      <span className="ag-avatar absolute left-[254px] top-[78px] h-[84px] w-[84px] overflow-hidden rounded-full bg-[#F99621] shadow-[0_0_30px_rgba(249,150,33,0.55)]">
        <Image
          src="/redesign/agency/avatar.webp"
          alt=""
          fill
          sizes="84px"
          className="object-cover"
        />
        <span className="absolute inset-0 rounded-full shadow-[inset_0_0_0_4px_#F99621]" />
      </span>
    </>
  );
}

function TeamDesign() {
  return (
    <>
      <span className={`${bubble} left-[150px] top-[76px] h-[52px] w-[320px] rounded-[26px]`}>
        <span className="absolute left-[62px] top-[14px] text-[16px] leading-[24px] text-white/[0.55]">
          Medical biller…
        </span>
        <span className="ag-match absolute left-[237px] top-[7px] flex h-[38px] w-[76px] items-center justify-center rounded-full bg-[#F99621] text-[14px] font-medium leading-[20px] text-[#171210] shadow-[0_0_20px_rgba(249,150,33,0.5)]">
          Match
        </span>
      </span>
      <span className="ag-lens absolute left-[118px] top-[52px] h-[140px] w-[100px]">
        <span className="absolute left-0 top-0 h-[96px] w-[96px] rounded-full bg-[#F99621]/[0.06] shadow-[inset_0_0_0_2.5px_#F99621,0_0_18px_rgba(249,150,33,0.45)]" />
        <span className="absolute left-[78px] top-[86px] h-[44px] w-[16px] origin-top-left rotate-[-40deg] rounded-[8px] bg-[#F99621] shadow-[0_0_20px_rgba(249,150,33,0.6)]" />
      </span>
    </>
  );
}

function Deployment() {
  // Top left, top right, bottom left, bottom right: they snap on in this order.
  const corners = [
    [191.5, 45.5],
    [391.5, 45.5],
    [191.5, 163.5],
    [391.5, 163.5],
  ];
  return (
    <>
      <span className="ag-frame absolute left-[196px] top-[50px] h-[118px] w-[200px] bg-[#F99621]/[0.04] shadow-[inset_0_0_0_1.5px_#F99621]" />
      {corners.map(([left, top], i) => (
        <span
          key={i}
          className="ag-corner absolute h-[9px] w-[9px] bg-[#171210] shadow-[inset_0_0_0_1.5px_#F99621]"
          style={v({ left, top, "--i": i })}
        />
      ))}
      <span className="ag-live absolute left-[256.5px] top-[182px] bg-[#F99621] px-[8px] py-[3px] text-[12px] font-medium leading-[16px] text-[#171210] shadow-[0_0_14px_rgba(249,150,33,0.5)]">
        Live · Day 7
      </span>
      <svg
        width="18"
        height="19"
        viewBox="0 0 18 19"
        fill="none"
        className="ag-cursor absolute left-[334px] top-[102px] overflow-visible"
      >
        <path d="M0 0L18 7L9 10L6 19Z" stroke="#F99621" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </>
  );
}

function Management() {
  return (
    <>
      <span
        aria-hidden
        className="absolute left-[156px] top-[50px] h-[151px] w-[281px]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(249,150,33,0.25) 1px, transparent 1px), linear-gradient(180deg, rgba(249,150,33,0.25) 1px, transparent 1px)",
          backgroundSize: "40px 37.5px",
        }}
      />
      <svg
        width="286"
        height="112"
        viewBox="-3 -3 286 112"
        fill="none"
        aria-hidden
        className="absolute left-[153px] top-[59px] overflow-visible"
      >
        <path
          className="ag-line"
          pathLength={1}
          d="M0 106C40 98 60 76 100 78C140 80 160 46 200 38C230 32 250 10 280 0"
          stroke="#F99621"
          strokeWidth="3"
          strokeLinecap="round"
          style={{ filter: "drop-shadow(0 0 8px rgba(249,150,33,0.6))" }}
        />
      </svg>
      <span className="ag-end absolute left-[429px] top-[55px] h-[14px] w-[14px] rounded-full bg-[#F99621] shadow-[inset_0_0_0_3px_#171210,0_0_20px_rgba(249,150,33,0.8)]" />
      <span className="ag-support absolute left-[156px] top-[42px] rounded-full bg-white/[0.08] px-[10px] py-[4px] text-[12px] font-medium leading-[16px] text-white/[0.85] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)]">
        24/7 support
      </span>
    </>
  );
}

const STEPS: { n: string; title: string; body: string; art: ReactNode }[] = [
  {
    n: "01",
    title: "Discovery call",
    body: "We learn your business, your needs, and your timeline.",
    art: <Discovery />,
  },
  {
    n: "02",
    title: "Team Design",
    body: "We match the right professionals to your brief.",
    art: <TeamDesign />,
  },
  {
    n: "03",
    title: "Deployment",
    body: "Your team is operational within 7 days.",
    art: <Deployment />,
  },
  {
    n: "04",
    title: "Ongoing Management",
    body: "We monitor performance and support you",
    art: <Management />,
  },
];

const card =
  "relative overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,rgba(255,178,102,0.1),rgba(255,255,255,0.03))] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-[30px]";

function Step({ s, i, mobile }: { s: (typeof STEPS)[number]; i: number; mobile?: boolean }) {
  return (
    <div
      className={`${card} ${mobile ? "h-[320px] w-full" : "h-[380px] w-[592px]"} ag-step`}
      style={v({ "--d": `${0.1 + i * 0.15}s` })}
    >
      <span
        className={`absolute text-[12px] font-medium leading-[16px] text-[#F99621]/90 ${mobile ? "left-[20px] top-[18px]" : "left-[28px] top-[26px]"}`}
      >
        {s.n}
      </span>
      <div
        aria-hidden
        className={`absolute h-[230px] w-[592px] ${mobile ? "left-1/2 top-[8px] -translate-x-1/2 scale-[0.85] origin-top" : "left-0 top-0"}`}
      >
        {s.art}
      </div>
      <div
        className={`absolute inset-x-0 flex flex-col items-center text-center ${mobile ? "top-[216px] gap-[6px] px-[26px]" : "top-[252px] gap-[12px]"}`}
      >
        <h3
          className={`font-semibold text-white ${mobile ? "text-[22px] leading-[28px]" : "text-[24px] leading-[32px]"}`}
        >
          {s.title}
        </h3>
        <p
          className={`text-white/60 ${mobile ? "text-[15px] leading-[22px]" : "w-[400px] text-[16px] leading-[24px]"}`}
        >
          {s.body}
        </p>
      </div>
    </div>
  );
}

export default function Process() {
  return (
    <section aria-labelledby="ag-process" className="relative overflow-hidden bg-[#171210]">
      <div className="relative flex flex-col gap-[16px] px-[24px] py-[48px] lg:hidden">
        <span
          aria-hidden
          className="absolute left-[-120px] top-[160px] h-[320px] w-[380px] rounded-full bg-[#F99621] opacity-[0.12] blur-[160px]"
        />
        <span
          aria-hidden
          className="absolute left-[60px] top-[900px] h-[320px] w-[380px] rounded-full bg-[#F99621] opacity-10 blur-[160px]"
        />
        <p className="text-center text-[14px] font-medium leading-[18px] text-[#F99621]">
          How it works
        </p>
        <h2 className="text-center text-[35px] font-bold leading-[44px] tracking-[-0.35px] text-white">
          The Process
        </h2>
        {STEPS.map((s, i) => (
          <Play key={s.n} amount={0.3} style={v({ "--o": `${i * 0.15}s` })}>
            <Step s={s} i={i} mobile />
          </Play>
        ))}
      </div>

      <div className="desk-zoom relative hidden h-[1134px] lg:block">
        <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
          <span
            aria-hidden
            className="absolute left-[200px] top-[260px] h-[420px] w-[520px] rounded-full bg-[#F99621] opacity-[0.12] blur-[160px]"
          />
          <span
            aria-hidden
            className="absolute left-[760px] top-[620px] h-[420px] w-[560px] rounded-full bg-[#F99621] opacity-10 blur-[160px]"
          />
          <p className="absolute inset-x-0 top-[96px] text-center text-[14px] font-medium leading-[20px] text-[#F99621]">
            How it works
          </p>
          <h2
            id="ag-process"
            className="absolute inset-x-0 top-[126px] text-center text-[48px] font-bold leading-[56px] tracking-[-0.48px] text-white"
          >
            The Process
          </h2>
          <Play
            amount={0.3}
            className="absolute left-[116px] top-[238px] grid grid-cols-[592px_592px] gap-[24px]"
          >
            {STEPS.map((s, i) => (
              <Step key={s.n} s={s} i={i} />
            ))}
          </Play>
        </div>
      </div>
    </section>
  );
}
