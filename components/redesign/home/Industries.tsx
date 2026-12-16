import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/redesign/routes";

// Figma: Home · Desktop › Industries (151:1711). 1440×1120 at desktop.
// Fan cards use the exact Figma relativeTransform (origin top-left), so the
// fan lines up with the design. Hover: card lifts 24px, 350ms ease-out-back.

const CARDS = [
  { slug: "healthcare", title: "Healthcare", sub: "Medical billing · RCM", from: "#1F8A84", to: "#0A3533", m: [0.9744, -0.225, 0.225, 0.9744, 13.3417, 724.3696], href: ROUTES.healthcare },
  { slug: "technology", title: "Technology", sub: "Engineering · AI/ML", from: "#5B5BD6", to: "#1E1C55", m: [0.9914, -0.1305, 0.1305, 0.9914, 244.0069, 652.6794], href: ROUTES.tech },
  { slug: "construction", title: "Restoration", sub: "Construction · Xactimate", from: "#F99621", to: "#6B3305", m: [0.999, -0.0436, 0.0436, 0.999, 474.3998, 605.8608], href: ROUTES.construction },
  { slug: "pest", title: "Pest Control", sub: "Scheduling · Customer care", from: "#7FA332", to: "#26340D", m: [0.999, 0.0436, -0.0436, 0.999, 705.8476, 594.5198], href: ROUTES.pestControl },
  { slug: "finance", title: "Finance", sub: "Bookkeeping · AR/AP", from: "#D9A91A", to: "#4E3905", m: [0.9914, 0.1305, -0.1305, 0.9914, 938.2174, 618.7427], href: ROUTES.finance },
  { slug: "legal", title: "Legal", sub: "Paralegal · Legal VA", from: "#B0306A", to: "#420C28", m: [0.9744, 0.225, -0.225, 0.9744, 1173.3221, 665.8823], href: ROUTES.legal },
];

const GLOWS = [
  { x: -220, y: 120, w: 620, h: 520, c: "rgba(249,150,33,0.5)" },
  { x: 1080, y: 40, w: 620, h: 520, c: "rgba(255,189,31,0.34)" },
  { x: 420, y: 760, w: 700, h: 360, c: "rgba(249,150,33,0.42)" },
  { x: 980, y: 560, w: 420, h: 360, c: "rgba(201,95,6,0.4)" },
];

const SPARKLES = [
  [300, 190], [1120, 240], [380, 520], [1060, 560], [700, 96], [200, 640], [1250, 700], [560, 610],
];

// Left tags have the cursor rotated -90° above the pill's right end;
// right tags have it at the pill's top-left.
const TAGS = [
  { label: "Medical biller", x: 150, y: 250, color: "#F99621", side: "left", cursorX: 120 },
  { label: "AI/ML engineer", x: 176, y: 420, color: "#F7D90F", side: "left", cursorX: 131 },
  { label: "Paralegal", x: 1170, y: 262, color: "#F7D90F", side: "right", cursorX: 0 },
  { label: "Xactimate estimator", x: 1140, y: 430, color: "#F99621", side: "right", cursorX: 0 },
] as const;

function Cursor({ color }: { color: string }) {
  return (
    <svg width="17" height="17" viewBox="0 0 17 17" fill="none" aria-hidden className="absolute left-[-0.85px] top-[-0.85px]">
      <path
        d="M0.852988 0.852988L15.3117 6.0168L8.08233 8.08233L6.0168 15.3117L0.852988 0.852988Z"
        fill={color}
        stroke="black"
        strokeWidth="1.03276"
      />
    </svg>
  );
}

function Tag({ label, x, y, color, side, cursorX }: (typeof TAGS)[number]) {
  const left = side === "left";
  return (
    <div aria-hidden className="absolute h-[48px]" style={{ left: x, top: y }}>
      <span
        className={`absolute whitespace-nowrap rounded-full px-[12px] py-[6px] text-[12px] font-medium leading-[16px] text-[#09090B] ${left ? "left-0 top-[10px]" : "left-[14px] top-[14px]"}`}
        style={{ background: color }}
      >
        {label}
      </span>
      <span
        className="absolute left-0 top-0 h-[14px] w-[14px]"
        style={{
          transformOrigin: "0 0",
          transform: left ? `matrix(0, -1, 1, 0, ${cursorX}, 0)` : undefined,
        }}
      >
        <Cursor color={color} />
      </span>
    </div>
  );
}

