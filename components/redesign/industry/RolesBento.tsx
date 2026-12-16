import type { CSSProperties, ReactNode } from "react";
import { Person, Tick } from "./parts";
import PlayWhenVisible from "./PlayWhenVisible";
import { RolesCtaDesktop, RolesCtaMobile } from "./RolesCta";
import { Chart } from "./solar";
import type { RolesContent, StatusPanelContent, TeamContent, TrackerContent } from "./types";

// Figma: <Industry> › Roles · bento — Desktop 1440×920 (Healthcare 266:2459), Mobile 390×1442.8
// (Healthcare 1031:23485). Same four cards on every industry page; only the content changes.
// The status panel and tracker are drawn at desktop size and scaled to the 302px mobile column
// (Figma's mobile copies are the desktop ones at 0.795). Their loops live in globals.css.

const MOBILE_SCALE = 302 / 380;
const vars = (v: Record<string, number>) => Object.fromEntries(Object.entries(v).map(([k, n]) => [`--${k}`, n])) as CSSProperties;

const TONE = { orange: "bg-[#F99621] text-[#09090B]", green: "bg-[#0B7F48] text-white" };

// Each row shows a typing indicator, then its status pops in; rows resolve one after another.
function StatusPanel({ rows }: { rows: StatusPanelContent["rows"] }) {
  return (
    <div className="relative h-[150px] w-[380px] rounded-[16px] bg-white/10 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.18)] backdrop-blur-[8px]">
      {rows.map((r, i) => (
        <div key={r.label} className="absolute inset-x-[18px] flex h-[24px] items-center justify-between" style={{ top: 21 + 42 * i, ...vars({ i }) }}>
          <span className="text-[14px] font-medium leading-[20px] text-white">{r.label}</span>
          <span aria-hidden className="ind-wait absolute right-0 flex h-[24px] items-center gap-[4px] rounded-full bg-white/15 px-[10px]">
            {[0, 1, 2].map((d) => (
              <span key={d} className="ind-dot h-[5px] w-[5px] rounded-full bg-white" style={vars({ d })} />
            ))}
          </span>
          <span className={`ind-pill rounded-full px-[10px] py-[4px] text-[12px] font-medium leading-[16px] ${TONE[r.tone]}`}>{r.status}</span>
        </div>
      ))}
    </div>
  );
}

// Stages tick off in order (the row warms up as it is reached), hold, then the list resets.
// Without motion it shows Figma's state: the first `done` stages ticked.
function Tracker({ c }: { c: TrackerContent }) {
  return (
    <div className="relative h-[260px] w-[380px] overflow-hidden rounded-[20px] bg-white shadow-[0_16px_40px_rgba(102,51,0,0.12)]">
      <span className="absolute left-[24px] top-[22px] text-[16px] font-medium leading-[24px] text-[#18181B]">{c.head}</span>
      <Chart width={20} height={20} className="absolute left-[336px] top-[22px] text-[#E07E0B]" />
      {c.stages.map((s, i) => (
        <div key={s} data-i={i} className="ind-stage absolute left-[24px] h-[36px] w-[332px] rounded-[10px] bg-[#FAFAFA]" style={{ top: 74 + 44 * i }}>
          <span className="absolute left-[12px] top-[8px] text-[14px] leading-[20px] text-[#18181B]">{s}</span>
          <span data-i={i} className={`ind-tick absolute left-[306px] top-[14px] flex ${i < c.done ? "is-done" : ""}`}>
            <Tick w={10} h={7.5} color="#0B7F48" stroke={2} />
          </span>
        </div>
      ))}
    </div>
  );
}

// Team collage: [x, y, size] in card coordinates (later ones on top), the same on every page.
const SPOTS = [
  [140, 180, 150],
  [290, 168, 96],
  [385, 210, 80],
  [470, 200, 120],
  [40, 250, 64],
  [-20, 300, 70],
  [336, 130, 58],
  [560, 268, 90],
  [240, 292, 52],
] as const;
// Mobile shows seven of them in a 3-column grid, in this order.
const GALLERY = [0, 1, 2, 3, 4, 7, 5];

function Scaled({ w, h, children }: { w: number; h: number; children: ReactNode }) {
  return (
    <div className="relative" style={{ width: w * MOBILE_SCALE, height: h * MOBILE_SCALE }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ transform: `scale(${MOBILE_SCALE})` }}>
        {children}
      </div>
    </div>
  );
}

const cardTitle = "text-[32px] font-semibold leading-[40px] tracking-[-0.32px]";
const mCard = "flex flex-col gap-[12px] rounded-[24px] px-[20px] py-[24px]";
const mTitle = "text-[26px] font-semibold leading-[33px] tracking-[-0.26px]";

