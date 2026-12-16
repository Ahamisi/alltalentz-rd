import type { CSSProperties, ReactNode } from "react";
import PlayWhenVisible from "@/components/redesign/industry/PlayWhenVisible";
import {
  Calendar,
  ChatRound,
  CheckCircle,
  DocumentAdd,
  DocumentText,
  HeadphonesRound,
  LockKeyhole,
  ShieldCheck,
  UsersGroup,
} from "@/components/redesign/industry/solar";

// Figma: Our Solutions › Qualities · grid (305:2), 1440×1024 desktop; Mobile 390×2228.
// Six frosted 400×400 cards, each with a small UI vignette over a 44px white grid. Mobile shows the
// same cards at 342 (zoom 0.855). The vignettes loop gently (globals.css, `sol-*`).

const v = (o: Record<string, number | string>) => o as CSSProperties;
const panel = "absolute bg-white shadow-[inset_0_0_0_1px_#E4E4E7,0_10px_24px_rgba(77,38,0,0.08)]";
const mono = "font-mono text-[12px] leading-[12px]";

function Grid() {
  return (
    <span
      aria-hidden
      className="absolute left-0 top-0 h-[220px] w-[400px] [mask-image:radial-gradient(closest-side,#000_55%,transparent)]"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(255,255,255,0.55) 1px, transparent 1px), linear-gradient(180deg, rgba(255,255,255,0.55) 1px, transparent 1px)",
        backgroundSize: "44px 44px",
        backgroundPosition: "44px 44px",
      }}
    />
  );
}

function Card({ title, body, children }: { title: string; body: string; children: ReactNode }) {
  return (
    <div className="relative h-[400px] w-[400px] shrink-0 overflow-hidden rounded-[24px] shadow-[0_24px_48px_rgba(153,77,0,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-[36px]"
      style={{ background: "linear-gradient(135deg,rgba(255,255,255,0.55),rgba(255,255,255,0.08) 50%,rgba(255,255,255,0.25)),rgba(255,255,255,0.42)" }}
    >
      <span
        aria-hidden
        className="grad-border rounded-[24px]"
        style={{ "--gb": "linear-gradient(135deg,#fff,rgba(255,255,255,0.35) 50%,rgba(255,255,255,0.85))" } as React.CSSProperties}
      />
      <div className="absolute left-0 top-0 h-[220px] w-[400px]">
        <Grid />
        {children}
      </div>
      <h3 className="absolute left-[28px] top-[244px] text-[20px] font-semibold leading-[28px] text-[#18181B]">{title}</h3>
      <p className="absolute left-[28px] top-[282px] w-[344px] text-[14px] leading-[20px] text-[#52525B]">{body}</p>
    </div>
  );
}

const Tag = ({ tone, children }: { tone: "green" | "amber"; children: ReactNode }) => (
  <span
    className={`rounded-full px-[8px] py-[3px] text-[12px] font-medium leading-[16px] ${tone === "green" ? "bg-[#EDFDF4] text-[#0B6E41]" : "bg-[#FFFBEB] text-[#92400E]"}`}
  >
    {children}
  </span>
);

const ROSTER = [
  ["#01", "Medical biller", "Vetted"],
  ["#02", "AI/ML engineer", "Vetted"],
  ["#03", "Paralegal", "Vetted"],
  ["#04", "Estimator", "In review"],
] as const;

function Roster() {
  return (
    <div className={`${panel} left-[36px] top-[36px] h-[190px] w-[328px] overflow-hidden rounded-[12px]`}>
      <span className="absolute inset-x-0 top-0 h-[26px] bg-[#FAFAFA]" />
      {[12, 22, 32].map((x) => (
        <span key={x} className="absolute top-[10px] h-[6px] w-[6px] rounded-full bg-[#3F3F46] opacity-40" style={{ left: x }} />
      ))}
      {ROSTER.map(([n, role, tag], i) => (
        <div key={n} className="sol-row absolute inset-x-0 flex h-[38px] items-center border-b border-[#F4F4F5] px-[14px]" style={v({ top: 30 + 38 * i, "--i": i })}>
          <span className={`${mono} w-[46px] text-[#71717A]`}>{n}</span>
          <span className="text-[14px] leading-[20px] text-[#18181B]">{role}</span>
          <span className="sol-tag ml-auto" style={v({ "--i": i })}>
            <Tag tone={tag === "Vetted" ? "green" : "amber"}>{tag}</Tag>
          </span>
        </div>
      ))}
    </div>
  );
}

