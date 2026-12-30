"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ROUTES } from "@/lib/redesign/routes";

// Figma: Popup · Lead form (726:22671). Opens 0.8s after the page loads as an overlay,
// 350ms dissolve (ease-out). 440×643 card centred on a blurred dark backdrop.
// Submits to /api/quick-lead, the same endpoint as the old site's welcome popup.
// Shown once per browser session so it doesn't return on every page.

const OPEN_DELAY_MS = 800;
const SEEN_KEY = "at-lead-popup-seen";

type Fields = { name: string; email: string; phone: string; talentNeeded: string };
const EMPTY: Fields = { name: "", email: "", phone: "", talentNeeded: "" };

const BENEFITS = [
  "Pre-vetted talent, assigned in under 48 hours",
  "Up to 75% less than a local hire",
  "No commitment, no hidden fees",
];

function Star() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="#E07E0B" aria-hidden>
      <path d="M7 .6l1.9 4.1 4.5.5-3.3 3.1.9 4.4L7 10.5l-3.9 2.2.9-4.4L.7 5.2l4.4-.5L7 .6z" />
    </svg>
  );
}

const field =
  "w-full rounded-[12px] bg-white px-[16px] text-[14px] leading-[18.2px] text-[#18181B] shadow-[inset_0_0_0_1px_#E4E4E7] outline-none transition-shadow duration-200 placeholder:text-[#71717A] focus:shadow-[inset_0_0_0_1px_#E07E0B] aria-[invalid=true]:shadow-[inset_0_0_0_1px_#EF4444]";

