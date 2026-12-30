import Image from "next/image";
import type { CSSProperties } from "react";
import { SOCIAL } from "../Footer";

// Figma: Internship · Desktop (478:7938) hero, 1440×892; Mobile (1036:28305) 390×1060. Figma has no motion here:
// the text and card fade in as on the other heroes.
//
// Applications are closed (see Closed.tsx), so the form is shown but switched off and nobody fills it in for
// nothing. To reopen it needs more than removing `disabled`: /api/internship also requires a CV, two department
// choices and three written answers, which Figma's short form doesn't have.

const d = (v: string) => ({ "--d": v }) as CSSProperties;
const LABEL = "text-[12px] font-medium leading-[16px] text-white/90";
const INPUT =
  "mt-[6px] block h-[38px] opacity-100 w-full cursor-not-allowed appearance-none rounded-[10px] border border-white/30 bg-white/10 px-[10px] text-[12px] leading-[20px] text-white/60 shadow-[inset_0_1px_3px_rgba(0,0,0,0.12)] placeholder:text-white/60 lg:h-[42px] lg:px-[12px] lg:text-[14px]";
const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function Text({ label, hint, type = "text" }: { label: string; hint: string; type?: string }) {
  return (
    <label className="min-w-0 flex-1">
      <span className={`block ${LABEL}`}>{label}</span>
      <input type={type} placeholder={hint} className={INPUT} />
    </label>
  );
}

function Choice({ label, hint }: { label: string; hint: string }) {
  return (
    <label className="relative block">
      <span className={`block ${LABEL}`}>{label}</span>
      <select className={INPUT}>
        <option>{hint}</option>
      </select>
      <svg
        aria-hidden
        width="12"
        height="7"
        viewBox="-1 -1 12 7"
        fill="none"
        className="absolute bottom-[16px] right-[12px] lg:bottom-[18px]"
      >
        <path
          d="M0 0L5 5L10 0"
          stroke="#fff"
          strokeOpacity="0.7"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </label>
  );
}