const Down = () => (
  <svg width="8" height="4" viewBox="0 0 8 4" fill="none" aria-hidden className="shrink-0">
    <path d="M0.75 0.75L4 3.25L7.25 0.75" stroke="#71717A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Right = () => (
  <svg width="4" height="8" viewBox="0 0 4 8" fill="none" aria-hidden className="shrink-0">
    <path d="M0.75 0.75L3.25 4L0.75 7.25" stroke="#71717A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TRAINING = [
  { x: 30, label: "Healthcare", pct: "92%", tone: "#0B6E41", open: true },
  { x: 56, label: "Medical billing", pct: "96%", tone: "#0B6E41", open: true },
  { x: 82, label: "HIPAA module", pct: "100%", tone: "#A65A08", open: false },
  { x: 82, label: "Payer rules", pct: "88%", tone: "#A65A08", open: false },
];

function Training() {
  return (
    <>
      {TRAINING.map((t, i) => (
        <div
          key={t.label}
          className={`${panel} sol-row flex h-[38px] items-center rounded-[10px] pl-[12px] pr-[14px]`}
          style={v({ left: t.x, top: 24 + 46 * i, width: 370 - t.x, "--i": i })}
        >
          <span className="flex w-[18px] justify-start">{t.open ? <Down /> : <Right />}</span>
          <span className="text-[14px] leading-[20px] text-[#18181B]">{t.label}</span>
          <span className={`${mono} ml-auto`} style={{ color: t.tone }}>
            {t.pct}
          </span>
        </div>
      ))}
    </>
  );
}

const SECURITY = [
  { Icon: ShieldCheck, label: "ISO 27001", note: "Certified" },
  { Icon: LockKeyhole, label: "SOC 2 Type 2", note: "Audited" },
  { Icon: DocumentText, label: "Data handling", note: "Encrypted" },
  { Icon: UsersGroup, label: "Access control", note: "Role-based" },
];

// The highlight (Figma shows it on ISO 27001) steps down the list.
function Security() {
  return (
    <>
      {SECURITY.map(({ Icon, label, note }, i) => (
        <div key={label} className={`${panel} flex h-[40px] w-[340px] items-center gap-[10px] rounded-[10px] px-[14px]`} style={{ left: 30, top: 22 + 48 * i }}>
          <span aria-hidden data-first={i === 0 || undefined} className="sol-hl pointer-events-none absolute inset-0 rounded-[10px] bg-[#FFF6EB] shadow-[inset_0_0_0_1.5px_#F99621]" style={v({ "--i": i })} />
          <Icon width={18} height={18} className="relative text-[#18181B]" />
          <span className="relative text-[14px] leading-[20px] text-[#18181B]">{label}</span>
          <span className={`${mono} relative ml-auto text-[#52525B]`}>{note}</span>
        </div>
      ))}
    </>
  );
}

const TIMELINE = [
  { Icon: DocumentAdd, label: "Day 0 · Brief" },
  { Icon: UsersGroup, label: "Day 2 · Shortlist" },
  { Icon: ChatRound, label: "Interviews" },
  { Icon: CheckCircle, label: "Day 7 · Working", hl: true },
  { Icon: Calendar, label: "Onboarding" },
  { Icon: HeadphonesRound, label: "Ongoing support" },
];

function Timeline() {
  return (
    <div className={`${panel} left-[100px] top-[16px] h-[196px] w-[200px] rounded-[14px]`}>
      <span aria-hidden className="sol-day absolute left-[8px] top-[98px] h-[28px] w-[184px] rounded-[8px] bg-[#FFF6EB]" />
      {TIMELINE.map(({ Icon, label, hl }, i) => (
        <span key={label} className="absolute left-[18px] flex items-center gap-[10px]" style={{ top: 12 + 30 * i }}>
          <Icon width={16} height={16} className={hl ? "text-[#A65A08]" : "text-[#52525B]"} />
          <span className={`text-[14px] leading-[20px] ${hl ? "text-[#A65A08]" : "text-[#52525B]"}`}>{label}</span>
        </span>
      ))}
    </div>
  );
}

const CLOCKS = [
  { x: 44, y: 40, w: 170, t: "9:00 AM EST" },
  { x: 196, y: 96, w: 171, t: "2:00 AM PST" },
  { x: 96, y: 152, w: 178, t: "Sunday · 24/7" },
];

function Clocks() {
  return (
    <>
      {CLOCKS.map((c, i) => (
        <div key={c.t} className={`${panel} ind-float flex h-[50px] items-center gap-[8px] rounded-[12px] px-[14px]`} style={v({ left: c.x, top: c.y, width: c.w, "--float-dur": `${5 + i}s`, "--float-delay": `${-i * 1.3}s` })}>
          <span className="sol-live h-[8px] w-[8px] shrink-0 rounded-full bg-[#0B7F48]" style={v({ "--i": i })} />
          <span className="whitespace-nowrap text-[20px] font-semibold leading-[28px] text-[#18181B]">{c.t}</span>
        </div>
      ))}
    </>
  );
}

