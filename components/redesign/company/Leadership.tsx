"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// Figma: Company › "Leadership Team" (1440×1049.8; Mobile 390×649). One leader is shown large and
// the others as narrow strips beside them. Here the strips are buttons: the row steps to the next
// leader every few seconds while on screen (paused on hover or focus), or on click.
// The Figma photos are stock placeholders, so the team's real photos and roles are used.

const LEADERS = [
  { name: "Sadiq Isu", role: "Founder/CEO", img: "sadiq-isu.webp", bio: "Restoration industry veteran turned outsourcing leader, built on 20+ years of experience." },
  { name: "Abdul Isu", role: "Chairman/Co-Founder", img: "abdul.jpg", bio: "Global business leader with roots in corporate America, venture capital and the sciences." },
  { name: "Thompson Opurum", role: "Director, Operations", img: "tommy.webp", bio: "PMP-certified operator with 15+ years across projects, logistics and supply chain." },
  { name: "Gina Isu", role: "Director of Marketing", img: "gina-isu.webp", bio: "Lifelong entrepreneur shaping how All Talentz shows up for the businesses it serves." },
  { name: "Michael Nwoseh", role: "Business and Digital Solutions Director", img: "michael.webp", bio: "Growth strategist with over a decade of moving businesses to their next stage." },
];
const src = (f: string) => `/redesign-25/teams/${f}`;
const STEP_MS = 5000;

// Who is shown: steps on its own while visible, unless paused.
function useRotation(box: React.RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce || paused) return;
    let id = 0;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(id);
      if (e.isIntersecting) id = window.setInterval(() => setActive((a) => (a + 1) % LEADERS.length), STEP_MS);
    });
    io.observe(box.current!);
    return () => {
      io.disconnect();
      window.clearInterval(id);
    };
  }, [box, paused, reduce, active]);
  return { active, setActive, setPaused };
}

function Bio({ i, mobile }: { i: number; mobile?: boolean }) {
  const l = LEADERS[i];
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className={mobile ? "flex flex-col gap-[16px]" : "flex flex-col"}
        aria-live="polite"
      >
        <h3
          className={`font-medium text-[#18181B] ${
            mobile ? "text-[31px] leading-[39px] tracking-[-1.55px]" : "text-[43px] leading-[73.7px] tracking-[-2.15px]"
          }`}
        >
          {l.name}
        </h3>
        <p className={`text-[16.1px] font-medium leading-[21px] text-[#71717A] ${mobile ? "" : "mt-[16.1px]"}`}>{l.role}</p>
        <p className={`text-[18.8px] font-medium leading-[24px] text-[#71717A] ${mobile ? "min-h-[72px]" : "mt-[16.1px] w-[393px]"}`}>{l.bio}</p>
      </motion.div>
    </AnimatePresence>
  );
}

function Desktop() {
  const box = useRef<HTMLDivElement>(null);
  const { active, setActive, setPaused } = useRotation(box);
  return (
    <div ref={box} className="absolute left-[79.8px] top-[175.8px] h-[698.1px] w-[1280.3px] bg-white">
      <span aria-hidden className="absolute left-[89.8px] top-[79.2px] h-[3.6px] w-[164.5px] bg-[#F99621]" />
      <h2 id="co-leaders" className="absolute left-[89.8px] top-[90.9px] text-[43px] font-medium leading-[64.6px] tracking-[-2.15px] text-[#18181B]">
        Leadership Team
      </h2>
      <p className="absolute left-[89.8px] top-[163.5px] w-[653px] text-[16.1px] font-medium leading-[21px] text-[#71717A]">
        The people driving All Talentz forward — across strategy, operations, and growth.
      </p>
      <div className="absolute left-[89.8px] top-[326px]">
        <Bio i={active} />
      </div>
      <div
        className="absolute left-[529.8px] top-[289.8px] flex h-[326.9px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {LEADERS.map((l, i) => {
          const on = i === active;
          return (
            <button
              key={l.name}
              type="button"
              aria-pressed={on}
              aria-label={`Show ${l.name}, ${l.role}`}
              onClick={() => setActive(i)}
              className="group relative h-full overflow-hidden outline-none transition-[width] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F99621] motion-reduce:transition-none"
              style={{ width: on ? 325.9 : 93.2 }}
            >
              <Image
                src={src(l.img)}
                alt=""
                fill
                sizes="326px"
                className={`object-cover object-[50%_18%] transition-[filter] duration-700 ${on ? "" : "brightness-[0.92] grayscale group-hover:brightness-100"}`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Mobile() {
  const box = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const { active, setActive, setPaused } = useRotation(box);
  const fromScroll = useRef(false);

  // Keep the row and the shown leader in step both ways.
  useEffect(() => {
    if (fromScroll.current) {
      fromScroll.current = false;
      return;
    }
    const r = row.current!;
    r.scrollTo({ left: active * 252, behavior: "smooth" });
  }, [active]);

  return (
    <div ref={box} className="flex flex-col gap-[16px]">
      <div
        ref={row}
        className="-mr-[24px] flex snap-x snap-mandatory gap-[12px] overflow-x-auto pr-[24px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onTouchStart={() => setPaused(true)}
        onScroll={(e) => {
          const i = Math.round(e.currentTarget.scrollLeft / 252);
          if (i !== active && i < LEADERS.length) {
            fromScroll.current = true;
            setActive(i);
          }
        }}
      >
        {LEADERS.map((l, i) => (
          <button
            key={l.name}
            type="button"
            aria-pressed={i === active}
            aria-label={`Show ${l.name}, ${l.role}`}
            onClick={() => setActive(i)}
            className="relative h-[260px] w-[240px] shrink-0 snap-start overflow-hidden rounded-[20px]"
          >
            <Image src={src(l.img)} alt="" fill sizes="240px" className="object-cover object-[50%_18%]" />
          </button>
        ))}
      </div>
      <Bio i={active} mobile />
    </div>
  );
}

export default function Leadership() {
  return (
    <section aria-labelledby="co-leaders" className="relative bg-[linear-gradient(90deg,#F9F2EB,#F5F4F4)]">
      <div className="flex flex-col gap-[16px] px-[24px] py-[48px] lg:hidden">
        <h2 className="text-[31px] font-medium leading-[39px] tracking-[-1.55px] text-[#18181B]">Leadership Team</h2>
        <p className="text-[16.1px] font-medium leading-[21px] text-[#71717A]">
          The people driving All Talentz forward — across strategy, operations, and growth.
        </p>
        <Mobile />
      </div>

      <div className="desk-zoom relative hidden h-[1049.8px] lg:block">
        <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
          <Desktop />
        </div>
      </div>
    </section>
  );
}
