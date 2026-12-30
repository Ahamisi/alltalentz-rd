import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ROUTES } from "@/lib/redesign/routes";
import Icon, { type IconName } from "../Icon";
import Play from "../Play";

// Figma: Pricing Model · Desktop (632:21818) hero, 1440×882; Mobile (1036:30003) 390×1323.
// The cards run the frame's own timeline ("pr-" in globals.css). The text has no motion in Figma; it fades in as
// on the other heroes. The text starts at 116px, under the logo (101px in Figma).

const vars = (v: Record<string, string>) => v as CSSProperties;
const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A65A08]";

const WAVES = [0, 1, 2, 3].map((i) => {
  const y = (a: number, b: number) => (a + ((b - a) * i) / 3).toFixed(2);
  return {
    d: `M0 ${y(107.67, 115.84)}C300 ${y(-32.33, -12.16)} 620 ${y(247.67, 231.84)} 1000 ${y(97.67, 93.84)}C1300 ${y(-52.33, -50.16)} 1500 ${y(-2.33, -0.16)} 1600 ${y(67.67, 57.84)}`,
    w: 2.5 - i * 0.4,
    o: 0.55 - i * 0.1,
  };
});

function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden max-lg:hidden">
      <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
        <span className="absolute left-[621px] top-[561px] h-[420px] w-[900px] origin-top-left rotate-[8deg] rounded-full bg-[#F99621]/[0.35] blur-[60px]" />
        <span className="absolute left-[201px] top-[701px] h-[260px] w-[700px] origin-top-left rotate-[6deg] rounded-full bg-[#F7D90F]/[0.22] blur-[55px]" />
        <span className="absolute left-[981px] top-[-119px] h-[420px] w-[520px] rounded-full bg-white/90 blur-[45px]" />
      </div>
      {/* Stretched to the window, so the lines never stop short on wide screens. */}
      <svg
        viewBox="0 0 1600 144"
        preserveAspectRatio="none"
        fill="none"
        overflow="visible"
        className="absolute left-[-4.1%] top-[561px] h-[144px] w-[111.1%] blur-[0.75px]"
      >
        {WAVES.map((w) => (
          <path
            key={w.w}
            d={w.d}
            stroke="#fff"
            strokeOpacity={w.o}
            strokeWidth={w.w}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
    </div>
  );
}

// A glass card: the outer layer drifts, the inner one springs in.
function Card({
  delay,
  drift,
  period,
  className,
  children,
}: {
  delay: number;
  drift: number;
  period: number;
  className: string;
  children: ReactNode;
}) {
  const start = delay + 0.7;
  return (
    <div
      className={`pr-drift w-max lg:absolute ${className}`}
      style={vars({
        "--f": `${drift}px`,
        "--p": `${period}s`,
        "--fd": `${start}s`,
        "--fl": `${start + period}s`,
      })}
    >
      <div className="pr-in h-full" style={vars({ "--d": `${delay}s` })}>
        {children}
      </div>
    </div>
  );
}

const GLASS =
  "h-full border-[1.5px] backdrop-blur-[14px] border-white/[0.85] bg-white/[0.42] shadow-[0_16px_40px_rgba(107,61,13,0.08)]";

function Price({ amount, delay, tone }: { amount: string; delay: number; tone: string }) {
  return (
    <p className={`mt-[4px] flex items-baseline gap-[4px] text-[12px] leading-[16px] ${tone}`}>
      from
      <strong
        className="pr-price text-[22px] font-semibold leading-[29px] text-[#18181B]"
        style={vars({ "--d": `${delay}s` })}
      >
        {amount}
      </strong>
      /mo
    </p>
  );
}

function RateCards() {
  return (
    <Play
      amount={0.2}
      className="mt-[16px] flex flex-col gap-[16px] lg:absolute lg:left-[701px] lg:top-[213px] lg:mt-0 lg:block lg:h-[459px] lg:w-[350px]"
    >
      <h2
        className="pr-in flex items-center gap-[6px] text-[10px] font-semibold uppercase leading-[13px] tracking-[0.1em] text-[#5C5C66] lg:absolute lg:left-[6px] lg:top-0"
        style={vars({ "--d": "0.2s" })}
      >
        <span aria-hidden className="h-[6px] w-[6px] rounded-full bg-[#F99621]" />
        What determines your rate
      </h2>
      <Card delay={0.35} drift={-6} period={1.9} className="lg:left-0 lg:top-[24px]">
        <div className={`w-[250px] rounded-[16px] px-[16px] py-[14px] ${GLASS}`}>
          <h3 className="text-[10px] font-semibold uppercase leading-[13px] tracking-[0.08em] text-[#5C5C66]">
            Entry-level &amp; support roles
          </h3>
          <Price amount="$400" delay={0.9} tone="text-[#52525B]" />
        </div>
      </Card>
      <Card delay={0.55} drift={7} period={1.95} className="self-end lg:left-[80px] lg:top-[118px]">
        <div className="w-[270px] rounded-[16px] border-[1.5px] border-white/[0.55] bg-[#F99621]/[0.78] px-[16px] py-[14px] text-[#09090B] shadow-[0_16px_40px_rgba(153,77,0,0.18)] backdrop-blur-[14px]">
          <h3 className="text-[10px] font-semibold uppercase leading-[13px] tracking-[0.08em]">
            Specialist &amp; technical roles
          </h3>
          <Price amount="$1,500" delay={1.1} tone="text-[#09090B]" />
          <p className="mt-[4px] text-[12px] leading-[16px]">
            Like AI/ML engineers &amp; developers
          </p>
        </div>
      </Card>
      <Card delay={0.75} drift={-5} period={1.85} className="lg:left-0 lg:top-[238px]">
        <div className={`w-[250px] rounded-[16px] px-[16px] py-[14px] ${GLASS}`}>
          <h3 className="text-[13px] font-semibold leading-[17px] text-[#18181B]">
            Every plan includes
          </h3>
          <ul className="mt-[8px] flex flex-col gap-[8px] text-[12px] leading-[16px] text-[#52525B]">
            {["Full vetting process", "Onboarding coordination", "24/7 operational support"].map(
              (t) => (
                <li key={t} className="flex items-center gap-[8px]">
                  <Icon name="check" size={16} className="text-[#E07E0B]" />
                  {t}
                </li>
              )
            )}
          </ul>
        </div>
      </Card>
      <Card delay={0.95} drift={6} period={1.9} className="self-end lg:left-[60px] lg:top-[404px]">
        <div
          className={`flex w-[242px] items-center gap-[10px] rounded-[14px] py-[10px] pl-[12px] pr-[14px] ${GLASS}`}
        >
          <span className="pr-pulse flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full bg-[#FFF6EB] text-[#E07E0B]">
            <Icon name="check" size={16} />
          </span>
          <p className="whitespace-nowrap text-[11px] leading-[14px] text-[#5C5C66]">
            <strong className="block text-[13px] font-semibold leading-[18px] text-[#18181B]">
              Talent matched
            </strong>
            Ready to deploy in under 48 hours
          </p>
        </div>
      </Card>
    </Play>
  );
}

const PROOF: { icon: IconName; t: string; v: string }[] = [
  { icon: "dollar", t: "Starting from", v: "$400 per month" },
  { icon: "clock", t: "Talent deployed", v: "in under 48 hours" },
];

export default function Hero() {
  return (
    <section
      aria-labelledby="pricing-heading"
      className="relative bg-[linear-gradient(102.5deg,#FFFFFF,#FFF6EB_32%,#FFDDB3_71.4%)] lg:bg-[linear-gradient(140.6deg,#FFFFFF,#FFF6EB_32%,#FFDDB3_71.4%)]"
    >
      <div className="desk-zoom relative overflow-hidden lg:h-[882px]">
        <Backdrop />
        <div className="relative mx-auto max-w-[560px] px-[24px] py-[48px] lg:h-full lg:w-[1440px] lg:max-w-none lg:p-0">
          <p
            style={vars({ "--d": "0.05s" })}
            className="gt-in flex w-max items-center gap-[8px] rounded-full border border-white bg-white/[0.42] py-[6px] pl-[11px] pr-[13px] text-[12px] font-medium uppercase leading-[16px] tracking-[0.12em] text-[#A65A08] lg:absolute lg:left-[116px] lg:top-[185px]"
          >
            <span aria-hidden className="h-[8px] w-[8px] rounded-full bg-[#F99621]" />
            Transparent pricing
          </p>
          <h1
            id="pricing-heading"
            style={vars({ "--d": "0.1s" })}
            className="gt-in mt-[16px] text-[min(38px,calc((100vw-48px)*0.111))] font-semibold leading-[1.263] tracking-[-0.03em] text-[#18181B] lg:absolute lg:left-[116px] lg:top-[239px] lg:mt-0 lg:whitespace-nowrap lg:text-[64px] lg:leading-[70px]"
          >
            Begin Your Journey
            <br />
            Towards Hiring
            <br />
            <span className="text-[#E07E0B]">World Class Talents</span>
          </h1>
          <p
            style={vars({ "--d": "0.2s" })}
            className="gt-in mt-[16px] text-[18px] leading-[23px] text-[#52525B] lg:absolute lg:left-[116px] lg:top-[473px] lg:mt-0 lg:w-[520px] lg:leading-[28px]"
          >
            Pricing varies based on the role, the experience level required, and the scope of your
            engagement.
          </p>
          <div
            style={vars({ "--d": "0.3s" })}
            className="gt-in mt-[16px] flex flex-wrap items-center gap-[10px] text-[16px] lg:gap-[12px] font-medium leading-[21px] max-[389px]:text-[15px] lg:absolute lg:left-[116px] lg:top-[553px] lg:mt-0"
          >
            <Link
              href={ROUTES.getTalentz}
              className={`group flex h-[52px] items-center gap-[16px] rounded-full bg-[#F99621] pl-[24px] pr-[6px] text-[#09090B] shadow-[0_8px_20px_-4px_rgba(250,150,33,0.3)] transition-colors duration-200 hover:bg-[#FFA63D] ${FOCUS}`}
            >
              Find Talent
              <span className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-white">
                <Icon
                  name="arrow"
                  size={20}
                  className="transition-transform duration-200 group-hover:translate-x-[2px] motion-reduce:transition-none"
                />
              </span>
            </Link>
            <Link
              href={ROUTES.contact}
              className={`flex h-[52px] items-center rounded-full border border-[#E4E4E7] bg-white/60 px-[18px] text-[#18181B] transition-colors duration-200 hover:bg-white lg:px-[24px] ${FOCUS}`}
            >
              Talk to our team
            </Link>
          </div>

          <div className="relative mt-[16px] aspect-square max-lg:overflow-hidden max-lg:rounded-[20px] lg:absolute lg:left-[761px] lg:top-[185px] lg:mt-0 lg:h-[700px] lg:w-[700px]">
            <Image
              src="/redesign/pricing/hero.webp"
              alt="Smiling professional in a striped shirt holding a laptop"
              fill
              priority
              sizes="(min-width: 1024px) 700px, 100vw"
              className="object-cover"
            />
          </div>

          <RateCards />

          <dl
            style={vars({ "--d": "0.4s" })}
            className="gt-in mt-[16px] flex flex-wrap gap-x-[12px] gap-y-[12px] lg:absolute lg:left-[116px] lg:top-[753px] lg:mt-0 lg:gap-x-[32px]"
          >
            {PROOF.map((x) => (
              <div key={x.t} className="flex items-center gap-[10px]">
                <span className="flex h-[40px] w-[40px] items-center justify-center rounded-full border border-white bg-white/80 text-[#E07E0B]">
                  <Icon name={x.icon} size={20} />
                </span>
                <div>
                  <dt className="text-[12px] leading-[16px] text-[#5C5C66]">{x.t}</dt>
                  <dd className="text-[14px] font-semibold leading-[20px] text-[#18181B]">{x.v}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