const HEADCOUNT = [
  { x: 96, y: 48, n: "1 hire", d: "+0", up: true },
  { x: 216, y: 48, n: "5 hires", d: "+4", up: true },
  { x: 96, y: 120, n: "10 hires", d: "+5", up: true },
  { x: 216, y: 120, n: "3 hires", d: "−7", up: false },
];

function Headcount() {
  return (
    <>
      {HEADCOUNT.map((h) => (
        <span key={h.n} className="absolute flex flex-col gap-[4px]" style={{ left: h.x, top: h.y }}>
          <span className="font-mono text-[15px] leading-[20px] text-[#18181B]">{h.n}</span>
          <span className={`font-mono text-[11px] leading-[14px] ${h.up ? "text-[#0B6E41]" : "text-[#B91C1C]"}`}>{h.d}</span>
        </span>
      ))}
      <span className="sol-select absolute left-[80px] top-[30px] h-[144px] w-[240px] origin-left rounded-[6px] bg-white/[0.55] shadow-[inset_0_0_0_2px_#F99621]">
        <span className="absolute left-[-4px] top-[59px] h-[26px] w-[8px] rounded-[4px] bg-[#F99621]" />
        <span className="absolute right-[-4px] top-[59px] h-[26px] w-[8px] rounded-[4px] bg-[#F99621]" />
      </span>
      <svg width="14" height="21" viewBox="0 0 14 21" fill="none" aria-hidden className="sol-drag absolute left-[290px] top-[70px]">
        <path d="M1 1V17.5L5 13.5L7.8 19.8L10.6 18.6L7.9 12.4H13L1 1Z" fill="#18181B" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    </>
  );
}

const CARDS: { title: string; body: string; ui: ReactNode }[] = [
  { title: "Pre-vetted talent", body: "Every professional is screened, background-checked and skills-tested before you meet them.", ui: <Roster /> },
  { title: "Industry-specific training", body: "Specialists trained for your industry, tools and workflows from day one.", ui: <Training /> },
  { title: "ISO 27001 & SOC-2 certified", body: "Your data and your customers stay protected under audited security controls.", ui: <Security /> },
  { title: "Deployed within 7 days", body: "From brief to a working team member in your tools in under a week.", ui: <Timeline /> },
  { title: "24/7 operational support", body: "Round-the-clock support for you and your hire, across every time zone.", ui: <Clocks /> },
  { title: "Flexible scale up/down", body: "Add or reduce headcount as your workload changes, with no lock-ins.", ui: <Headcount /> },
];

// Two rows of dots, 40px apart with alternate columns offset by 40 (Figma's 2px #B8641A at 18%).
const dots = {
  backgroundImage:
    "radial-gradient(circle, rgba(184,100,26,0.18) 1px, transparent 1.2px), radial-gradient(circle, rgba(184,100,26,0.18) 1px, transparent 1.2px)",
  backgroundSize: "80px 80px",
  backgroundPosition: "1px 1px, 41px 41px",
};

function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {[
        [-120, 180, 620, 560, "#F99621", 0.55],
        [520, 80, 520, 420, "#F7D90F", 0.5],
        [1000, 320, 560, 520, "#FF7A45", 0.45],
        [300, 640, 640, 420, "#F99621", 0.5],
        [1080, 760, 460, 360, "#FFC861", 0.5],
      ].map(([x, y, w, h, c, o], i) => (
        <span key={i} className="absolute rounded-full blur-[140px]" style={{ left: x, top: y, width: w, height: h, background: c as string, opacity: o as number }} />
      ))}
    </div>
  );
}

export default function Qualities() {
  return (
    <section id="model" aria-label="What you get" className="relative overflow-hidden bg-[linear-gradient(127deg,#FFF7EE,#FFEBD6_50%,#FFF4E4)]">
      <PlayWhenVisible />
      <div className="relative flex flex-col gap-[16px] px-[24px] py-[48px] lg:hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0" style={dots} />
        {CARDS.map((c) => (
          <div key={c.title} className="relative" style={{ zoom: 342 / 400 }}>
            <Card title={c.title} body={c.body}>
              {c.ui}
            </Card>
          </div>
        ))}
      </div>

      <div className="desk-zoom relative hidden h-[1024px] lg:block">
        {/* Dots run the full width so wide screens don't show an edge at the 1440 frame. */}
        <span aria-hidden className="pointer-events-none absolute inset-0" style={{ ...dots, backgroundPosition: "calc(50% + 1px) 1px, calc(50% + 41px) 41px" }} />
        <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
          <Backdrop />
          <div className="absolute left-[96px] top-[100px] grid grid-cols-[400px_400px_400px] gap-[24px]">
            {CARDS.map((c) => (
              <Card key={c.title} title={c.title} body={c.body}>
                {c.ui}
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