function TeamCollage({ people }: { people: TeamContent["people"] }) {
  return SPOTS.map(([x, y, s], i) => (
    <Person
      key={i}
      hash={people[i]}
      size={s}
      ring={3}
      shadow="0 8px 18px rgba(77,38,0,0.14)"
      className="ind-float absolute"
      style={{ left: x, top: y, "--float-dur": `${7 + (i % 3)}s`, "--float-delay": `${-1.3 * i}s` } as CSSProperties}
    />
  ));
}

export default function RolesBento({ c }: { c: RolesContent }) {
  const FloatIcon = c.tracker.floatIcon;
  return (
    <section aria-label={`${c.title[0]} ${c.title[1]}`} className="relative bg-white">
      <PlayWhenVisible />
      <div className="flex flex-col gap-[16px] px-[24px] py-[48px] lg:hidden">
        <RolesCtaMobile title={c.title} cta={c.cta} />
        <div className={`${mCard} items-center bg-[#18181B] text-center`}>
          <h3 className={`${mTitle} w-full text-white`}>{c.status.title}</h3>
          <p className="text-[16px] leading-[20px] text-white/75">{c.status.body}</p>
          <Scaled w={380} h={150}>
            <StatusPanel rows={c.status.rows} />
          </Scaled>
        </div>
        <div className={`${mCard} items-center bg-[#FFF6EB] text-center`}>
          <h3 className={`${mTitle} w-full text-[#18181B]`}>{c.tracker.title}</h3>
          <p className="text-[16px] leading-[20px] text-[#52525B]">{c.tracker.body}</p>
          <Scaled w={380} h={260}>
            <Tracker c={c.tracker} />
          </Scaled>
        </div>
        <div className={`${mCard} bg-[#FFF6EB]`}>
          <h3 className={`${mTitle} text-[#18181B]`}>{c.team.title}</h3>
          <p className="text-[16px] leading-[20px] text-[#52525B]">{c.team.body}</p>
          <div className="grid w-[302px] grid-cols-3 gap-[10px]">
            {GALLERY.map((i) => (
              <Person key={i} hash={c.team.people[i]} size={94} />
            ))}
          </div>
        </div>
      </div>

      <div className="desk-zoom relative hidden h-[920px] lg:block">
        <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
          <RolesCtaDesktop title={c.title} icons={c.icons} cta={c.cta} />

          <div className="absolute left-[730px] top-[80px] h-[380px] w-[620px] overflow-hidden rounded-[24px] bg-[#18181B]">
            <span aria-hidden className="absolute left-[50px] top-[300px] h-[220px] w-[520px] rounded-full bg-[#F99621]/[0.35] blur-[45px]" />
            <h3 className={`${cardTitle} absolute inset-x-0 top-[48px] text-center text-white`}>{c.status.title}</h3>
            <p className="absolute left-[100px] top-[102px] w-[420px] text-center text-[16px] leading-[24px] text-white/75">{c.status.body}</p>
            <div className="absolute left-[120px] top-[200px]">
              <StatusPanel rows={c.status.rows} />
            </div>
          </div>

          <div className="absolute left-[90px] top-[400px] h-[440px] w-[620px] overflow-hidden rounded-[24px] bg-[#FFF6EB]">
            <h3 className={`${cardTitle} absolute inset-x-0 top-[48px] text-center text-[#18181B]`}>{c.tracker.title}</h3>
            <p className="absolute left-[100px] top-[102px] w-[420px] text-center text-[16px] leading-[24px] text-[#52525B]">{c.tracker.body}</p>
            <div className="absolute left-[120px] top-[200px]">
              <Tracker c={c.tracker} />
            </div>
            <span
              aria-hidden
              className="ind-float absolute left-[476px] top-[260px] flex h-[56px] w-[56px] items-center justify-center rounded-[14px] bg-white text-[#E07E0B] shadow-[0_10px_24px_rgba(102,51,0,0.16)]"
              style={{ transform: "rotate(8deg)", transformOrigin: "0 0", "--float-dur": "5s" } as CSSProperties}
            >
              <FloatIcon width={28} height={28} />
            </span>
          </div>

          <div className="absolute left-[730px] top-[480px] h-[360px] w-[620px] overflow-hidden rounded-[24px] bg-[#FFF6EB]">
            <h3 className={`${cardTitle} absolute left-[40px] top-[44px] text-[#18181B]`}>{c.team.title}</h3>
            <p className="absolute left-[40px] top-[96px] w-[420px] text-[16px] leading-[24px] text-[#52525B]">{c.team.body}</p>
            <TeamCollage people={c.team.people} />
          </div>
        </div>
      </div>
    </section>
  );
}
