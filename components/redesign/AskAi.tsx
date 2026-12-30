"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ROUTES } from "@/lib/redesign/routes";

// Figma: AI chatbot (988:23154). Fixed launcher (124×56) at right 28, with a 384×560 panel
// that opens to its left. A scripted assistant: four quick questions, each shows the
// visitor's bubble, a typing indicator for 1.2s, then a canned answer with one action and
// two follow-up chips. Every state change is a 200ms dissolve.
// Free-text questions are not answered by a model: they get a hand-off to the team.

type Topic = "cost" | "speed" | "roles" | "secure";

const TOPICS: Record<Topic, { q: string; a: string; action: { label: string; href: string }; next: [Topic, Topic] }> = {
  cost: {
    q: "How much does it cost?",
    a: "Entry-level and support roles start from $400/mo. Specialist and technical roles start from $1,500/mo. Full vetting, onboarding and 24/7 support are included.",
    action: { label: "See all pricing", href: ROUTES.pricing },
    next: ["speed", "roles"],
  },
  speed: {
    q: "How fast can I hire?",
    a: "You get a vetted shortlist in 48 hours, and your new hire can be working with your team within 7 days.",
    action: { label: "Request talent", href: ROUTES.getTalentz },
    next: ["cost", "roles"],
  },
  roles: {
    q: "Which roles do you cover?",
    a: "We place talent in six industries: Healthcare, Tech, Finance, Construction & Restoration, Legal and Pest Control. Need something else? We take custom requests too.",
    action: { label: "Explore industries", href: ROUTES.hireTalentz },
    next: ["cost", "speed"],
  },
  secure: {
    q: "Is my data secure?",
    a: "Yes. All Talentz is ISO 27001 and SOC 2 Type II certified and HIPAA compliant, so your data stays protected.",
    action: { label: "Talk to our team", href: ROUTES.contact },
    next: ["cost", "speed"],
  },
};

const FALLBACK = {
  a: "Good question. Our team can answer that one properly, so send it their way and they'll get back to you.",
  action: { label: "Talk to our team", href: ROUTES.contact },
};

type Convo = { q: string; topic: Topic | null; typing: boolean } | null;

const TYPING_MS = 1200;

const chip =
  "self-start rounded-full bg-white px-[14px] py-[8px] text-[13px] font-medium leading-[19px] text-[#18181B] shadow-[inset_0_0_0_1px_#E4E4E7] transition-colors duration-200 hover:bg-[#FAFAFA]";
const aiBubble = "max-w-[290px] self-start rounded-[6px_18px_18px_18px] bg-[#FAFAFA] px-[14px] py-[10px] text-[14px] leading-[20px] text-[#18181B]";
const fade = "animate-[ai-fade_200ms_ease-out_both] motion-reduce:animate-none";

