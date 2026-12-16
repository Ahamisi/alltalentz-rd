import { Cursor } from "../parts";
import { BillList, CalendarMark, DocumentMedicine, ShieldPlus, Stethoscope, UsersGroup } from "../solar";

// Figma: Healthcare › Why it matters — Desktop (270:2507) 1440×660, Mobile (1031:23702) 390×1296.

const CLAIMS = [
  { id: "Claim #5102", payer: "BCBS", status: "Paid" },
  { id: "Claim #5107", payer: "Aetna", status: "Denied" },
  { id: "Claim #5111", payer: "Cigna", status: "Paid" },
  { id: "Claim #5114", payer: "UnitedHealth", status: "Pending" },
] as const;
const CHIP = {
  Paid: "bg-[#EDFDF4] text-[#0B6E41] shadow-[inset_0_0_0_1px_#0B7F48]",
  Denied: "bg-[#FEF2F2] text-[#B91C1C] shadow-[inset_0_0_0_1px_#DC2626]",
  Pending: "bg-[#FFFBEB] text-[#92400E] shadow-[inset_0_0_0_1px_#D97706]",
};
const Chip = ({ s }: { s: keyof typeof CHIP }) => (
  <span className={`rounded-full px-[8px] py-[3px] text-[12px] font-medium leading-[16px] ${CHIP[s]}`}>{s}</span>
);
const Filter = () => (
  <span className="rounded-[8px] px-[10px] py-[4px] text-[12px] font-medium leading-[16px] text-[#52525B] shadow-[inset_0_0_0_1px_#E4E4E7]">This week</span>
);

// White window with the 3px brand-gradient border (stroke inside, 45° gradient).
function GradientWindow({ className = "", style, children }: { className?: string; style?: React.CSSProperties; children: React.ReactNode }) {
  return (
    <div
      className={`rounded-[18px] bg-[linear-gradient(135deg,#F7D90F,#F99621)] shadow-[0_18px_40px_rgba(77,38,0,0.18)] ${className}`}
      style={style}
    >
      <div className="absolute inset-[3px] rounded-[15px] bg-white" />
      {children}
    </div>
  );
}

function ClaimsWindow() {
  return (
    <GradientWindow className="absolute left-[104px] top-[168px] h-[240px] w-[470px]" style={{ transform: "rotate(-4deg)", transformOrigin: "0 0" }}>
      {["#DC2626", "#F59E0B", "#0B7F48"].map((c, i) => (
        <span key={c} className="absolute top-[14px] h-[7px] w-[7px] rounded-full" style={{ left: 16 + 12 * i, background: c }} />
      ))}
      <span className="absolute left-[20px] top-[40px] text-[16px] font-medium leading-[24px] text-[#18181B]">Claims submitted</span>
      <span className="absolute left-[371px] top-[38px]">
        <Filter />
      </span>
      {CLAIMS.map((c, i) => (
        <div
          key={c.id}
          className={`absolute left-[20px] flex h-[32px] w-[430px] items-center rounded-[8px] px-[12px] ${c.status === "Denied" ? "bg-[#FEF2F2]" : "bg-[#FAFAFA]"}`}
          style={{ top: 80 + 38 * i }}
        >
          <span className="w-[128px] text-[12px] font-medium leading-[16px] text-[#18181B]">{c.id}</span>
          <span className="text-[12px] leading-[16px] text-[#52525B]">{c.payer}</span>
          <span className="ml-auto">
            <Chip s={c.status} />
          </span>
        </div>
      ))}
    </GradientWindow>
  );
}

// Orbs around the turnover chart: [x, y, icon, orange?] in card coordinates.
const ORBS = [
  [20, 190, UsersGroup, false],
  [20, 300, CalendarMark, true],
  [90, 245, DocumentMedicine, false],
  [480, 180, BillList, true],
  [540, 250, Stethoscope, false],
  [480, 320, ShieldPlus, true],
  [-20, 250, null, false],
  [560, 360, null, false],
] as const;

const LINE = "M0 58C30 54 50 46 80 48C110 50 130 28 160 32C190 36 210 12 240 8L264 0";

