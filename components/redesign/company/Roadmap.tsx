"use client";

import { useEffect, useRef, useState } from "react";
import { Buildings, CupStar, GraphUp, ShieldCheck, UsersGroup } from "./solar";

// Figma: "Story roadmap" (desktop symbol 357:2…782, 1440×600; mobile 1058:26762…27372, 390×500).
// A 3220-wide road winds through five stops. The prototype steps through Smart Animate variants:
// a scooter rides in and stops before each year while the track pans. On the site the ride is
// driven by scroll: Our Story pins (a [data-pin] wrapper with a sticky child) and the scroll through
// it moves the scooter from its entrance to 2026. The prototype's timings become scroll distance.
// In every variant the scooter sits on the road's centre line, angled along it, so it is placed on
// the real curve each frame instead of being tweened in a straight line between variants.

const ROAD =
  "M0 0C160 0 160 130 320 130C640 130 640 10 960 10C1280 10 1280 140 1600 140C1920 140 1920 0 2240 0C2560 0 2560 120 2880 120C3050 120 3050 0 3220 0";
const ROAD_SEGS = [
  [0, 0, 160, 0, 160, 130, 320, 130],
  [320, 130, 640, 130, 640, 10, 960, 10],
  [960, 10, 1280, 10, 1280, 140, 1600, 140],
  [1600, 140, 1920, 140, 1920, 0, 2240, 0],
  [2240, 0, 2560, 0, 2560, 120, 2880, 120],
  [2880, 120, 3050, 120, 3050, 0, 3220, 0],
];
// The road sits at (-60, 240) in the 3100-wide track.
const ROAD_X = -60;
// Straight run-outs either side so the road reaches the window's edges on wide screens.
const RUN = 1500;
const ROAD_LONG = `M${-RUN} 0L${ROAD.slice(1)}L${3220 + RUN} 0`;
const ROAD_Y = 240;

// Sample the road once: x → [y, angle].
const SAMPLES: [number, number][] = [];
for (const s of ROAD_SEGS) {
  for (let i = 0; i <= 200; i++) {
    const t = i / 200;
    const u = 1 - t;
    SAMPLES.push([
      u * u * u * s[0] + 3 * u * u * t * s[2] + 3 * u * t * t * s[4] + t * t * t * s[6] + ROAD_X,
      u * u * u * s[1] + 3 * u * u * t * s[3] + 3 * u * t * t * s[5] + t * t * t * s[7] + ROAD_Y,
    ]);
  }
}
function onRoad(x: number): [number, number] {
  if (x <= SAMPLES[0][0] || x >= SAMPLES[SAMPLES.length - 1][0]) return [ROAD_Y, 0];
  let lo = 0;
  let hi = SAMPLES.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (SAMPLES[mid][0] < x) lo = mid;
    else hi = mid;
  }
  const [ax, ay] = SAMPLES[lo];
  const [bx, by] = SAMPLES[hi];
  const k = (x - ax) / (bx - ax || 1);
  return [ay + k * (by - ay), (Math.atan2(by - ay, bx - ax) * 180) / Math.PI];
}

// The ten variants up to 2026: where the scooter's wheels touch the road (track x), the track's
// pan, and which stop is reached. Pans differ per breakpoint; the scooter's road positions do not.
const S = [-60, 202, 579, 782, 1221, 1423, 1859, 2062, 2501, 2703];
const PAN = {
  desktop: [0, 0, -60, -262.7, -700, -902.7, -1340, -1542.7, -1660, -1660],
  mobile: [-80, -80, -374, -720, -1057, -1360, -1652, -2000, -2335, -2640],
};
const REACHED = [-1, 0, 0, 1, 1, 2, 2, 3, 3, 4];

const outCubic = (t: number) => 1 - (1 - t) ** 3;
const easeIn = (t: number) => t * t * t * 0.4 + t * t * 0.6; // Figma "Ease in" ≈ cubic-bezier(0.42, 0, 1, 1)
// [pause at the variant before moving, duration, easing] for each step into variant i+1, as in the
// prototype (pauses shortened from 1.8s so the scooter keeps moving as you scroll).
const HOLD = 1;
const STEPS: [number, number, (t: number) => number][] = [
  [0, 1, outCubic],
  [HOLD, 0.85, easeIn],
  [0, 0.85, outCubic],
  [HOLD, 0.85, easeIn],
  [0, 0.85, outCubic],
  [HOLD, 0.85, easeIn],
  [0, 0.85, outCubic],
  [HOLD, 0.85, easeIn],
  [0, 0.85, outCubic],
];
const END_HOLD = 0.6; // stay parked at 2026 for the last stretch of the pin