function FanCard({ card, index }: { card: (typeof CARDS)[number]; index: number }) {
  return (
    <Link
      href={card.href}
      className="group absolute left-0 top-0 h-[400px] w-[260px] outline-none"
      style={{ transformOrigin: "0 0", transform: `matrix(${card.m.join(",")})` }}
    >
      <div
        className="absolute inset-x-0 top-[24px] h-[376px] overflow-hidden rounded-[20px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.18),inset_0_1px_0_rgba(255,255,255,0.18),0_16px_32px_rgba(0,0,0,0.4)] transition-[transform,box-shadow] duration-[350ms] ease-out-back group-hover:-translate-y-[24px] group-hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.5),inset_0_1px_0_rgba(255,255,255,0.18),0_28px_48px_rgba(0,0,0,0.55)] group-focus-visible:-translate-y-[24px] group-focus-visible:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.5),0_0_0_3px_#F99621]"
        style={{ background: `linear-gradient(180deg, ${card.from} 0%, ${card.to} 100%)` }}
      >
        <span className="absolute inset-x-0 top-0 h-[180px] bg-[linear-gradient(180deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0)_100%)]" />
        <p className="absolute left-[20px] top-[22px] w-[192px] text-[20px] font-semibold leading-[28px] text-white">{card.title}</p>
        <p className="absolute left-[20px] top-[56px] text-[12px] leading-[16px] text-white/[0.72]">{card.sub}</p>
        <span className="absolute right-[20px] top-[24px] font-geist-mono text-[12px] leading-[16px] text-white/60">
          {String(index + 1).padStart(2, "0")}
        </span>
        <Image
          src={`/redesign/industries/${card.slug}.webp`}
          alt=""
          width={236}
          height={236}
          sizes="236px"
          className="absolute left-[12px] top-[132px] h-[236px] w-[236px] rounded-[14px] object-cover"
        />
      </div>
    </Link>
  );
}

