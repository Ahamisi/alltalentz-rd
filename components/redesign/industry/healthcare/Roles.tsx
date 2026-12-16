import { ROUTES } from "@/lib/redesign/routes";
import { Person, Tick } from "../parts";
import { RolesCtaDesktop, RolesCtaMobile } from "../RolesCta";
import { BillList, CalendarMark, Chart, DocumentMedicine, HeartPulse, Hospital, ShieldPlus, Stethoscope } from "../solar";

// Figma: Healthcare › Roles · bento — Desktop (266:2459) 1440×920, Mobile (1031:23485) 390×1442.8.
// The claims panel and the billing-cycle tracker are drawn at desktop size and scaled to the
// 302px mobile column (Figma's mobile copies are the desktop ones at 0.795).

const TITLE = ["Roles We Play", "in Healthcare"] as const;
const CTA = { label: "Get Healthcare Talent", href: ROUTES.getTalentz };
const ICONS = [Hospital, Stethoscope, DocumentMedicine, CalendarMark, BillList, ShieldPlus, HeartPulse];
const MOBILE_SCALE = 302 / 380;

const CLAIMS = [
  { id: "Claim #4821", status: "Resubmitted", tone: "bg-[#F99621] text-[#09090B]" },
  { id: "Claim #4830", status: "Paid", tone: "bg-[#0B7F48] text-white" },
  { id: "Claim #4836", status: "In follow-up", tone: "bg-[#F99621] text-[#09090B]" },
];

function ClaimsPanel() {
  return (
    <div className="relative h-[150px] w-[380px] rounded-[16px] bg-white/10 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.18)] backdrop-blur-[8px]">
      {CLAIMS.map((c, i) => (
        <div key={c.id} className="absolute inset-x-[18px] flex items-center justify-between" style={{ top: 21 + 42 * i }}>
          <span className="text-[14px] font-medium leading-[20px] text-white">{c.id}</span>
          <span className={`rounded-full px-[10px] py-[4px] text-[12px] font-medium leading-[16px] ${c.tone}`}>{c.status}</span>
        </div>
      ))}
    </div>
  );
}

const STAGES = [
  { label: "Charge entry", done: true },
  { label: "Claim submission", done: true },
  { label: "Payment posting", done: false },
  { label: "Denial review", done: false },
];

function CycleTracker() {
  return (
    <div className="relative h-[260px] w-[380px] overflow-hidden rounded-[20px] bg-white shadow-[0_16px_40px_rgba(102,51,0,0.12)]">
      <span className="absolute left-[24px] top-[22px] text-[16px] font-medium leading-[24px] text-[#18181B]">Billing cycle</span>
      <Chart width={20} height={20} className="absolute left-[336px] top-[22px] text-[#E07E0B]" />
      {STAGES.map((s, i) => (
        <div key={s.label} className="absolute left-[24px] h-[36px] w-[332px] rounded-[10px] bg-[#FAFAFA]" style={{ top: 74 + 44 * i }}>
          <span className="absolute left-[12px] top-[8px] text-[14px] leading-[20px] text-[#18181B]">{s.label}</span>
          {s.done && <Tick w={10} h={7.5} color="#0B7F48" stroke={2} className="absolute left-[306px] top-[14px]" />}
        </div>
      ))}
    </div>
  );
}

// Admin card collage: [hash, x, y, size] in card coordinates (later ones on top).
const TEAM = [
  ["ad1c7e27ef", 140, 180, 150],
  ["6703fdde77", 290, 168, 96],
  ["88d94bdc63", 385, 210, 80],
  ["b279f7a4c0", 470, 200, 120],
  ["ec37b7b337", 40, 250, 64],
  ["803e3d9f18", -20, 300, 70],
  ["d4a3518137", 336, 130, 58],
  ["2249672ede", 560, 268, 90],
  ["5ead287204", 240, 292, 52],
] as const;
const GALLERY = ["ad1c7e27ef", "6703fdde77", "88d94bdc63", "b279f7a4c0", "ec37b7b337", "2249672ede", "803e3d9f18"];