function Form() {
  return (
    <form
      aria-labelledby="intern-form"
      style={d("0.35s")}
      className="gt-in relative mt-[16px] rounded-[18px] bg-[linear-gradient(135deg,rgba(255,255,255,0.28),rgba(255,255,255,0.04)_45%,rgba(255,191,115,0.14)),linear-gradient(rgba(255,255,255,0.14),rgba(255,255,255,0.14))] p-[22px] shadow-[0_30px_60px_rgba(0,0,0,0.35),inset_0_1.5px_0_rgba(255,255,255,0.55),inset_0_0_24px_rgba(255,255,255,0.18),inset_0_-2px_6px_rgba(0,0,0,0.15)] backdrop-blur-[20px] lg:absolute lg:left-[904px] lg:top-[190px] lg:mt-0 lg:w-[420px] lg:rounded-[22px] lg:p-[27.5px]"
    >
      {/* Figma's gradient border */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[linear-gradient(135deg,rgba(255,255,255,0.95),rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.6))] p-[1.5px]"
        style={{ mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)" }}
      />
      <h2
        id="intern-form"
        className="text-[20px] font-semibold leading-[26px] text-white lg:text-[24px] lg:leading-[32px]"
      >
        Apply for the internship
      </h2>
      <p className="mt-[10px] text-[12px] leading-[16px] text-white/70 lg:mt-[14px]">
        Applications are closed right now.
      </p>
      <fieldset
        disabled
        className="mt-[11px] flex min-w-0 flex-col gap-[11px] lg:mt-[14px] lg:gap-[14px]"
      >
        <div className="flex gap-[10px] lg:gap-[12px]">
          <Text label="First name" hint="Your first name" />
          <Text label="Last name" hint="Your last name" />
        </div>
        <div className="flex gap-[10px] lg:gap-[12px]">
          <Text label="Email" hint="you@email.com" type="email" />
          <Text label="Phone" hint="+234 000 000 0000" type="tel" />
        </div>
        <Choice label="Field of study" hint="Select your field" />
        <Choice label="Graduation year" hint="Select year" />
        <button
          type="submit"
          className="h-[42px] cursor-not-allowed rounded-full bg-[#F99621] text-[14px] font-medium leading-[24px] text-[#09090B] shadow-[0_8px_22px_rgba(250,150,33,0.45),inset_0_1px_0_rgba(255,255,255,0.45)] lg:h-[48px] lg:text-[16px]"
        >
          Applications closed
        </button>
      </fieldset>
    </form>
  );
}

export default function Hero() {
  return (
    <section aria-labelledby="intern-heading" className="relative bg-white">
      <div className="desk-zoom relative overflow-hidden lg:h-[892px]">
        <div className="absolute inset-0 overflow-hidden lg:inset-[16px] lg:rounded-[32px]">
          <Image
            src="/redesign/internship/hero.webp"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 100vw, (min-width: 640px) 1600px, 1px"
            className="object-cover max-sm:hidden"
          />
          {/* Figma has a taller crop for phones, with one person. */}
          <Image
            src="/redesign/internship/hero-mobile.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 639px) 100vw, 1px"
            className="object-cover sm:hidden"
          />
          <span
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.55),rgba(0,0,0,0.35)_50%,rgba(0,0,0,0.7))] lg:bg-[linear-gradient(90deg,rgba(18,12,8,0.88),rgba(18,12,8,0.55)_55%,rgba(18,12,8,0.2))]"
          />
        </div>

        <div className="relative mx-auto max-w-[560px] px-[24px] py-[48px] lg:h-full lg:w-[1440px] lg:max-w-none lg:p-0">
          <p
            style={d("0.05s")}
            className="gt-in inline-block rounded-full border border-[#F99621] px-[15px] py-[7px] text-[12px] font-medium uppercase leading-[16px] tracking-[0.12em] text-[#F99621] max-[359px]:text-[10px] lg:absolute lg:left-[116px] lg:top-[200px]"
          >
            Graduate Internship Program
          </p>
          <h1
            id="intern-heading"
            style={d("0.1s")}
            className="gt-in mt-[16px] text-[min(43px,calc((100vw-48px)*0.125))] font-semibold leading-[1.256] tracking-[-0.03em] text-white lg:absolute lg:left-[116px] lg:top-[252px] lg:mt-0 lg:whitespace-nowrap lg:text-[72px] lg:leading-[76px]"
          >
            Start Your Career
            <br />
            Where It Actually
            <br />
            Counts
          </h1>
          <p
            style={d("0.2s")}
            className="gt-in mt-[16px] text-[18px] leading-[23px] text-white/[0.78] lg:absolute lg:left-[116px] lg:top-[500px] lg:mt-0 lg:w-[560px] lg:leading-[28px]"
          >
            Are you a recent graduate ready for real work? The All Talentz Graduate Internship
            Program hands you live projects, real mentors, and a great head start.
          </p>
          <div
            style={d("0.3s")}
            className="gt-in mt-[16px] flex flex-wrap items-start gap-[12px] text-[16px] font-medium leading-[24px] lg:absolute lg:left-[116px] lg:top-[616px] lg:mt-0"
          >
            <a
              href="#apply"
              className={`rounded-full bg-[#F99621] px-[26px] py-[15px] text-[#17110C] transition-colors duration-200 hover:bg-[#FFA63D] ${FOCUS}`}
            >
              Apply now →
            </a>
            <a
              href="#about"
              className={`rounded-full border border-white/40 bg-white/[0.08] px-[26px] py-[14px] text-white transition-colors duration-200 hover:bg-white/[0.18] ${FOCUS}`}
            >
              Learn more
            </a>
          </div>

          <Form />

          <div className="mt-[16px] flex w-max items-center gap-[12px] rounded-[20px] bg-white py-[12px] pl-[24px] pr-[28px] max-[359px]:px-[14px] lg:absolute lg:bottom-[16px] lg:left-[573px] lg:mt-0 lg:rounded-b-none lg:rounded-t-[24px]">
            <span className="flex">
              {["a", "b", "c"].map((n, i) => (
                <Image
                  key={n}
                  src={`/redesign/internship/face-${n}.webp`}
                  alt=""
                  width={34}
                  height={34}
                  className={`rounded-full border-2 border-white ${i ? "-ml-[10px]" : ""}`}
                />
              ))}
            </span>
            <p className="whitespace-nowrap text-[12px] leading-[16px] text-[#52525B]">
              <strong className="block text-[16px] font-medium leading-[24px] text-[#18181B]">
                Live projects
              </strong>
              Real mentors from day one
            </p>
          </div>
        </div>

        {/* Sits in the panel's own corner, so it follows the panel on wide screens. */}
        <div className="relative -mt-[36px] px-[24px] pb-[48px] max-lg:mx-auto max-lg:max-w-[560px] lg:absolute lg:bottom-[16px] lg:left-[16px] lg:mt-0 lg:p-0">
          <div className="flex w-max gap-[10px] rounded-[20px] bg-white px-[20px] py-[14px] lg:rounded-none lg:rounded-tr-[24px]">
            {[2, 3, 0, 1].map((i) => (
              <a
                key={SOCIAL[i].href}
                href={SOCIAL[i].href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={SOCIAL[i].label}
                className="flex h-[36px] w-[36px] items-center justify-center rounded-full border border-[#E4E4E7] text-[#18181B] transition-colors duration-200 hover:bg-[#FFF6EB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A65A08]"
              >
                {SOCIAL[i].icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
