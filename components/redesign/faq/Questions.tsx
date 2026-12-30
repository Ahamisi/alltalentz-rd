"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { FaqItem } from "@/components/redesign/home/FAQ";
import { ROUTES } from "@/lib/redesign/routes";
import { TOPICS } from "./data";

// Figma: FAQ · Desktop (452:7381) › guide frame 1240×1367 at 100,132; Mobile (1035:25644) › Hero.
// In Figma the lines between topics stop 60px short of the frame on desktop; here they reach it.

const DASH = "#3F3F46 0 4px, transparent 4px 8px";
const hLine = { backgroundImage: `repeating-linear-gradient(90deg, ${DASH})` };
const vLine = { backgroundImage: `repeating-linear-gradient(180deg, ${DASH})` };
export const H = ({ className }: { className: string }) => (
  <span aria-hidden className={`absolute h-px ${className}`} style={hLine} />
);
export const V = ({ className }: { className: string }) => (
  <span aria-hidden className={`absolute w-px ${className}`} style={vLine} />
);

const ALL = "All Topics";
const NAMES = [ALL, ...TOPICS.map((t) => t.topic)];
const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F99621]";
const words = (s: string) => s.toLowerCase().split(/\s+/).filter(Boolean);

export default function Questions() {
  const [topic, setTopic] = useState(ALL);
  const [search, setSearch] = useState("");
  const [full, setFull] = useState(false);
  const [open, setOpen] = useState<string | null>(TOPICS[0].faqs[0].question);
  const root = useRef<HTMLDivElement>(null);

  const terms = words(search);
  const groups = TOPICS.filter((t) => topic === ALL || t.topic === topic)
    .map((t) => ({
      ...t,
      faqs: t.faqs.filter((f) =>
        terms.length
          ? terms.every((w) => `${f.question} ${f.answer}`.toLowerCase().includes(w))
          : full || topic !== ALL || !f.more
      ),
    }))
    .filter((t) => t.faqs.length);
  const count = groups.reduce((n, g) => n + g.faqs.length, 0);

  const pick = (t: string) => {
    setTopic(t);
    setSearch("");
  };
  const readAll = () => {
    pick(ALL);
    setFull(!full);
    // Either copy of the list may be the visible one.
    requestAnimationFrame(() =>
      [...(root.current?.querySelectorAll("[data-list]") ?? [])]
        .find((e) => e.getClientRects().length)
        ?.scrollIntoView({ block: "start" })
    );
  };

  const list = (mobile: boolean) => (
    <>
      {groups.map((g, n) => (
        <div
          key={g.topic}
          className={
            mobile
              ? "relative px-[11px] pb-[25px] pt-[24px]"
              : `relative pb-[44px] pl-[36px] pr-[40px] ${n ? "pt-[45px]" : "pt-[44px]"}`
          }
        >
          {n > 0 && <H className="inset-x-0 top-0" />}
          <h2
            className={`inline-block rounded-full bg-[#F4F4F5] py-[6px] align-top text-[12px] font-medium leading-[16px] ${mobile ? "px-[12px] text-[#18181B]" : "px-[14px] text-[#52525B]"}`}
          >
            {g.topic}
          </h2>
          <div
            className={`flex flex-col ${mobile ? "mt-[16px] gap-[12px]" : "mt-[32px] gap-[14px]"}`}
          >
            {g.faqs.map((f) => (
              <FaqItem
                key={f.question}
                q={f.question}
                a={f.answer}
                open={open === f.question}
                onToggle={() => setOpen((o) => (o === f.question ? null : f.question))}
                mobile={mobile}
              />
            ))}
          </div>
        </div>
      ))}
      {!count && (
        <p className="px-[24px] py-[48px] text-[16px] leading-[24px] text-[#52525B] lg:px-[36px]">
          No questions match “{search.trim()}”. Try another word, or{" "}
          <Link
            href={ROUTES.contact}
            className="font-medium text-[#A65A08] underline underline-offset-4"
          >
            ask us directly
          </Link>
          .
        </p>
      )}
    </>
  );

  const help = (
    <div className="flex flex-col gap-[8px] rounded-[18px] bg-white p-[20px]">
      <p className="text-[16px] font-semibold leading-[24px] text-[#18181B] lg:text-[20px] lg:leading-[28px]">
        Still have questions?
      </p>
      <p className="text-[14px] leading-[20px] text-[#52525B]">
        If you didn&apos;t find your answer, feel free to reach out.
      </p>
      <div className="mt-[14px] flex flex-wrap gap-[8px] text-[14px] font-medium leading-[20px]">
        <button
          type="button"
          onClick={readAll}
          className={`rounded-full bg-[#F4F4F5] px-[18px] py-[11px] text-[#18181B] transition-colors duration-200 hover:bg-[#E4E4E7] ${FOCUS}`}
        >
          {full ? "Show fewer" : "Read all FAQ"}
        </button>
        <Link
          href={ROUTES.contact}
          className={`rounded-full bg-[#F99621] px-[18px] py-[11px] text-[#09090B] transition-colors duration-200 hover:bg-[#FFA63D] ${FOCUS}`}
        >
          Contact Us
        </Link>
      </div>
    </div>
  );

  return (
    <section
      ref={root}
      aria-labelledby="faq-heading"
      className="desk-zoom px-[24px] pb-[48px] pt-[32px] lg:px-0 lg:pb-0 lg:pt-[132px]"
    >
      <div className="relative mx-auto lg:flex lg:min-h-[836px] lg:w-[1240px]">
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
          <H className="inset-x-0 top-0" />
          <H className="inset-x-0 bottom-0" />
          <V className="inset-y-0 left-0" />
          <V className="inset-y-0 right-0" />
          <V className="inset-y-0 left-[420px]" />
        </div>

        <div className="lg:w-[420px] lg:shrink-0 lg:py-[48px] lg:pl-[40px]">
          {/* The sidebar stays in view beside the questions when the window is tall enough for it. */}
          <div className="flex flex-col gap-[16px] lg:w-[320px] lg:gap-[24px] lg:[@media(min-height:780px)]:sticky lg:[@media(min-height:780px)]:top-[24px]">
            <h1
              id="faq-heading"
              className="text-[28px] font-semibold leading-[36px] tracking-[-0.28px] text-[#18181B] lg:text-[40px] lg:font-bold lg:leading-[46px] lg:tracking-[-0.4px]"
            >
              Frequently Asked <br className="lg:hidden" />
              Questions
            </h1>
            <p className="text-[16px] leading-[24px] text-[#52525B]">
              Get quick answers to your questions. <br className="hidden lg:block" />
              To understand more, contact us.
            </p>
            <label className="flex h-[46px] items-center gap-[10px] rounded-[12px] border border-[#E4E4E7] bg-white px-[14px] transition-colors focus-within:border-[#F99621]">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
                className="shrink-0 text-[#71717A]"
              >
                <circle cx="11.5" cy="11.5" r="9.5" stroke="currentColor" strokeWidth="1.5" />
                <path
                  d="M18.5 18.5L22 22"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <input
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setTopic(ALL);
                }}
                aria-label="Search questions"
                placeholder="Search questions"
                className="w-full min-w-0 border-0 bg-transparent p-0 text-[16px] leading-[24px] text-[#18181B] outline-none placeholder:text-[#71717A] focus:ring-0"
              />
            </label>
            <div
              role="group"
              aria-label="Topics"
              className="relative flex flex-wrap gap-[8px] lg:flex-col lg:flex-nowrap lg:gap-[2px] lg:py-[17px]"
            >
              <H className="inset-x-0 top-0 hidden lg:block" />
              <H className="inset-x-0 bottom-0 hidden lg:block" />
              {NAMES.map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={topic === t}
                  onClick={() => pick(t)}
                  className={`rounded-full border px-[14px] py-[8px] text-left text-[12px] font-medium leading-[16px] transition-colors duration-200 lg:rounded-none lg:border-0 lg:py-[9px] lg:text-[14px] lg:leading-[20px] ${FOCUS} ${
                    topic === t
                      ? "border-[#18181B] bg-[#18181B] text-white lg:bg-transparent lg:pl-[16px] lg:text-[#18181B] lg:shadow-[inset_2px_0_0_#F99621]"
                      : "border-[#E4E4E7] bg-white text-[#18181B] hover:bg-[#F4F4F5] lg:bg-transparent lg:font-normal lg:text-[#52525B] lg:hover:bg-transparent lg:hover:text-[#18181B]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="hidden lg:block">{help}</div>
          </div>
        </div>

        <p role="status" className="sr-only">
          {terms.length ? `${count} ${count === 1 ? "question" : "questions"} found` : ""}
        </p>
        <div data-list className="relative mt-[16px] scroll-mt-[80px] p-px lg:hidden">
          <H className="inset-x-0 top-0" />
          <H className="inset-x-0 bottom-0" />
          <V className="inset-y-0 left-0" />
          <V className="inset-y-0 right-0" />
          {list(true)}
        </div>
        <div data-list className="hidden w-[820px] scroll-mt-[24px] pl-px lg:block">
          {list(false)}
        </div>
        <div className="mt-[16px] lg:hidden">{help}</div>
      </div>
    </section>
  );
}