const STOPS = [
  {
    year: "2022",
    x: 230,
    y: 340,
    Icon: UsersGroup,
    text: "All Talentz begins with a small, mighty team.",
    below: 426,
  },
  {
    year: "2023",
    x: 870,
    y: 220,
    Icon: Buildings,
    text: "Opened our first office. Launched our first bootcamp. Grew to 75.",
    above: 194,
  },
  {
    year: "2024",
    x: 1510,
    y: 350,
    Icon: GraphUp,
    text: "Crossed 300 employees. 100,000+ projects delivered.",
    below: 436,
  },
  {
    year: "2025",
    x: 2150,
    y: 210,
    Icon: ShieldCheck,
    text: "Earned our security certifications and Great Place to Work status.",
    above: 184,
  },
  {
    year: "2026",
    x: 2790,
    y: 330,
    Icon: CupStar,
    text: "Crossed 400 employees. Our 10th PDP bootcamp this year.",
    below: 416,
  },
];
const FLAGS = [
  { x: 580, y: 212.4, c: "#F99621" },
  { x: 1860, y: 212.3, c: "#F7D90F" },
  { x: 2980, y: 209, c: "#F99621" },
];

function Scooter() {
  return (
    <div className="absolute left-0 top-0 h-[58px] w-[76px] [filter:drop-shadow(0_6px_4px_rgba(0,0,0,0.18))]">
      <svg
        width="62"
        height="32"
        viewBox="-1 -1 62 32"
        className="absolute left-[1px] top-[5px]"
        aria-hidden
      >
        <path
          d="M0 26C0 16 10 14 18 14L36 14L44 0L50 0L42 18C52 18 60 22 60 30L0 30L0 26Z"
          fill="#F99621"
          stroke="#000"
          strokeWidth="1"
        />
      </svg>
      <span className="absolute left-[18px] top-[22px] h-[6px] w-[22px] rounded-[3px] bg-[#2A2420]" />
      <span className="absolute left-[52px] top-[10px] h-[4px] w-[12px] rounded-[2px] bg-[#2A2420]" />
      <span className="absolute left-[63px] top-[34px] h-[7px] w-[7px] rounded-full bg-[#FFF3B0] shadow-[0_0_10px_rgba(255,229,128,0.9)]" />
      <span className="absolute left-[8px] top-[38px] h-[18px] w-[18px] rounded-full border-[3px] border-[#F7D774] bg-[#2A2420]" />
      <span className="absolute left-[52px] top-[38px] h-[18px] w-[18px] rounded-full border-[3px] border-[#F7D774] bg-[#2A2420]" />
      <span className="absolute left-[30px] top-0 h-[16px] w-[16px] rounded-full bg-[#F7D90F]" />
      <span className="absolute left-[33px] top-[12px] h-[16px] w-[10px] origin-top-left rotate-[12deg] rounded-[4px] bg-[#2A2420]" />
    </div>
  );
}

