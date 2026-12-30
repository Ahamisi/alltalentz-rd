import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { ArrowUpRight } from "./parts";

// Figma: Roles · bento › Card · Roles CTA (266:2537) 620×300 at desktop; mobile (1031:23530) 342×170.
// Orange card with a 40px white grid, a row of role icons (the end ones faded and cut by the edge),
// the title and a dark "Get … Talent" pill.

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

function CtaPill({ label, href }: { label: string; href: string }) {
  return (
    <Link
      href={href}
      className="inline-flex h-[44px] items-center gap-[12px] whitespace-nowrap rounded-full bg-[#18181B] py-[6px] pl-[20px] pr-[6px] text-[14px] font-medium leading-[20px] text-white transition-colors hover:bg-[#27272A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#18181B]"
    >
      {label}
      <span className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-white">
        <ArrowUpRight />
      </span>
    </Link>
  );
}

export function RolesCtaDesktop({ title, icons, cta }: { title: readonly [string, string]; icons: readonly Icon[]; cta: { label: string; href: string } }) {
  return (
    <div className="absolute left-[90px] top-[80px] h-[300px] w-[620px] overflow-hidden rounded-[24px] bg-[#F99621]">
      <span
        aria-hidden
        className="absolute inset-0 [background-image:linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(180deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:40px_40px]"
      />
      {/* Figma's row of seven, now drifting left forever; the mask keeps the faded ends (0.45). */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-[24px] h-[100px] overflow-hidden [mask-image:linear-gradient(90deg,rgba(0,0,0,0.45)_40px,#000_120px,#000_500px,rgba(0,0,0,0.45)_580px)]"
      >
        <div className="ind-icons absolute left-[-26px] top-[8px] flex gap-[22px]">
          {[...icons, ...icons, ...icons].map((I, i) => (
            <span
              key={i}
              className="flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-[14px] bg-white text-[#E07E0B] shadow-[0_8px_16px_rgba(102,38,0,0.2)]"
            >
              <I width={30} height={30} />
            </span>
          ))}
        </div>
      </div>
      <h2 className="absolute left-[40px] top-[128px] text-[32px] font-semibold leading-[40px] tracking-[-0.32px] text-[#09090B]">
        {title[0]}
        <br />
        {title[1]}
      </h2>
      <div className="absolute left-[40px] top-[232px]">
        <CtaPill {...cta} />
      </div>
    </div>
  );
}

export function RolesCtaMobile({ title, cta }: { title: readonly [string, string]; cta: { label: string; href: string } }) {
  return (
    <div className="flex flex-col gap-[12px] rounded-[24px] bg-[#F99621] px-[20px] py-[24px]">
      <h2 className="text-[26px] font-semibold leading-[33px] tracking-[-0.26px] text-[#09090B]">
        {title[0]}
        <br />
        {title[1]}
      </h2>
      <div>
        <CtaPill {...cta} />
      </div>
    </div>
  );
}