export default function AskAi() {
  const [open, setOpen] = useState(false);
  const [convo, setConvo] = useState<Convo>(null);
  const [draft, setDraft] = useState("");
  const panelId = useId();
  const launcherRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!convo?.typing) return;
    const t = setTimeout(() => setConvo((c) => (c ? { ...c, typing: false } : c)), TYPING_MS);
    return () => clearTimeout(t);
  }, [convo]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const ask = (topic: Topic) => setConvo({ q: TOPICS[topic].q, topic, typing: true });
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const q = draft.trim();
    if (!q) return;
    setDraft("");
    setConvo({ q, topic: null, typing: true });
  };

  const answer = convo && !convo.typing ? (convo.topic ? TOPICS[convo.topic] : FALLBACK) : null;

  return (
    <>
      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label="Talentz AI"
          className={`fixed bottom-[92px] right-[16px] z-[60] flex h-[min(560px,calc(100dvh-108px))] w-[calc(100vw-32px)] max-w-[358px] lg:bottom-[190px] lg:right-[168px] lg:h-[560px] lg:w-[384px] lg:max-w-none flex-col overflow-hidden rounded-[24px] bg-white font-geist shadow-[inset_0_0_0_1px_#E4E4E7,0_20px_56px_rgba(0,0,0,0.22)] ${fade}`}
        >
          <div className="flex h-[73px] shrink-0 items-center gap-[12px] py-[16px] pl-[21px] pr-[17px]">
            <span className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#F99621]">
              <img src="/redesign/ai/spark.svg" alt="" width={20} height={20} />
            </span>
            <span className="flex flex-1 flex-col">
              <span className="text-[15px] font-semibold leading-[22px] text-[#18181B]">Talentz AI</span>
              <span className="text-[12px] leading-[17px] text-[#52525B]">Ask anything about hiring with us</span>
            </span>
            <button
              type="button"
              onClick={() => setConvo(null)}
              aria-label="Start over"
              className="flex h-[32px] w-[32px] items-center justify-center rounded-full transition-colors duration-200 hover:bg-[#FAFAFA]"
            >
              <img src="/redesign/ai/restart.svg" alt="" width={16} height={16} />
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                launcherRef.current?.focus();
              }}
              aria-label="Close chat"
              className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-[#FAFAFA] transition-colors duration-200 hover:bg-[#F4F4F5]"
            >
              <img src="/redesign/ai/close16.svg" alt="" width={16} height={16} />
            </button>
          </div>

          <div className="flex min-h-0 flex-1 flex-col gap-[12px] overflow-y-auto px-[20px] pb-[12px] pt-[20px]" aria-live="polite">
            {!convo ? (
              <div key="welcome" className={`flex flex-col gap-[12px] ${fade}`}>
                <p className={aiBubble}>Hi, I&apos;m the All Talentz AI assistant. What would you like to know?</p>
                <div className="flex flex-col gap-[8px]">
                  {(Object.keys(TOPICS) as Topic[]).map((t) => (
                    <button key={t} type="button" onClick={() => ask(t)} className={chip}>
                      {TOPICS[t].q}
                    </button>
                  ))}
                </div>
                <Link
                  href={ROUTES.contact}
                  className="flex items-center gap-[6px] self-start pt-[4px] text-[13px] font-medium leading-[19px] text-[#A65A08] hover:underline"
                >
                  Prefer a person? Talk to our team
                  <img src="/redesign/ai/arrow14.svg" alt="" width={14} height={14} />
                </Link>
              </div>
            ) : (
              <div key={convo.q + String(convo.typing)} className={`flex flex-col gap-[12px] ${fade}`}>
                <p className="max-w-[290px] self-end rounded-[18px_18px_6px_18px] bg-[#18181B] px-[14px] py-[10px] text-[14px] leading-[20px] text-white">
                  {convo.q}
                </p>
                {!answer ? (
                  <span className="flex gap-[5px] self-start rounded-[6px_18px_18px_18px] bg-[#FAFAFA] p-[16px]" aria-label="Typing">
                    {[1, 0.6, 0.3].map((o, i) => (
                      <span
                        key={i}
                        className="h-[7px] w-[7px] animate-pulse rounded-full bg-[#71717A] motion-reduce:animate-none"
                        style={{ opacity: o, animationDelay: `${i * 150}ms` }}
                      />
                    ))}
                  </span>
                ) : (
                  <>
                    <p className={aiBubble}>{answer.a}</p>
                    <Link
                      href={answer.action.href}
                      className="flex h-[40px] items-center gap-[8px] self-start rounded-full bg-[#F99621] pl-[16px] pr-[14px] text-[14px] font-medium leading-[20px] text-[#09090B] transition-colors duration-200 hover:bg-[#E07E0B]"
                    >
                      {answer.action.label}
                      <img src="/redesign/ai/arrow16.svg" alt="" width={16} height={16} />
                    </Link>
                    {convo.topic && (
                      <div className="flex flex-col gap-[8px] pt-[8px]">
                        <span className="text-[12px] leading-[17px] text-[#52525B]">You could also ask</span>
                        {TOPICS[convo.topic].next.map((t) => (
                          <button key={t} type="button" onClick={() => ask(t)} className={chip}>
                            {TOPICS[t].q}
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>

          <form onSubmit={send} className="flex shrink-0 flex-col items-center gap-[10px] px-[16px] pb-[14px]">
            <div className="flex h-[52px] w-full items-center rounded-full bg-white py-[6px] pl-[18px] pr-[6px] shadow-[inset_0_0_0_1px_#E4E4E7] focus-within:shadow-[inset_0_0_0_1px_#E07E0B]">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                aria-label="Type your question"
                placeholder="Type your question…"
                maxLength={500}
                className="min-w-0 flex-1 bg-transparent text-[14px] leading-[20px] text-[#18181B] outline-none placeholder:text-[#71717A]"
              />
              <button
                type="submit"
                aria-label="Send"
                className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#F99621] transition-colors duration-200 hover:bg-[#E07E0B]"
              >
                <img src="/redesign/ai/send.svg" alt="" width={18} height={18} />
              </button>
            </div>
            <p className="text-[11px] leading-[16px] text-[#52525B]">AI can make mistakes. Please confirm details with our team.</p>
          </form>
        </div>
      )}

      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        className="fixed bottom-[24px] right-[16px] z-[60] lg:bottom-[260px] lg:right-[28px] flex h-[56px] w-[124px] items-center justify-center gap-[8px] rounded-full bg-[#F99621] font-geist text-[15px] font-semibold leading-[22px] text-[#09090B] shadow-[0_8px_24px_rgba(0,0,0,0.22)] transition-colors duration-200 hover:bg-[#E07E0B]"
      >
        <img src={open ? "/redesign/ai/close20.svg" : "/redesign/ai/spark.svg"} alt="" width={20} height={20} />
        {open ? "Close" : "Ask AI"}
      </button>
    </>
  );
}