function Scaled({ w, h, children }: { w: number; h: number; children: React.ReactNode }) {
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

export default function HealthcareRoles() {
  return (
    <section aria-label="Roles we play in healthcare" className="relative bg-white">
      <div className="flex flex-col gap-[16px] px-[24px] py-[48px] lg:hidden">
        <RolesCtaMobile title={TITLE} cta={CTA} />
        <div className={`${mCard} items-center bg-[#18181B] text-center`}>
          <h3 className={`${mTitle} w-full text-white`}>Medical Billing Specialist</h3>
          <p className="text-[16px] leading-[20px] text-white/75">Handles claims, denial management, and AR follow-up.</p>
          <Scaled w={380} h={150}>
            <ClaimsPanel />
          </Scaled>
        </div>
        <div className={`${mCard} items-center bg-[#FFF6EB] text-center`}>
          <h3 className={`${mTitle} w-full text-[#18181B]`}>Revenue Cycle Manager</h3>
          <p className="text-[16px] leading-[20px] text-[#52525B]">Oversees billing cycles and reduces denial rates.</p>
          <Scaled w={380} h={260}>
            <CycleTracker />
          </Scaled>
        </div>
        <div className={`${mCard} bg-[#FFF6EB]`}>
          <h3 className={`${mTitle} text-[#18181B]`}>Healthcare Administrator</h3>
          <p className="text-[16px] leading-[20px] text-[#52525B]">Manages scheduling, records, and daily operations.</p>
          <div className="grid w-[302px] grid-cols-3 gap-[10px]">
            {GALLERY.map((h) => (
              <Person key={h} hash={h} size={94} />
            ))}
          </div>
        </div>
      </div>

      <div className="desk-zoom relative hidden h-[920px] lg:block">
        <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
          <RolesCtaDesktop title={TITLE} icons={ICONS} cta={CTA} />

          <div className="absolute left-[730px] top-[80px] h-[380px] w-[620px] overflow-hidden rounded-[24px] bg-[#18181B]">
            <span aria-hidden className="absolute left-[50px] top-[300px] h-[220px] w-[520px] rounded-full bg-[#F99621]/[0.35] blur-[45px]" />
            <h3 className={`${cardTitle} absolute inset-x-0 top-[48px] text-center text-white`}>Medical Billing Specialist</h3>
            <p className="absolute left-[100px] top-[102px] w-[420px] text-center text-[16px] leading-[24px] text-white/75">
              Handles claims, denial management, and AR follow-up.
            </p>
            <div className="absolute left-[120px] top-[200px]">
              <ClaimsPanel />
            </div>
          </div>

          <div className="absolute left-[90px] top-[400px] h-[440px] w-[620px] overflow-hidden rounded-[24px] bg-[#FFF6EB]">
            <h3 className={`${cardTitle} absolute inset-x-0 top-[48px] text-center text-[#18181B]`}>Revenue Cycle Manager</h3>
            <p className="absolute left-[100px] top-[102px] w-[420px] text-center text-[16px] leading-[24px] text-[#52525B]">
              Oversees billing cycles and reduces denial rates.
            </p>
            <div className="absolute left-[120px] top-[200px]">
              <CycleTracker />
            </div>
            <span
              aria-hidden
              className="absolute left-[476px] top-[260px] flex h-[56px] w-[56px] items-center justify-center rounded-[14px] bg-white text-[#E07E0B] shadow-[0_10px_24px_rgba(102,51,0,0.16)]"
              style={{ transform: "rotate(8deg)", transformOrigin: "0 0" }}
            >
              <DocumentMedicine width={28} height={28} />
            </span>
          </div>

          <div className="absolute left-[730px] top-[480px] h-[360px] w-[620px] overflow-hidden rounded-[24px] bg-[#FFF6EB]">
            <h3 className={`${cardTitle} absolute left-[40px] top-[44px] text-[#18181B]`}>Healthcare Administrator</h3>
            <p className="absolute left-[40px] top-[96px] w-[420px] text-[16px] leading-[24px] text-[#52525B]">
              Manages scheduling, records, and daily operations.
            </p>
            {TEAM.map(([h, x, y, s]) => (
              <Person key={h} hash={h} size={s} ring={3} shadow="0 8px 18px rgba(77,38,0,0.14)" className="absolute" style={{ left: x, top: y }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