// Figma: Home · Mobile › Industries (1027:23043). Cards sit flat in a sideways-scrolling row.
// The mobile frame uses light-theme greys (#52525B body, #A65A08 eyebrow) on this near-black
// background, which fails contrast, so the desktop's light text colours are used instead.
function MobileIndustries() {
  return (
    <div className="flex flex-col gap-[20px] bg-[linear-gradient(180deg,#0A0705_0%,#140B04_100%)] py-[56px] lg:hidden">
      <div className="flex items-center gap-[12px] px-[24px] text-[12px] font-medium leading-[16px]">
        <span className="flex h-[30px] items-center gap-[6px] rounded-full bg-[linear-gradient(90deg,rgba(249,150,33,0.4)_0%,rgba(247,217,15,0.25)_100%)] px-[12px] text-[#FAFAFA] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.72)]">
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
            <path d="M5 0L6.06066 3.93934L10 5L6.06066 6.06066L5 10L3.93934 6.06066L0 5L3.93934 3.93934L5 0Z" fill="#F7D90F" />
          </svg>
          6 industries
        </span>
        <span className="text-[#FDBE68]">Vetted. Trained. Ready.</span>
      </div>
      <h2 className="px-[24px] text-center">
        <span className="block bg-[linear-gradient(180deg,#FFFFFF_0%,#FFE2BC_100%)] bg-clip-text text-[32px] font-medium leading-[36.8px] tracking-[-0.64px] text-transparent">
          Specialists who speak
        </span>
        <span className="mt-[20px] block bg-[linear-gradient(90deg,#FBE77A_0%,#F7D90F_35%,#F99621_70%,#E8730A_100%)] bg-clip-text font-serif italic text-[38px] leading-[43.7px] tracking-[-0.38px] text-transparent">
          your industry&apos;s language
        </span>
      </h2>
      <p className="px-[24px] text-center text-[16px] leading-[24px] text-[#D4D4D8]">
        From medical billing to Xactimate estimates, every All Talentz professional is vetted, trained for your
        industry and ready from day one.
      </p>
      <Link
        href={ROUTES.ourSolutions}
        className="mx-[24px] flex h-[48px] items-center gap-[16px] self-start rounded-full bg-[linear-gradient(180deg,#F4F4F5_0%,#A1A1AA_100%)] pl-[24px] pr-[6px] text-[14px] font-medium leading-[20px] text-[#0B0B0F] shadow-[0_0_24px_rgba(255,255,255,0.18),inset_0_1px_0_rgba(255,255,255,0.9)]"
      >
        Find your industry team
        <span className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-[#F99621]">
          <img src="/redesign/icons/cta-arrow.svg" alt="" width={16} height={14} />
        </span>
      </Link>
      <div className="flex snap-x snap-mandatory scroll-px-[24px] gap-[12px] overflow-x-auto px-[24px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {CARDS.map((card, i) => (
          <Link key={card.slug} href={card.href} className="relative h-[400px] w-[260px] shrink-0 snap-start">
            <div
              className="absolute inset-x-0 top-[24px] h-[376px] overflow-hidden rounded-[20px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.18),inset_0_1px_0_rgba(255,255,255,0.18)]"
              style={{ background: `linear-gradient(180deg, ${card.from} 0%, ${card.to} 100%)` }}
            >
              <span className="absolute inset-x-0 top-0 h-[180px] bg-[linear-gradient(180deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0)_100%)]" />
              <p className="absolute left-[20px] top-[22px] text-[16px] font-semibold leading-[24px] text-white">{card.title}</p>
              <p className="absolute left-[20px] top-[56px] text-[12px] leading-[16px] text-white/[0.72]">{card.sub}</p>
              <span className="absolute right-[20px] top-[24px] font-geist-mono text-[12px] leading-[16px] text-white/60">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Image
                src={`/redesign/industries/${card.slug}.webp`}
                alt=""
                width={236}
                height={236}
                sizes="236px"
                className="absolute left-[12px] top-[132px] h-[236px] w-[236px] rounded-[14px] object-cover"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Industries() {
  return (
    <section>
      <MobileIndustries />
    <div className="desk-zoom relative hidden h-[1120px] overflow-hidden bg-[linear-gradient(180deg,#0A0705_0%,#140B04_100%)] lg:block">
      <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
        {GLOWS.map((g, i) => (
          <span
            key={i}
            aria-hidden
            className="absolute rounded-full blur-[90px]"
            style={{ left: g.x, top: g.y, width: g.w, height: g.h, background: g.c }}
          />
        ))}
        {SPARKLES.map(([x, y], i) => (
          <svg key={i} aria-hidden width="10" height="10" viewBox="0 0 10 10" className="absolute" style={{ left: x, top: y }}>
            <path d="M5 0L5.70711 4.29289L10 5L5.70711 5.70711L5 10L4.29289 5.70711L0 5L4.29289 4.29289L5 0Z" fill="#FFD9A0" fillOpacity="0.55" />
          </svg>
        ))}

        <div className="absolute inset-x-0 top-[112px] flex flex-col items-center text-center">
          <div className="flex items-center gap-[12px] text-[12px] font-medium leading-[16px]">
            <span className="flex h-[30px] items-center gap-[6px] rounded-full bg-[linear-gradient(90deg,rgba(249,150,33,0.4)_0%,rgba(247,217,15,0.25)_100%)] px-[12px] text-[#FAFAFA] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)]">
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
                <path d="M5 0L6.06066 3.93934L10 5L6.06066 6.06066L5 10L3.93934 6.06066L0 5L3.93934 3.93934L5 0Z" fill="#F9DE2A" />
              </svg>
              6 industries
            </span>
            <span className="text-[#FDBE68]">Vetted. Trained. Ready.</span>
          </div>
          <h2 className="mt-[18px]">
            <span className="block bg-[linear-gradient(180deg,#FFFFFF_0%,#FFE2BC_100%)] bg-clip-text text-[68px] font-medium leading-[76px] tracking-[-1.36px] text-transparent">
              Specialists who speak
            </span>
            <span className="mt-[2px] block bg-[linear-gradient(90deg,#FBE77A_0%,#F7D90F_35%,#F99621_70%,#E8730A_100%)] bg-clip-text font-serif italic text-[84px] leading-[88px] tracking-[-0.84px] text-transparent">
              your industry&apos;s language
            </span>
          </h2>
          <p className="mt-[18px] w-[600px] text-[18px] leading-[28px] text-[#D4D4D8]">
            From medical billing to Xactimate estimates, every All Talentz professional is vetted, trained for your
            industry and ready from day one.
          </p>
          <Link
            href={ROUTES.ourSolutions}
            className="group mt-[40px] flex h-[48px] items-center gap-[16px] rounded-full bg-[linear-gradient(180deg,#F4F4F5_0%,#A1A1AA_100%)] pl-[24px] pr-[6px] text-[14px] font-medium leading-[20px] text-[#0B0B0F] shadow-[0_0_24px_rgba(255,255,255,0.18),inset_0_1px_0_rgba(255,255,255,0.9)]"
          >
            Find your industry team
            <span className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-[#F99621]">
              <img
                src="/redesign/icons/cta-arrow.svg"
                alt=""
                width={16}
                height={14}
                className="transition-transform duration-200 group-hover:translate-x-[2px]"
              />
            </span>
          </Link>
        </div>

        {TAGS.map((t) => (
          <Tag key={t.label} {...t} />
        ))}

        {CARDS.map((c, i) => (
          <FanCard key={c.slug} card={c} index={i} />
        ))}
      </div>
    </div>
    </section>
  );
}