export default function LeadPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Fields>(EMPTY);
  const [invalid, setInvalid] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (sessionStorage.getItem(SEEN_KEY)) return;
    const t = setTimeout(() => {
      sessionStorage.setItem(SEEN_KEY, "1");
      setOpen(true);
    }, OPEN_DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    headingRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = overflow;
    };
  }, [open]);

  if (!open) return null;

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (invalid[k]) setInvalid((v) => ({ ...v, [k]: false }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const bad = {
      name: !form.name.trim(),
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()),
      talentNeeded: !form.talentNeeded.trim(),
    };
    setInvalid(bad);
    if (bad.name || bad.email || bad.talentNeeded || status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/quick-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          talentNeeded: form.talentNeeded.trim(),
          source: pathname ?? "/",
        }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center font-geist animate-[ai-fade_350ms_ease-out_both] motion-reduce:animate-none">
      {/* Clicking the backdrop closes, as in the prototype. Not a button: keyboard users have Esc and the × button. */}
      <div aria-hidden onClick={() => setOpen(false)} className="absolute inset-0 bg-[#08080A]/[0.55] backdrop-blur-[6px]" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lead-popup-title"
        className="relative flex max-h-[calc(100vh-32px)] w-[440px] flex-col supports-[height:100dvh]:max-h-[calc(100dvh-32px)]"
      >
        {/* Above the scrolling card, so nothing in it covers the button and it stays put when the card scrolls. */}
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close"
          className="absolute right-[16px] top-[16px] z-10 flex h-[32px] w-[32px] items-center justify-center rounded-full bg-[#FAFAFA] text-[#52525B] transition-colors duration-200 before:absolute before:-inset-[6px] before:content-[''] hover:bg-[#F4F4F5]"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path d="M3.2 3.2l5.6 5.6M8.8 3.2L3.2 8.8" />
          </svg>
        </button>
        <div data-lenis-prevent className="relative flex min-h-0 flex-col overflow-y-auto overscroll-contain rounded-[24px] bg-white pb-[25px] pl-[29px] pr-[29px] pt-[29px] shadow-[inset_0_0_0_1px_#E4E4E7,0_24px_64px_rgba(0,0,0,0.28)]">
          <span
            aria-hidden
            className="pointer-events-none absolute left-[200px] top-[-140px] h-[260px] w-[360px] rounded-full blur-[20px]"
            style={{ background: "radial-gradient(closest-side, rgba(250,150,33,0.22), rgba(250,150,33,0))" }}
          />
          <div className="relative flex h-[14px] items-center gap-[6px]">
            <Star />
            <Star />
            <span className="text-[11px] font-semibold leading-[14.3px] tracking-[0.66px] text-[#52525B]">HIRE IN UNDER 48 HOURS</span>
          </div>
          <h2
            id="lead-popup-title"
            ref={headingRef}
            tabIndex={-1}
            className="relative mt-[10px] h-[34px] text-[26px] font-semibold leading-[33.8px] tracking-[-0.52px] text-[#18181B] outline-none"
          >
            {status === "sent" ? "Thanks, we’re on it." : "Let’s find your next hire."}
          </h2>

          {status === "sent" ? (
            <div className="relative mt-[14px] flex flex-col gap-[20px]">
              <p className="text-[14px] leading-[20px] text-[#52525B]">
                We’ve got your request and someone from our team will be in touch shortly.
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="h-[50px] rounded-full bg-[#F99621] text-[15px] font-semibold leading-[19.5px] text-[#09090B] transition-colors duration-200 hover:bg-[#E07E0B]"
              >
                Back to the site
              </button>
            </div>
          ) : (
            <>
              <ul className="relative mt-[14px] flex flex-col gap-[8px]">
                {BENEFITS.map((b) => (
                  <li key={b} className="flex items-center gap-[10px] text-[13px] leading-[16.9px] text-[#52525B]">
                    <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#FFF6EB]">
                      <img src="/redesign/lead/check.svg" alt="" width={18} height={18} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>

              <form onSubmit={submit} noValidate className="relative mt-[22px] flex flex-col">
                <div className="flex flex-col gap-[10px]">
                  <input aria-label="Name" placeholder="Name" autoComplete="name" value={form.name} onChange={set("name")} aria-invalid={!!invalid.name} className={`h-[46px] ${field}`} />
                  <input aria-label="Email" placeholder="Email" type="email" autoComplete="email" value={form.email} onChange={set("email")} aria-invalid={!!invalid.email} className={`h-[46px] ${field}`} />
                  <input aria-label="Phone number" placeholder="Phone number" type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} className={`h-[46px] ${field}`} />
                  <textarea
                    aria-label="Let us know the roles you need"
                    placeholder="Let us know the roles you need"
                    value={form.talentNeeded}
                    onChange={set("talentNeeded")}
                    aria-invalid={!!invalid.talentNeeded}
                    className={`h-[84px] resize-none pt-[14px] ${field}`}
                  />
                </div>
                {(invalid.name || invalid.email || invalid.talentNeeded || status === "error") && (
                  <p role="alert" className="mt-[8px] text-[12px] leading-[16px] text-[#DC2626]">
                    {status === "error"
                      ? "Something went wrong sending that. Please try again, or call +1 (614) 502-1440."
                      : "Please add your name, a valid email and the roles you need."}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-[16px] flex h-[50px] items-center justify-center gap-[8px] rounded-full bg-[#F99621] text-[15px] font-semibold leading-[19.5px] text-[#09090B] transition-colors duration-200 hover:bg-[#E07E0B] disabled:opacity-70"
                >
                  {status === "sending" ? "Sending…" : "Submit"}
                  <img src="/redesign/lead/arrow.svg" alt="" width={18} height={18} />
                </button>
              </form>

              <div className="relative mt-[18px] flex items-center gap-[12px] text-[12px] leading-[15.6px] text-[#71717A]">
                <span className="h-px flex-1 bg-[#E4E4E7]" />
                Not sure yet?
                <span className="h-px flex-1 bg-[#E4E4E7]" />
              </div>

              <div className="relative mt-[14px] grid grid-cols-2 gap-[10px]">
                {[
                  { href: ROUTES.contact, icon: "calendar", title: "Book a meeting", sub: "Pick a time that suits" },
                  { href: "tel:+16145021440", icon: "phone", title: "Talk to our team", sub: "+1 (614) 502-1440" },
                ].map((o) => (
                  <Link
                    key={o.title}
                    href={o.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-[59px] items-center gap-[10px] rounded-[14px] bg-white p-[12px] shadow-[inset_0_0_0_1px_#E4E4E7] transition-colors duration-200 hover:bg-[#FAFAFA]"
                  >
                    <span className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full bg-[#FAFAFA]">
                      <img src={`/redesign/lead/${o.icon}.svg`} alt="" width={16} height={16} />
                    </span>
                    <span className="flex flex-col gap-[2px]">
                      <span className="text-[13px] font-semibold leading-[16.9px] text-[#18181B]">{o.title}</span>
                      <span className="text-[11px] leading-[14.3px] text-[#71717A]">{o.sub}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
