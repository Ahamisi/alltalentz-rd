"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import Button from "@/components/redesign/Button";
import { ArrowRight, StepPen, StepShield, StepUsers } from "@/components/redesign/icons";
import { ROUTES } from "@/lib/redesign/routes";

// Figma: Home · Desktop › How it works (165:1763). 1440×912 at desktop.
// Accordion (164:13654): the open step is 600px wide, closed steps 260px.
// Prototype: auto-advances every 4s, click a step to open it; smart animate 600ms.

const ADVANCE_MS = 4000;
const EASE = "duration-[600ms] ease-figma-in-out";

const MOBILE_STEPS = [
  { title: "Tell us what you need", body: "Share your role, vertical and timeline. We start matching immediately." },
  { title: "We source, vet and match", body: "We go straight to our pre-trained talent pool and find the talent for you." },
  { title: "Your hire is live", body: "Onboarded, integrated into your workflow and delivering from day one." },
];

const STEPS = [
  {
    Icon: StepPen,
    title: "Tell Us what you need",
    body: "Share your role, vertical, and timeline. We start matching immediately.",
    Mock: RequestForm,
  },
  {
    Icon: StepUsers,
    title: "We Source, Vet, and Match",
    body: "We go straight to our pre-trained talent pool and find the talent for you",
    Mock: Candidates,
  },
  {
    Icon: StepShield,
    title: "Your Hire Is Live",
    body: "Onboarded, integrated into your workflow, and delivering from day one.",
    Mock: Hired,
  },
];

const card = "absolute rounded-[11.4px] bg-white shadow-[0_4px_12px_rgba(77,38,0,0.08)] font-montserrat";

function Chip({ label }: { label: string }) {
  return (
    <span className="flex h-[20px] items-center gap-[8px] rounded-[20px] bg-[#F6F3EF] px-[8px] text-[10px] leading-[12px] text-[#F99621]">
      {label}
      <img src="/redesign/how/close-10.svg" alt="" width={10} height={10} />
    </span>
  );
}

