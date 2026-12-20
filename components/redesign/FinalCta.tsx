import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/redesign/routes";

// Figma: Home · Desktop › Final CTA (252:2296). 1440×809 at desktop. Static in the prototype.
// Layer blur 160 ≈ CSS blur(80px).

const AVATARS = [1, 2, 3, 4].map((i) => `/redesign/cta/avatar-${i}.webp`);

// white: Blog has the section on white on desktop.
export default function FinalCta({ white = false }: { white?: boolean }) {
  return (
    <section className={`bg-[#FAFAFA] ${white ? "lg:bg-white" : ""}`}>
      {/* Figma: Home · Mobile › Final CTA (1027:23226). 390×432. */}
      <div className="px-[16px] py-[40px] lg:hidden">
        <div className="relative flex flex-col items-center gap-[20px] overflow-hidden rounded-[28px] bg-[#FFFCF8] px-[24px] py-[48px] text-center">
          <span aria-hidden className="absolute left-[-90px] top-[-60px] h-[260px] w-[300px] rounded-full bg-[#FA9621]/25 blur-[40px]" />
          <span aria-hidden className="absolute left-[180px] top-[160px] h-[220px] w-[260px] rounded-full bg-[#F7D90F]/[0.22] blur-[40px]" />
          <h2 className="relative text-[24px] font-semibold leading-[32px] tracking-[-0.24px] text-[#18181B]">
            Ready to build your remote team?
          </h2>
          <p className="relative text-[16px] leading-[24px] text-[#52525B]">
            Tell us what you need. We&apos;ll have the right talent matched and ready within 7 days.
          </p>
          <Link
            href={ROUTES.contact}
            className="relative flex h-[52px] items-center gap-[10px] rounded-full bg-[#18181B] py-[6px] pl-[22px] pr-[6px] text-[16px] font-medium leading-[24px] text-white"
          >
            Book a call
            <span className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#F99621] text-[#09090B]">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden className="overflow-visible">
                <path d="M0 10L10 0M3 0H10V7" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </span>
          </Link>
          <div className="relative flex items-center gap-[10px] text-left">
            <div className="flex">
              {AVATARS.map((src, i) => (
                <span
                  key={src}
                  className="relative h-[32px] w-[32px] overflow-hidden rounded-full [&:not(:first-child)]:ml-[-10px]"
                  style={{ zIndex: i }}
                >
                  <Image src={src} alt="" width={32} height={32} className="h-full w-full object-cover" />
                  <span aria-hidden className="absolute inset-0 rounded-full shadow-[inset_0_0_0_2px_#fff]" />
                </span>
              ))}
            </div>
            <div className="flex flex-col">
              <span className="text-[12px] font-medium leading-[16px] text-[#18181B]">Vetted &amp; trained talent</span>
              <span className="text-[12px] leading-[16px] text-[#52525B]">ISO 27001 &amp; SOC 2 certified</span>
            </div>
          </div>
        </div>
      </div>

    <div className="desk-zoom hidden px-[64px] py-[96px] lg:block">
      <div className="relative mx-auto flex w-[1312px] flex-col items-center overflow-hidden rounded-[32px] bg-[#FFFCF8] pb-[201px] pt-[113px] text-center shadow-[0_24px_60px_rgba(102,51,0,0.08)]">
        <span aria-hidden className="absolute left-[-120px] top-[40px] h-[520px] w-[620px] rounded-full bg-[#F99621]/[0.22] blur-[80px]" />
        <span aria-hidden className="absolute left-[820px] top-[-40px] h-[480px] w-[560px] rounded-full bg-[#F7D90F]/25 blur-[80px]" />
        <span aria-hidden className="absolute left-[420px] top-[380px] h-[360px] w-[700px] rounded-full bg-[#FFB45A]/[0.18] blur-[80px]" />
        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[32px] shadow-[inset_0_0_0_1px_#F4F4F5]" />

        <h2 className="relative h-[135px] w-[454px] font-poppins text-[50px] font-medium leading-[67.2px] tracking-[-2.5px] text-[#18181B]">
          Ready to build your remote team?
        </h2>
        <p className="relative mt-[24px] w-[620px] text-[18px] leading-[28px] text-[#18181B]">
          Tell us what you need. We&apos;ll have the right talent matched and ready within 7 days
        </p>

        <div className="relative mt-[36px] flex items-center gap-[28px]">
          <Link
            href={ROUTES.contact}
            className="group flex h-[52px] items-center gap-[20px] rounded-full bg-[#18181B] py-[6px] pl-[24px] pr-[6px] text-[16px] font-medium leading-[24px] text-white shadow-[0_10px_24px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.2)] transition-colors duration-200 hover:bg-[#27272A]"
          >
            Book a call
            <span className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#F99621] text-[#09090B]">
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="none"
                aria-hidden
                className="overflow-visible transition-transform duration-200 ease-figma-out group-hover:-translate-y-[1px] group-hover:translate-x-[1px] motion-reduce:transition-none"
              >
                <path d="M0 10L10 0M3 0H10V7" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </span>
          </Link>

          <div className="flex items-center gap-[12px] text-left">
            <div className="flex">
              {AVATARS.map((src, i) => (
                <span
                  key={src}
                  className="relative h-[44px] w-[44px] overflow-hidden rounded-full [&:not(:first-child)]:ml-[-12px]"
                  style={{ zIndex: i }}
                >
                  <Image src={src} alt="" width={44} height={44} className="h-full w-full object-cover" />
                  <span aria-hidden className="absolute inset-0 rounded-full shadow-[inset_0_0_0_2.5px_#fff]" />
                </span>
              ))}
            </div>
            <div className="flex flex-col gap-[2px]">
              <span className="text-[14px] font-medium leading-[20px] text-[#18181B]">Vetted &amp; trained talent</span>
              <span className="text-[12px] leading-[16px] text-[#52525B]">ISO 27001 &amp; SOC 2 certified</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    </section>
  );
}
