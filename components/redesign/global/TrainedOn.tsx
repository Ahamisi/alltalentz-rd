"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// Figma: Our Global Talentz › "Trained on" (1440×860; Mobile 390×1252). Four topics sit on a 900px
// radius arc. Figma shows the first one lit; scrolling through the section draws the arc in orange
// and lights each topic as it passes the middle of the screen.

const TOPICS = [
  {
    t: ["American Culture & Accent Class"],
    d: "Clear, confident communication with US clients and customers.",
    x: 603,
    y: 119,
  },
  {
    t: ["Project Management/", "Coordination"],
    d: "Keeping tasks, timelines and teams on track.",
    x: 646.6,
    y: 313.2,
  },
  {
    t: ["Advanced Excel"],
    d: "Reporting, data cleanup and spreadsheet automation.",
    x: 646.6,
    y: 510.8,
  },
  {
    t: ["IICRC standards"],
    d: "Industry certification for restoration and cleaning work.",
    x: 603,
    y: 705,
  },
];
// The visible part of the circle centred at (-220, 440).
const ARC = "M565.1 0A900 900 0 0 1 576 860";
const LINE = 0.6; // share of the viewport height where a topic lights up

function Num({ i, on }: { i: number; on: boolean }) {
  return (
    <span
      data-topic
      aria-hidden
      className={`flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full border-[1.2px] text-[20px] leading-[26px] text-[#18181B] transition-colors duration-500 ${on ? "border-[#F99621] bg-[#F99621]" : "border-[#5A2A1A]/60 bg-white"}`}
    >
      0{i + 1}
    </span>
  );
}
const Title = ({ t }: { t: string[] }) => (
  <>
    {t[0]}
    {t[1] && <wbr />}
    {t[1]}
  </>
);

// The last topic whose number has passed the line; the arc is drawn up to the line itself.
function useScrolledTopic() {
  const box = useRef<HTMLDivElement>(null);
  const arc = useRef<SVGPathElement>(null);
  const [at, setAt] = useState(0);
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = box.current;
      if (!el || !el.offsetParent) return; // the hidden breakpoint
      const line = innerHeight * LINE;
      let now = 0;
      el.querySelectorAll("[data-topic]").forEach((n, i) => {
        const r = n.getBoundingClientRect();
        if (r.top + r.height / 2 <= line) now = i;
      });
      setAt(now);
      const r = el.getBoundingClientRect();
      const k = Math.min(1, Math.max(0, (line - r.top) / r.height));
      arc.current?.style.setProperty("stroke-dashoffset", String(1 - k));
    };
    const queue = () => {
      raf ||= requestAnimationFrame(read);
    };
    read();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
    };
  }, []);
  return { box, arc, at };
}

function Mobile() {
  const { box, at } = useScrolledTopic();
  return (
    <div ref={box} className="relative flex flex-col gap-[16px] px-[24px] py-[48px]">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 border-x border-[#5A2A1A]/[0.12]"
      />
      <h2 className="text-[35px] leading-[44px] tracking-[-0.7px] text-[#18181B]">
        What All Talentz
        <br />
        professionals are
        <br />
        trained on.
      </h2>
      <div className="relative h-[342px] overflow-hidden rounded-[20px]">
        <Image
          src="/redesign/global/trained.webp"
          alt="Professional with a headset working at a laptop"
          fill
          sizes="342px"
          className="object-contain"
        />
      </div>
      <ol className="flex flex-col gap-[16px]">
        {TOPICS.map((s, i) => (
          <li key={s.d} className="flex flex-col gap-[16px]">
            <Num i={i} on={i === at} />
            <h3 className="text-[22px] leading-[29px] text-[#18181B]">
              <Title t={s.t} />
            </h3>
            <p className="font-geist-mono text-[12px] leading-[15px] text-[#52525B]">{s.d}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Desktop() {
  const { box, arc, at } = useScrolledTopic();
  return (
    <div ref={box} className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
      <span
        aria-hidden
        className="absolute inset-y-0 left-[64px] w-[1312px] border-x border-[#5A2A1A]/[0.12]"
      />
      <h2
        id="gt-trained"
        className="absolute left-[146px] top-[104px] text-[48px] leading-[56px] tracking-[-0.96px] text-[#18181B]"
      >
        What All Talentz
        <br />
        professionals are
        <br />
        trained on.
      </h2>
      <Image
        src="/redesign/global/trained.webp"
        alt="Professional with a headset working at a laptop"
        width={840}
        height={840}
        sizes="420px"
        className="absolute left-[180px] top-[380px] h-[420px] w-[420px] object-contain"
      />
      <svg
        width="720"
        height="860"
        viewBox="0 0 720 860"
        className="absolute left-0 top-0"
        fill="none"
        aria-hidden
      >
        <path d={ARC} stroke="#5A2A1A" strokeOpacity="0.35" strokeWidth="1.2" />
        <path
          ref={arc}
          d={ARC}
          stroke="#F99621"
          strokeWidth="2"
          pathLength={1}
          strokeDasharray="1 1"
          strokeDashoffset={1}
        />
      </svg>
      <ol>
        {TOPICS.map((s, i) => (
          <li key={s.d} className="absolute" style={{ left: s.x, top: s.y }}>
            <Num i={i} on={i === at} />
            <h3 className="absolute left-[84px] top-[-2px] whitespace-nowrap text-[24px] leading-[31px] text-[#18181B]">
              {s.t.join("")}
            </h3>
            <p className="absolute left-[84px] top-[34px] w-[380px] font-geist-mono text-[12px] leading-[18px] text-[#52525B]">
              {s.d}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function TrainedOn() {
  return (
    <section aria-labelledby="gt-trained" className="relative overflow-hidden bg-white">
      <div className="lg:hidden">
        <Mobile />
      </div>
      <div className="desk-zoom relative hidden h-[860px] lg:block">
        <Desktop />
      </div>
    </section>
  );
}