export default function Roadmap({ mobile }: { mobile?: boolean }) {
  const pan = mobile ? PAN.mobile : PAN.desktop;
  const panY = mobile ? -60 : 0;
  const box = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const scooter = useRef<HTMLDivElement>(null);
  const [reached, setReached] = useState(-1);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      setReached(4);
      return;
    }
    const tr = track.current!;
    const sc = scooter.current!;
    const pin = box.current!.closest<HTMLElement>("[data-pin]");
    const sticky = pin?.firstElementChild as HTMLElement | null;
    const place = (T: number, s: number) => {
      tr.style.transform = `translate3d(${T}px, ${panY}px, 0)`;
      const [y, a] = onRoad(s);
      const r = (a * Math.PI) / 180;
      // The wheels' contact point (38, 56 in the scooter) sits 3px above the road's centre line.
      const x0 = T + s - (38 * Math.cos(r) - 56 * Math.sin(r));
      const y0 = panY + y - 3 - (38 * Math.sin(r) + 56 * Math.cos(r));
      sc.style.transform = `translate3d(${x0}px, ${y0}px, 0) rotate(${a}deg)`;
    };

    // The ride as timed segments; scroll progress picks the point in it.
    const segs: { start: number; end: number; to: number; ease: (t: number) => number }[] = [];
    let t = 0;
    STEPS.forEach(([wait, dur, ease], i) => {
      t += wait;
      segs.push({ start: t, end: t + dur, to: i + 1, ease });
      t += dur;
    });
    const total = t + END_HOLD;

    const progress = () => {
      if (!pin || !sticky) return 0;
      const p = pin.getBoundingClientRect();
      const st = sticky.getBoundingClientRect();
      const room = p.height - st.height;
      return room > 0 ? Math.min(1, Math.max(0, (st.top - p.top) / room)) : 0;
    };

    let raf = 0;
    let clock = progress() * total;
    let shown = -2;
    const render = () => {
      // Ease towards the scroll position so wheel steps still glide.
      const target = progress() * total;
      clock += (target - clock) * 0.18;
      if (Math.abs(target - clock) < 0.001) clock = target;
      let T = pan[0];
      let s = S[0];
      let at = 0;
      for (const g of segs) {
        if (clock < g.start) break;
        const k = clock >= g.end ? 1 : g.ease((clock - g.start) / (g.end - g.start));
        T = pan[g.to - 1] + (pan[g.to] - pan[g.to - 1]) * k;
        s = S[g.to - 1] + (S[g.to] - S[g.to - 1]) * k;
        // A stop lights up once the scooter is halfway into the move towards it.
        at = k >= 0.5 ? g.to : g.to - 1;
      }
      place(T, s);
      if (at !== shown) {
        shown = at;
        setReached(REACHED[at]);
      }
      raf = requestAnimationFrame(render);
    };
    render();
    cancelAnimationFrame(raf);
    let running = false;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) {
        running = true;
        raf = requestAnimationFrame(render);
      } else if (!e.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(pin ?? box.current!);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [pan, panY]);

  const w = mobile ? 230 : 280;
  return (
    <div
      ref={box}
      className={`relative ${mobile ? "h-[500px] w-full" : "h-[600px] w-full"} ${still ? "overflow-x-auto" : "overflow-hidden"}`}
      aria-label="Our story, 2022 to 2026"
      role="group"
    >
      <div
        className={
          mobile ? "absolute inset-0" : "absolute inset-y-0 left-1/2 -ml-[720px] w-[1440px]"
        }
      >
        <div
          ref={track}
          className={`absolute left-0 top-0 h-[600px] w-[3100px]`}
          style={{ transform: `translate3d(${still ? 0 : pan[0]}px, ${panY}px, 0)` }}
        >
          <svg
            width={3220 + 2 * RUN}
            height="186"
            viewBox={`${-RUN} -23 ${3220 + 2 * RUN} 186`}
            className="absolute"
            style={{ left: ROAD_X - RUN, top: ROAD_Y - 23 }}
            aria-hidden
          >
            <path d={ROAD_LONG} fill="none" stroke="#2A2420" strokeWidth="46" />
            <path
              d={ROAD_LONG}
              fill="none"
              stroke="#fff"
              strokeOpacity="0.85"
              strokeWidth="2.5"
              strokeDasharray="14 12"
            />
          </svg>
          {FLAGS.map((f) => (
            <div key={f.x} aria-hidden>
              <span
                className="absolute h-[5px] w-[12px] rounded-full bg-[#1A1412]"
                style={{ left: f.x - 4.5, top: f.y + 76 }}
              />
              <span
                className="absolute h-[80px] w-[3px] bg-[#2A2420]"
                style={{ left: f.x, top: f.y }}
              />
              <svg
                width="42"
                height="30"
                viewBox="-1 -1 42 30"
                className="co-flag absolute origin-left"
                style={{ left: f.x + 2, top: f.y - 1 }}
              >
                <path d="M0 0L40 14L0 28Z" fill={f.c} stroke="#000" strokeWidth="1" />
              </svg>
            </div>
          ))}
          {STOPS.map(({ year, x, y, Icon, text, below, above }, i) => {
            const on = i <= reached;
            const here = i === reached;
            return (
              <div key={year}>
                <span
                  aria-hidden
                  className={`absolute flex h-[60px] w-[60px] items-center justify-center rounded-full border-[4px] transition-[background-color,border-color,box-shadow,color] duration-500 ${
                    on
                      ? "border-white bg-[#F99621] text-white"
                      : "border-[#2A2420] bg-white text-[#2A2420]"
                  } ${here && !still ? "shadow-[0_0_24px_4px_rgba(250,150,33,0.55)]" : "shadow-[0_0_0_0_rgba(250,150,33,0)]"}`}
                  style={{ left: x, top: y }}
                >
                  <Icon className="h-[26px] w-[26px]" />
                </span>
                <div
                  className={`absolute flex flex-col gap-[6px] transition-opacity duration-500 ${on ? "opacity-100" : "opacity-50"}`}
                  style={{
                    left: x - 10,
                    width: w,
                    ...(below != null ? { top: below } : { bottom: 600 - (above as number) }),
                  }}
                >
                  <p className="flex items-center gap-[8px]">
                    <span
                      aria-hidden
                      className={`h-[10px] w-[10px] rounded-full transition-colors duration-500 ${on ? "bg-[#F99621]" : "bg-[#BDB6AE]"}`}
                    />
                    <span
                      className={`text-[28px] font-semibold leading-[36px] tracking-[-0.28px] transition-colors duration-500 ${on ? "text-[#18181B]" : "text-[#71717A]"}`}
                    >
                      {year}
                    </span>
                  </p>
                  <p
                    className={`text-[16px] leading-[24px] transition-colors duration-500 ${on ? "text-[#52525B]" : "text-[#71717A]"}`}
                  >
                    {text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        {!still && (
          <div
            ref={scooter}
            aria-hidden
            className="absolute left-0 top-0 h-[58px] w-[76px] origin-top-left will-change-transform"
          >
            <Scooter />
          </div>
        )}
      </div>
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-y-0 left-0 bg-[linear-gradient(90deg,#F4F2EF,rgba(244,242,239,0))] ${mobile ? "w-[32px]" : "w-[160px]"}`}
      />
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-y-0 right-0 bg-[linear-gradient(270deg,#F4F2EF,rgba(244,242,239,0))] ${mobile ? "w-[32px]" : "w-[160px]"}`}
      />
    </div>
  );
}
