"use client";

import { motion, useMotionValue, useMotionValueEvent, useSpring, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Button from "@/components/redesign/Button";
import { ROUTES } from "@/lib/redesign/routes";

// Figma: Hire Talentz › Custom request — Desktop (246:2202) 1440×940, Mobile (1030:23643) 390×1032.
// Static in the prototype; the button goes to Contact (440:6909). On desktop the ribbons draw
// themselves as the section scrolls in, and each tile pops in when its ribbon reaches it.

// Tiles: [file, label, x, y, rotation, ribbon, drawn fraction at which it appears], in the desktop
// frame (rotation about the top-left corner).
const TILES = [
  ["video-editor", "Video Editor", 70, 250, 6, "top", 0.22],
  ["executive-assistant", "Executive Assistant", 620, 110, 0, "top", 0.72],
  ["recruiter", "Recruiter", 1180, 250, -6, "top", 0.98],
  ["graphic-designer", "Graphic Designer", 200, 620, -5, "bottom", 0.04],
  ["hr-coordinator", "HR Coordinator", 650, 720, 0, "bottom", 0.36],
  ["sales-representative", "Sales Representative", 1050, 560, 7, "bottom", 0.66],
] as const;

const HEADING = (
  <>
    Don&apos;t see your role?
    <br />
    We source beyond our listed verticals.
  </>
);
const BODY =
  "Need an executive assistant, recruiter, video editor or another specialist? Tell us the role and we'll source, vet and match the right person.";

function RolePill({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex h-[38px] items-center whitespace-nowrap rounded-full bg-[#F99621] px-[16px] text-[14px] font-medium leading-[20px] text-[#09090B] shadow-[0_8px_18px_rgba(153,77,0,0.25)] ${className}`}
    >
      Executive Assistant
    </span>
  );
}

function Tile({ file, size }: { file: string; size: number }) {
  return (
    <Image
      src={`/redesign/hire/tile-${file}.webp`}
      alt=""
      width={size}
      height={size}
      sizes={`${size}px`}
      className="rounded-[16px] object-cover"
      style={{ width: size, height: size }}
    />
  );
}

function Mobile() {
  return (
    <div className="flex flex-col gap-[16px] bg-[#FFFCF8] px-[24px] py-[48px] lg:hidden">
      <p className="text-[14px] font-medium leading-[18px] text-[#A65A08]">Custom requests</p>
      <h2 className="text-center text-[37px] font-medium leading-[46px] tracking-[-0.925px] text-[#18181B]">{HEADING}</h2>
      <p className="text-center text-[18px] leading-[23px] text-[#52525B]">{BODY}</p>
      <div className="flex gap-[10px]">
        <Tile file="recruiter" size={166} />
        <Tile file="video-editor" size={166} />
      </div>
      <div className="flex gap-[10px]">
        <Tile file="executive-assistant" size={150} />
        <Tile file="sales-representative" size={150} />
      </div>
      <div className="flex gap-[10px]">
        <Tile file="graphic-designer" size={166} />
        <Tile file="hr-coordinator" size={166} />
      </div>
      <div>
        <RolePill />
      </div>
      <div>
        <Button href={ROUTES.contact}>Make a custom request</Button>
      </div>
    </div>
  );
}

// Scroll progress of an element: 0 when its top reaches `from` (fraction of the viewport height),
// 1 when its bottom reaches `to`. Measured with getBoundingClientRect so it stays right under the
// .desk-zoom CSS zoom on 1024–1439px screens.
function useScrollDraw(from: number, to: number) {
  const ref = useRef<SVGSVGElement>(null);
  const progress = useMotionValue(0);
  // The line eases toward the scroll position instead of jumping with each wheel step
  // (like GSAP's scrub: 1), so it keeps gliding smoothly between scroll events.
  const smooth = useSpring(progress, { stiffness: 90, damping: 26, mass: 0.6, restDelta: 0.0002 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      progress.set(1);
      smooth.jump(1);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      if (!r.height) return; // hidden below lg
      const vh = window.innerHeight;
      const start = vh * from;
      const span = start - (vh * to - r.height);
      progress.set(Math.min(1, Math.max(0, (start - r.top) / span)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [from, to, progress, smooth]);
  return [ref, smooth] as const;
}

// Pops in once the ribbon has been drawn past `at`, and back out if the user scrolls back up.
function useReached(progress: MotionValue<number>, at: number) {
  const [shown, setShown] = useState(false);
  useMotionValueEvent(progress, "change", (v) => setShown(v >= at));
  useEffect(() => setShown(progress.get() >= at), [progress, at]);
  return shown;
}

const POP = { type: "spring", stiffness: 260, damping: 20 } as const;

function RibbonTile({ tile, progress }: { tile: (typeof TILES)[number]; progress: MotionValue<number> }) {
  const [file, label, x, y, rot, , at] = tile;
  const shown = useReached(progress, at);
  return (
    <div className="absolute h-[150px] w-[150px]" style={{ left: x, top: y, transform: rot ? `rotate(${rot}deg)` : undefined, transformOrigin: "0 0" }}>
      <motion.div
        className="relative h-full w-full overflow-hidden rounded-[24px] shadow-[0_18px_36px_rgba(77,38,0,0.18)]"
        initial={false}
        animate={shown ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.6, y: 24 }}
        transition={POP}
      >
        <Image src={`/redesign/hire/tile-${file}.webp`} alt={label} fill sizes="150px" className="object-cover" />
        <span aria-hidden className="absolute inset-0 rounded-[24px] shadow-[inset_0_0_0_4px_#fff]" />
      </motion.div>
    </div>
  );
}

function Ribbon({
  svgRef,
  progress,
  d,
  className,
  w,
  h,
}: {
  svgRef: React.RefObject<SVGSVGElement | null>;
  progress: MotionValue<number>;
  d: string;
  className: string;
  w: number;
  h: number;
}) {
  // A round cap at length 0 would still paint a dot, so hide the path until it starts drawing.
  const opacity = useTransform(progress, [0, 0.01], [0, 1]);
  return (
    <svg ref={svgRef} aria-hidden width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none" className={`absolute overflow-visible ${className}`}>
      <motion.path d={d} stroke="#F99621" strokeWidth="44" strokeLinecap="round" strokeLinejoin="round" style={{ pathLength: progress, opacity }} />
    </svg>
  );
}

function Desktop() {
  const [topRef, top] = useScrollDraw(0.9, 0.55);
  const [bottomRef, bottom] = useScrollDraw(0.95, 1.05);
  const pill = useReached(top, 0.8);
  return (
    <div className="desk-zoom relative hidden lg:block">
      <div className="relative h-[940px] overflow-hidden rounded-t-[48px] bg-[#FFFCF8] shadow-[0_-24px_60px_rgba(102,51,0,0.14)]">
        <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
          <span aria-hidden className="absolute left-[-360px] top-[-420px] h-[820px] w-[820px] rounded-full bg-[#FFF6EB]" />
          <span aria-hidden className="absolute left-[1060px] top-[-380px] h-[760px] w-[760px] rounded-full bg-[#FFF6EB]" />

          <Ribbon svgRef={topRef} progress={top} w={1020} h={273} className="left-[-80px] top-[40px]" d="M0 160C220 80 400 330 640 260C860 196 900 40 1020 0" />
          <Ribbon
            svgRef={bottomRef}
            progress={bottom}
            w={1105}
            h={410}
            className="left-[250px] top-[600px]"
            d="M0 109.67C160 -10.33 330 179.67 560 129.67C760 85.67 820 -50.33 1000 19.67C1150 79.67 1110 289.67 1060 409.67"
          />

          {TILES.map((t) => (
            <RibbonTile key={t[0]} tile={t} progress={t[5] === "top" ? top : bottom} />
          ))}

          <motion.div
            aria-hidden
            className="absolute left-[728px] top-[138px]"
            initial={false}
            animate={pill ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: -16, y: 12 }}
            transition={{ ...POP, delay: pill ? 0.15 : 0 }}
          >
            <RolePill className="absolute left-[2px] top-0" />
            <svg width="16" height="23" viewBox="0 0 16 23" className="absolute left-0 top-[30px] overflow-visible">
              <path d="M0 0L0 20L5.5 15L9 23L12 22L8.5 14L16 14L0 0Z" fill="#18181B" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          </motion.div>

          <div className="absolute inset-x-0 top-[318px] flex flex-col items-center text-center">
            <p className="text-[14px] font-medium leading-[20px] text-[#A65A08]">Custom requests</p>
            <h2 className="mt-[10px] w-[875px] text-[52px] font-medium leading-[60px] tracking-[-1.3px] text-[#18181B]">{HEADING}</h2>
            <p className="mt-[20px] w-[600px] text-[18px] leading-[28px] text-[#52525B]">{BODY}</p>
            <Button href={ROUTES.contact} className="mt-[32px] w-[252px]">
              Make a custom request
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CustomRequest() {
  return (
    <section aria-label="Custom requests" className="relative z-10">
      <Mobile />
      <Desktop />
    </section>
  );
}