function RequestForm() {
  return (
    <div className={`${card} left-[20px] top-[20px] flex w-[351px] flex-col gap-[16px] px-[14px] py-[21px]`}>
      <p className="text-[16px] font-medium leading-[19.2px] text-black">Request form</p>
      <div className="flex flex-col gap-[12px] text-[12px] leading-[14.4px] text-black">
        <div className="flex flex-col gap-[8px]">
          Skill required
          <div className="flex h-[40px] items-center gap-[8px] rounded-[12px] px-[12px] shadow-[inset_0_0_0_1px_#E7E7E7]">
            <Chip label="Communication" />
            <Chip label="Accounting" />
          </div>
        </div>
        <div className="flex flex-col gap-[8px]">
          No of hires
          <div className="flex h-[40px] items-center justify-between rounded-[12px] px-[12px] text-[10px] leading-[12px] shadow-[inset_0_0_0_1px_#E7E7E7]">
            4
            <img src="/redesign/how/double-arrow.svg" alt="" width={24} height={24} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Candidate({ name, role, tags, x, y }: { name: string; role: string; tags: string[]; x: number; y: number }) {
  return (
    <div className={`${card} flex w-[351px] gap-[15.2px] px-[16px] py-[17.1px]`} style={{ left: x, top: y }}>
      <Image src="/redesign/how/avatar.webp" alt="" width={25} height={25} className="h-[25px] w-[25px] shrink-0 rounded-[7.6px] object-cover" />
      <div className="flex flex-col gap-[10.46px] text-[#121212]">
        <div className="flex flex-col gap-[6.65px]">
          <p className="whitespace-nowrap text-[15.2px] font-bold leading-[18.2px]">{name}</p>
          <p className="text-[11.4px] font-light leading-[13.7px]">{role}</p>
        </div>
        <div className="flex gap-[5.7px]">
          {tags.map((t) => (
            <span key={t} className="flex h-[19px] items-center whitespace-nowrap rounded-[53px] bg-[#F5EFFE] px-[7.6px] text-[9.5px] font-light leading-[11.4px] text-[#9747FF]">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Candidates() {
  return (
    <>
      <Candidate name="Omar Wale" role="Product Designer" tags={["5+yrs", "Wireframing", "Prototyping", "User Testing"]} x={20} y={18} />
      <Candidate name="Jenny Walkings" role="AR Specialist" tags={["3+yrs", "Bookkeeping", "Accounting", "PR Jobs"]} x={48} y={128} />
    </>
  );
}

function Toast({ icon, text, x, y, w, h }: { icon: string; text: string; x: number; y: number; w: number; h: number }) {
  return (
    <div
      className={`${card} flex items-center gap-[8px] rounded-[12px] px-[12px] text-[12px] leading-[15.6px] text-[#4F4F4F]`}
      style={{ left: x, top: y, width: w, height: h }}
    >
      <img src={icon} alt="" width={24} height={24} />
      <span className="whitespace-nowrap">{text}</span>
    </div>
  );
}

function Hired() {
  return (
    <>
      <Toast icon="/redesign/how/congrats-popper.svg" text="Welcome to the Team!!" x={40} y={30} w={246} h={58} />
      <Toast icon="/redesign/how/congrats-face.svg" text="Congratulations, you are hired!" x={20} y={124} w={303} h={70} />
    </>
  );
}

export default function HowItWorks() {
  const [open, setOpen] = useState(0);
  const [inView, setInView] = useState(false);
  const [cycle, setCycle] = useState(0); // bumps to restart the timer after a click
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const mobileRoot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only one layout is displayed; the hidden one never intersects.
    const els = [root.current, mobileRoot.current].filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.target.getClientRects().length) setInView(e.isIntersecting);
    }, { threshold: 0.35 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reduce) return;
    const t = setTimeout(() => setOpen((o) => (o + 1) % STEPS.length), ADVANCE_MS);
    return () => clearTimeout(t);
  }, [open, inView, reduce, cycle]);

  const select = (i: number) => {
    setOpen(i);
    setCycle((c) => c + 1);
  };

  return (
    <section className="bg-white">
      {/* Figma: Home · Mobile › How it works (1027:23099). Stacked step cards; the active one is
          highlighted and advances on the same 4s timer as desktop. Copy follows the mobile frame. */}
      <div className="flex flex-col gap-[20px] px-[24px] py-[56px] lg:hidden">
        <p className="text-[12px] font-semibold uppercase leading-[16px] tracking-[0.48px] text-[#A65A08]">How it works</p>
        <h2 className="text-[24px] font-semibold leading-[32px] tracking-[-0.24px] text-[#18181B]">
          From brief to working team member in 7 days.
        </h2>
        <div ref={mobileRoot} className="flex flex-col gap-[20px]">
          {MOBILE_STEPS.map((m, i) => {
            const active = i === open;
            return (
              <button
                key={m.title}
                type="button"
                onClick={() => select(i)}
                aria-pressed={active}
                className={`flex min-h-[134px] gap-[16px] rounded-[20px] p-[21px] text-left shadow-[inset_0_0_0_1px_#E4E4E7] transition-colors duration-[600ms] ease-figma-in-out ${
                  active ? "bg-[#FFF6EB]" : "bg-white"
                }`}
              >
                <span
                  className={`flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full text-[16px] font-medium leading-[24px] transition-colors duration-[600ms] ease-figma-in-out ${
                    active ? "bg-[#F99621] text-[#09090B]" : "bg-[#FAFAFA] text-[#18181B]"
                  }`}
                >
                  {i + 1}
                </span>
                <span className="flex flex-col gap-[6px]">
                  <span className="text-[12px] font-semibold uppercase leading-[16px] tracking-[0.48px] text-[#A65A08]">Step {i + 1}</span>
                  <span className="text-[16px] font-semibold leading-[24px] text-[#18181B]">{m.title}</span>
                  <span className="text-[14px] leading-[20px] text-[#52525B]">{m.body}</span>
                </span>
              </button>
            );
          })}
        </div>
        <Link
          href={ROUTES.getTalentz}
          className="flex h-[52px] items-center justify-center gap-[8px] rounded-full bg-[#F99621] text-[16px] font-medium leading-[24px] text-[#09090B]"
        >
          Get started
          <ArrowRight className="h-[18px] w-[18px]" />
        </Link>
      </div>

      <div className="desk-zoom hidden flex-col items-center py-[104px] text-center lg:flex">
        <h2 className="text-[48px] font-bold leading-[56px] tracking-[-0.48px] text-[#18181B]">How it works</h2>
        <p className="mt-[16px] text-[18px] leading-[28px] text-[#52525B]">From brief to working team member in 7 days.</p>

        <div ref={root} className="mt-[48px] flex h-[460px] w-[1152px] gap-[16px] text-left">
          {STEPS.map((s, i) => {
            const isOpen = i === open;
            const { Icon, Mock } = s;
            return (
              <div
                key={s.title}
                onClick={() => !isOpen && select(i)}
                className={`relative h-full shrink-0 overflow-hidden rounded-[24px] transition-[width,background-color] motion-reduce:transition-none ${EASE} ${
                  isOpen ? "w-[600px] bg-[#FFF6EB]" : "w-[260px] cursor-pointer bg-[#FAFAFA] hover:bg-[#F4F4F5]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => select(i)}
                  aria-expanded={isOpen}
                  className="absolute left-[24px] right-[24px] top-[26px] flex items-center gap-[10px] rounded-full text-left outline-none focus-visible:ring-2 focus-visible:ring-[#F99621]"
                >
                  <Icon className={`transition-colors ${EASE} ${isOpen ? "text-[#E07E0B]" : "text-[#3F3F46]"}`} />
                  <span
                    className={`flex h-[24px] items-center rounded-full px-[8px] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.48px] transition-colors ${EASE} ${
                      isOpen ? "bg-[#F99621] text-[#09090B]" : "bg-[#F4F4F5] text-[#52525B]"
                    }`}
                  >
                    Step {i + 1}
                  </span>
                </button>
                <div className="absolute left-[24px] right-[24px] top-[68px] flex flex-col gap-[12px]">
                  <h3 className="text-[24px] font-semibold leading-[32px] text-[#18181B]">{s.title}</h3>
                  <p
                    aria-hidden={!isOpen}
                    className={`w-[552px] text-[16px] leading-[24px] text-[#52525B] transition-opacity ${EASE} ${isOpen ? "opacity-100" : "opacity-0"}`}
                  >
                    {s.body}
                  </p>
                </div>
                <div
                  aria-hidden
                  className={`absolute left-[24px] h-[300px] w-[576px] overflow-hidden rounded-[16px] bg-white transition-[top,box-shadow] ${EASE} ${
                    isOpen
                      ? "top-[190px] shadow-[0_12px_32px_rgba(128,64,0,0.14)]"
                      : "top-[230px] shadow-[0_12px_32px_rgba(128,64,0,0.06)]"
                  }`}
                >
                  <div className="flex h-[32px] items-center gap-[6px] border-b border-[#F4F4F5] px-[14px]">
                    {[0, 1, 2].map((d) => (
                      <span key={d} className="h-[8px] w-[8px] rounded-full bg-[#3F3F46]/[0.35]" />
                    ))}
                  </div>
                  <div className="relative h-[268px] bg-[#FAFAFA]">
                    <Mock />
                  </div>
                  <span className="pointer-events-none absolute inset-0 rounded-[16px] shadow-[inset_0_0_0_1px_#E4E4E7]" />
                </div>
                {/* Figma draws frame strokes above content. */}
                <span
                  className={`pointer-events-none absolute inset-0 rounded-[24px] transition-shadow ${EASE} ${
                    isOpen ? "shadow-[inset_0_0_0_1px_#F99621]" : "shadow-[inset_0_0_0_1px_#F4F4F5]"
                  }`}
                />
              </div>
            );
          })}
        </div>

        <Button href={ROUTES.getTalentz} className="mt-[40px]">
          Get started
        </Button>
      </div>
    </section>
  );
}