function TurnoverChart() {
  return (
    <div className="relative h-[220px] w-[300px] rounded-[18px] bg-white shadow-[inset_0_0_0_1px_#F4F4F5,0_16px_36px_rgba(77,38,0,0.14)]">
      <span className="absolute left-[18px] top-[16px] text-[14px] font-medium leading-[20px] text-[#18181B]">Billing staff turnover</span>
      <span className="absolute left-[206px] top-[14px] rounded-[8px] px-[8px] py-[3px] text-[12px] font-medium leading-[16px] text-[#52525B] shadow-[inset_0_0_0_1px_#E4E4E7]">
        12 months
      </span>
      <span className="absolute left-[18px] top-[40px] text-[40px] font-semibold leading-[48px] tracking-[-0.4px] text-[#18181B]">30%+</span>
      <svg width="264" height="84" viewBox="0 0 264 84" fill="none" aria-hidden className="absolute left-[18px] top-[120px] overflow-visible">
        <defs>
          <linearGradient id="hc-turnover" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F99621" stopOpacity="0.45" />
            <stop offset="1" stopColor="#F99621" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${LINE}L264 84L0 84Z`} fill="url(#hc-turnover)" />
        <path d={LINE} stroke="#F99621" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <span className="absolute left-[190px] top-[92px] rounded-[8px] bg-[#F99621] px-[8px] py-[4px] text-[12px] font-medium leading-[16px] text-[#09090B]">
        Annual churn
      </span>
      <span className="absolute left-[277px] top-[115px] h-[10px] w-[10px] rounded-full bg-[#F99621] shadow-[inset_0_0_0_2px_#fff]" />
    </div>
  );
}

const card = "rounded-[24px] bg-[#FAFAFA] shadow-[inset_0_0_0_1px_#F4F4F5,0_8px_24px_rgba(77,38,0,0.05)]";

export default function HealthcareWhyItMatters() {
  return (
    <section aria-labelledby="hc-why" className="relative bg-white">
      <div className="flex flex-col gap-[16px] px-[24px] py-[48px] lg:hidden">
        <h2 id="hc-why" className="text-[35px] font-bold leading-[44px] tracking-[-0.35px] text-[#18181B]">
          Why it matters
        </h2>
        <div className={`${card} flex flex-col gap-[12px] px-[21px] py-[25px]`}>
          <p className="text-[23px] font-semibold leading-[29px] tracking-[-0.23px] text-[#18181B]">1 in 7 U.S. claims is denied on first submission.</p>
          <div className="relative rounded-[18px] bg-[linear-gradient(135deg,#F7D90F,#F99621)] p-[3px] shadow-[0_18px_40px_rgba(77,38,0,0.18)]">
            <div className="flex flex-col gap-[12px] rounded-[15px] bg-white px-[20px] py-[24px]">
              <div>
                <Filter />
              </div>
              <span className="text-[16px] font-medium leading-[20px] text-[#18181B]">Claims submitted</span>
              {CLAIMS.map((c) => (
                <div
                  key={c.id}
                  className={`flex flex-col gap-[12px] rounded-[8px] px-[20px] py-[24px] ${c.status === "Denied" ? "bg-[#FEF2F2]" : "bg-[#FAFAFA]"}`}
                >
                  <span className="text-[12px] font-medium leading-[15px] text-[#18181B]">{c.id}</span>
                  <span className="text-[12px] leading-[15px] text-[#52525B]">{c.payer}</span>
                  <span className="flex h-[24px]">
                    <Chip s={c.status} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className={`${card} flex flex-col gap-[12px] px-[21px] py-[25px]`}>
          <p className="text-[23px] font-semibold leading-[29px] tracking-[-0.23px] text-[#18181B]">Billing staff turnover exceeds 30% annually.</p>
          <TurnoverChart />
        </div>
      </div>

      <div className="desk-zoom relative hidden h-[660px] lg:block">
        <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
          <h2 className="absolute left-[90px] top-[72px] text-[48px] font-bold leading-[56px] tracking-[-0.48px] text-[#18181B]">Why it matters</h2>

          <div className={`${card} absolute left-[90px] top-[156px] h-[420px] w-[620px] overflow-hidden`}>
            <p className="absolute left-[40px] top-[40px] w-[540px] text-[28px] font-semibold leading-[36px] tracking-[-0.28px] text-[#18181B]">
              1 in 7 U.S. claims is denied on first submission.
            </p>
            <svg width="470" height="230" aria-hidden className="absolute left-[56px] top-[170px] opacity-35">
              <rect x="0.5" y="0.5" width="469" height="229" rx="17.5" fill="none" stroke="#3F3F46" strokeDasharray="5 5" />
            </svg>
            <ClaimsWindow />
            <Cursor className="absolute left-[360px] top-[300px]" />
          </div>

          <div className={`${card} absolute left-[730px] top-[156px] h-[420px] w-[620px] overflow-hidden`}>
            <p className="absolute left-[40px] top-[40px] w-[540px] text-[28px] font-semibold leading-[36px] tracking-[-0.28px] text-[#18181B]">
              Billing staff turnover exceeds 30% annually.
            </p>
            {ORBS.map(([x, y, I, orange], i) => (
              <span
                key={i}
                aria-hidden
                className={`absolute flex h-[64px] w-[64px] items-center justify-center rounded-full bg-white shadow-[0_6px_14px_rgba(77,38,0,0.1),inset_-2px_-2px_4px_rgba(255,255,255,0.9)] ${orange ? "text-[#E07E0B]" : "text-[#3F3F46]"}`}
                style={{ left: x, top: y }}
              >
                {I && <I width={26} height={26} />}
              </span>
            ))}
            <div className="absolute left-[160px] top-[168px]">
              <TurnoverChart />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
