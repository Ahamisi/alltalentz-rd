import Image from "next/image";
import Link from "next/link";
import PlayWhenVisible from "@/components/redesign/industry/PlayWhenVisible";
import { ROUTES } from "@/lib/redesign/routes";

// Figma: Agency · Desktop › Hero · Agency (1440×820, header included) and Mobile › Hero (390×799).
// A photo hero with a cream top veil, a glass copy card and a "Build your team" card. Motion: the
// team builder fills its slots and the size chips step 1 hire → Team → Agency → Enterprise (8s loop),
// the hotspot pulses.

const glass = "border border-white/70 bg-white/[0.42] shadow-[0_16px_40px_rgba(77,38,0,0.12)] backdrop-blur-[24px]";
const SIZES = ["1 hire", "Team", "Agency", "Enterprise"];
const TEAM = ["/redesign/agency/team-1.webp", "/redesign/agency/team-2.webp", "/redesign/agency/team-3.webp"];
const LOGOS = [
  ["alacrity", "Alacrity Solutions"],
  ["cleanslate", "CleanSlate Services"],
  ["on-site", "On-Site Specialty Cleaning + Restoration"],
  ["property-doctors", "Property Doctors"],
];
const SEALS = ["iso", "soc", "gptw"];

function Arrow() {
  return (
    <svg width="11" height="11" viewBox="-1 -1 11 11" fill="none" aria-hidden>
      <path d="M0 9L9 0M3 0L9 0L9 6" stroke="#09090B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CopyCard({ mobile }: { mobile?: boolean }) {
  return (
    <div className={`flex flex-col rounded-[28px] ${glass} ${mobile ? "gap-[12px] px-[20px] py-[24px]" : "w-[680px] gap-[20px] pb-[40px] pl-[36px] pr-[36px] pt-[32px]"}`}>
      <span className="flex items-center gap-[8px] self-start rounded-full bg-white/70 py-[5px] pl-[10px] pr-[12px]">
        <span className="h-[6px] w-[6px] rounded-full bg-[#F99621]" />
        <span className="text-[12px] font-medium leading-[16px] text-[#18181B]">Agency</span>
      </span>
      <h1
        className={`font-medium text-[#18181B] ${mobile ? "text-[35px] leading-[44px] tracking-[-0.875px]" : "text-[48px] leading-[54px] tracking-[-1.2px]"}`}
      >
        Your talent partner,
        <br />
        not just a staffing agency.
      </h1>
      <p className={`text-[18px] text-[#52525B] ${mobile ? "leading-[23px]" : "leading-[28px]"}`}>
        One placement or an entire team — we scale to what you need.
      </p>
      <Link
        href={ROUTES.contact}
        className="group flex h-[48px] items-center gap-[14px] self-start rounded-full bg-[#18181B] pl-[22px] pr-[6px] text-[16px] font-medium leading-[24px] text-white transition-colors hover:bg-[#27272A]"
      >
        Work with us
        <span className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-[#F99621] transition-transform duration-200 group-hover:rotate-45">
          <Arrow />
        </span>
      </Link>
    </div>
  );
}

function TeamCard() {
  return (
    <div className="flex w-[320px] flex-col gap-[14px] rounded-[22px] bg-white p-[20px] shadow-[0_20px_44px_rgba(77,38,0,0.16)]">
      <div className="flex items-center justify-between">
        <span className="text-[16px] font-medium leading-[24px] text-[#18181B]">Build your team</span>
        <span className="flex items-center gap-[4px] text-[12px] font-medium leading-[16px] text-[#52525B]">
          <span className="h-[8px] w-[8px] rounded-full bg-[#F99621]" />3 roles
        </span>
      </div>
      <div className="flex gap-[8px]">
        {TEAM.map((src, i) => (
          <span key={src} className="ag-slot relative h-[56px] w-[56px] overflow-hidden rounded-[12px]" style={{ "--i": i } as React.CSSProperties}>
            <Image src={src} alt="" fill sizes="56px" className="object-cover" />
          </span>
        ))}
        <span className="ag-add flex h-[56px] w-[56px] items-center justify-center rounded-[12px] border border-dashed border-[#E4E4E7] text-[24px] font-semibold leading-[32px] text-[#71717A]">
          +
        </span>
      </div>
      <p className="rounded-[10px] border border-[#F4F4F5] bg-[#FAFAFA] px-[12px] py-[10px] text-[14px] leading-[20px] text-[#52525B]">
        One placement or a full team, scaled to what you need.
      </p>
      <div className="flex gap-[6px]">
        {SIZES.map((s, i) => (
          <span key={s} className="ag-size rounded-full px-[12px] py-[6px] text-[12px] font-medium leading-[16px]" data-i={i}>
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

function CertPill() {
  return (
    <div className={`flex w-[293px] items-center gap-[12px] rounded-full py-[8px] pl-[8px] pr-[18px] ${glass} bg-white/40`}>
      <span className="flex">
        {SEALS.map((k, i) => (
          <span key={k} className={`relative h-[36px] w-[36px] overflow-hidden rounded-full bg-white shadow-[inset_0_0_0_2px_#fff] ${i ? "-ml-[10px]" : ""}`}>
            <Image src={`/redesign/certs/${k}.webp`} alt="" fill sizes="36px" className="object-contain p-[2px]" />
          </span>
        ))}
      </span>
      <span className="flex flex-col gap-px">
        <span className="text-[14px] font-medium leading-[20px] text-[#18181B]">ISO 27001 · SOC 2 Type II</span>
        <span className="text-[12px] leading-[16px] text-[#52525B]">HIPAA · Great Place to Work</span>
      </span>
    </div>
  );
}

const Pulse = () => (
  <span className="relative block h-[22px] w-[22px]">
    <span className="ag-ping absolute inset-0 rounded-full bg-white/40" />
    <span className="absolute inset-0 rounded-full bg-white/40 shadow-[inset_0_0_0_1.5px_#fff]" />
    <span className="absolute left-[7px] top-[7px] h-[8px] w-[8px] rounded-full bg-white" />
  </span>
);
const HotspotLabel = () => (
  <span className={`whitespace-nowrap rounded-full px-[12px] py-[6px] text-[12px] font-medium leading-[16px] text-[#18181B] ${glass} bg-white/[0.45]`}>
    Dedicated account manager
  </span>
);

export default function AgencyHero() {
  return (
    <section className="relative overflow-hidden">
      <PlayWhenVisible />
      {/* Mobile */}
      <div className="relative flex flex-col gap-[16px] px-[24px] py-[48px] lg:hidden">
        <div className="absolute inset-x-0 top-0 h-[703px]">
          <Image src="/redesign/agency/hero-mobile.webp" alt="" fill priority sizes="390px" className="object-cover" />
        </div>
        <div className="relative">
          <CopyCard mobile />
        </div>
        <div className="relative flex items-center gap-[12px]">
          <Pulse />
          <HotspotLabel />
        </div>
        <div className="relative">
          <TeamCard />
        </div>
        <div className="relative">
          <CertPill />
        </div>
      </div>

      {/* Desktop */}
      <div className="desk-zoom relative hidden h-[820px] lg:block">
        <Image src="/redesign/agency/hero.webp" alt="A smiling team working together around a laptop" fill priority sizes="100vw" className="object-cover" />
        <span aria-hidden className="absolute inset-x-0 top-0 h-[180px] bg-[linear-gradient(180deg,rgba(255,247,237,0.85),rgba(255,247,237,0))]" />
        <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
          <span aria-hidden className="absolute left-[116px] top-[100px] h-px w-[1208px] bg-white/60" />
          <div className="absolute left-[116px] top-[140px]">
            <CopyCard />
          </div>
          <div className="absolute left-[116px] top-[508px]">
            <TeamCard />
          </div>
          <div className="absolute left-[1000px] top-[432px]">
            <Pulse />
            <svg width="31" height="47" viewBox="0 0 31 47" fill="none" aria-hidden className="absolute left-[11px] top-[22px]">
              <path d="M0.6 0V46.4H31" stroke="#fff" strokeWidth="1.2" strokeDasharray="3 3" />
            </svg>
            <span className="absolute left-[44px] top-[56px]">
              <HotspotLabel />
            </span>
          </div>
          <div className="absolute left-[1031px] top-[560px]">
            <CertPill />
          </div>
          {/* The strip runs to the right edge of the window on wide screens. */}
          <div className="absolute left-[640px] top-[714px] flex h-[106px] items-center gap-[40px] rounded-tl-[28px] bg-white px-[40px] after:absolute after:left-full after:top-0 after:h-full after:w-[50vw] after:bg-white">
            {LOGOS.map(([k, name]) => (
              <span key={k} className="relative h-[58px] w-[150px] opacity-70">
                <Image src={`/redesign/logos/${k}-mono.webp`} alt={name} fill sizes="150px" className="object-contain" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
