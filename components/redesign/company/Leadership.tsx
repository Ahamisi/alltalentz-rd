"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import Play from "@/components/redesign/Play";

// Figma: Company › "Leadership Team" (1440×1049.8; Mobile 390×649). One leader is shown large with the
// next four as narrow grey strips. As in Figma's motion timeline the slots stay put and rise in once, and
// the people crossfade through them (0.6s) every few seconds while on screen, paused on hover or focus.
// Clicking a strip brings that person to the front. Figma holds 2.6s, but its text never changes; ours
// does, so STEP_MS leaves time to read it. Figma's photos are stock, so the team's real ones are used.

// `face` is the x of the face in the 326px photo, so the 93px strips centre on it.
const LEADERS = [
  {
    name: "Sadiq Isu",
    role: "Founder/CEO",
    img: "sadiq-isu.webp",
    face: 150,
    bio: "Restoration industry veteran turned outsourcing leader, built on 20+ years of experience.",
  },
  {
    name: "Abdul Isu",
    role: "Chairman/Co-Founder",
    img: "abdul.jpg",
    face: 170,
    bio: "Global business leader with roots in corporate America, venture capital and the sciences.",
  },
  {
    name: "Thompson Opurum",
    role: "Director, Operations",
    img: "tommy.webp",
    face: 174,
    bio: "PMP-certified operator with 15+ years across projects, logistics and supply chain.",
  },
  {
    name: "Gina Isu",
    role: "Director of Marketing",
    img: "gina-isu.webp",
    face: 163,
    bio: "Lifelong entrepreneur shaping how All Talentz shows up for the businesses it serves.",
  },
  {
    name: "Michael Nwoseh",
    role: "Business and Digital Solutions Director",
    img: "michael.webp",
    face: 163,
    bio: "Growth strategist with over a decade of moving businesses to their next stage.",
  },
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
      if (e.isIntersecting)
        id = window.setInterval(() => setActive((a) => (a + 1) % LEADERS.length), STEP_MS);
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
            mobile
              ? "text-[31px] leading-[39px] tracking-[-1.55px]"
              : "text-[43px] leading-[73.7px] tracking-[-2.15px]"
          }`}
        >
          {l.name}
        </h3>
        <p
          className={`text-[16.1px] font-medium leading-[21px] text-[#71717A] ${mobile ? "" : "mt-[16.1px]"}`}
        >
          {l.role}
        </p>
        <p
          className={`text-[18.8px] font-medium leading-[24px] text-[#71717A] ${mobile ? "min-h-[72px]" : "mt-[16.1px] w-[393px]"}`}
        >
          {l.bio}
        </p>
      </motion.div>
    </AnimatePresence>
  );
}

function Desktop() {
  const box = useRef<HTMLDivElement>(null);
  const { active, setActive, setPaused } = useRotation(box);
  return (
    <div
      ref={box}
      className="absolute left-[79.8px] top-[175.8px] h-[698.1px] w-[1280.3px] bg-white"
    >
      <span
        aria-hidden
        className="absolute left-[89.8px] top-[79.2px] h-[3.6px] w-[164.5px] bg-[#F99621]"
      />
      <h2
        id="co-leaders"
        className="absolute left-[89.8px] top-[90.9px] text-[43px] font-medium leading-[64.6px] tracking-[-2.15px] text-[#18181B]"
      >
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
        <Play amount={0.3} className="flex">
          {LEADERS.map((_, slot) => {
            const at = (active + slot) % LEADERS.length;
            const cls = "ag-step relative block h-full overflow-hidden";
            const style = { "--d": `${0.1 + slot * 0.12}s`, "--f": "0.6s" } as CSSProperties;
            const photos = LEADERS.map((l, i) => (
              <Image
                key={l.name}
                src={src(l.img)}
                alt=""
                width={326}
                height={327}
                sizes="326px"
                style={{ left: slot ? 46.6 - l.face : 0 }}
                className={`absolute top-0 h-full w-[325.9px] max-w-none object-cover object-[50%_18%] transition-opacity duration-[600ms] ease-[cubic-bezier(0.42,0,0.58,1)] motion-reduce:transition-none ${
                  slot ? "grayscale" : ""
                } ${i === at ? "opacity-100" : "opacity-0"}`}
              />
            ));
            return slot ? (
              <button
                key={slot}
                type="button"
                aria-label={`Show ${LEADERS[at].name}, ${LEADERS[at].role}`}
                onClick={() => setActive(at)}
                className={`${cls} w-[93.2px] outline-none after:absolute after:inset-0 after:transition-colors after:duration-300 hover:after:bg-[#F99621]/20 focus-visible:after:shadow-[inset_0_0_0_4px_#F99621]`}
                style={style}
              >
                {photos}
              </button>
            ) : (
              <div key={slot} className={`${cls} w-[325.9px]`} style={style}>
                {photos}
              </div>
            );
          })}
        </Play>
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
            <Image
              src={src(l.img)}
              alt=""
              fill
              sizes="240px"
              className="object-cover object-[50%_18%]"
            />
          </button>
        ))}
      </div>
      <Bio i={active} mobile />
    </div>
  );
}

export default function Leadership() {
  return (
    <section
      aria-labelledby="co-leaders"
      className="relative bg-[linear-gradient(90deg,#F9F2EB,#F5F4F4)]"
    >
      <div className="flex flex-col gap-[16px] px-[24px] py-[48px] lg:hidden">
        <h2 className="text-[31px] font-medium leading-[39px] tracking-[-1.55px] text-[#18181B]">
          Leadership Team
        </h2>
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
