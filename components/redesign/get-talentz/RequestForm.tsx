"use client";

import { useEffect, useRef, useState } from "react";
import { useFormPersist } from "@/hooks/useFormPersist";
import { takeHiringBrief } from "@/lib/redesign/hiringBrief";
import {
  trackFormStart,
  trackFormSubmitError,
  trackFormValidationError,
  trackLeadSubmitted,
} from "@/utils/analytics";
import Captcha, { CAPTCHA, useCaptcha } from "../form/Captcha";
import { BOX, Field } from "../form/Field";
import Select, { INDUSTRIES } from "../form/Select";

// Figma: "Request form" (456:5, 960×650; Mobile 1036:25733, 342×1250). Posts to /api/contact (email,
// HubSpot and the leads sheet). Figma shows three selects filled in; here they start empty so nobody
// sends an answer they didn't pick.

const FORM = "request_talent";
const SIZES = ["1", "2–5", "6–10", "10+"];
const TIMELINES = ["ASAP", "Within 30 days", "Within 90 days", "Planning ahead"];
// The label in the list → the value the team's leads have always used.
const CONSTRUCTION = "Construction & Restoration";
const toLead = (i: string) => (i === CONSTRUCTION ? "Construction" : i);

// Some of these names are the keys /api/capture-partial reads.
const EMPTY = {
  firstName: "",
  lastName: "",
  company: "",
  email: "",
  phone: "",
  industry: "",
  otherIndustry: "",
  roles: "",
  size: "",
  timeline: "",
  notes: "",
};
type Key = keyof typeof EMPTY;
type Errors = Partial<Record<Key | "captcha", string>>;
const ORDER: (Key | "captcha")[] = [
  "firstName",
  "lastName",
  "email",
  "phone",
  "industry",
  "otherIndustry",
  "roles",
  "timeline",
  "captcha",
];

const INPUT = `${BOX} h-[68px] lg:h-[48px]`;
const CARD =
  "rounded-[28px] border border-[#F4F4F5] bg-[linear-gradient(#FFF8EF,#FFFFFF)] px-[20px] py-[24px] shadow-[0_24px_60px_rgba(102,51,0,0.08)] lg:p-[48px]";

export default function RequestForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const captcha = useCaptcha(() => setErrors((e) => ({ ...e, captcha: undefined })));
  const started = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);
  const { clearPersisted, onEmailBlur } = useFormPersist("request-talent", form);

  useEffect(() => {
    if (status === "sent") thanks.current?.focus();
  }, [status]);

  // Answers from the home page's short form, or the role picked on the Pricing page.
  useEffect(() => {
    const b = takeHiringBrief();
    if (!b) return;
    const industry = b.industry === "Construction" ? CONSTRUCTION : b.industry;
    setForm((f) => ({
      ...f,
      industry: industry && INDUSTRIES.includes(industry) ? industry : f.industry,
      timeline: b.timeline && TIMELINES.includes(b.timeline) ? b.timeline : f.timeline,
      size: b.size && SIZES.includes(b.size) ? b.size : f.size,
      email: b.email ?? f.email,
      roles: b.roles ?? f.roles,
    }));
  }, []);

  const set = (k: Key, v: string) => {
    if (!started.current) {
      started.current = true;
      trackFormStart(FORM);
    }
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const bad: Errors = {};
    if (!form.firstName.trim()) bad.firstName = "Please add your first name.";
    if (!form.lastName.trim()) bad.lastName = "Please add your last name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      bad.email = "Please add a valid email address.";
    if (!form.phone.trim()) bad.phone = "Please add a phone number.";
    if (!form.industry) bad.industry = "Please choose your industry.";
    if (form.industry === "Other" && !form.otherIndustry.trim())
      bad.otherIndustry = "Please tell us your industry.";
    if (!form.roles.trim()) bad.roles = "Please tell us which roles you need.";
    if (!form.timeline) bad.timeline = "Please choose a timeline.";
    if (CAPTCHA && !captcha.token) bad.captcha = "Please tick the box to show you’re not a robot.";
    setErrors(bad);
    const first = ORDER.find((k) => bad[k]);
    if (first) {
      trackFormValidationError(FORM, Object.keys(bad));
      formRef.current?.querySelector<HTMLElement>(`#request-${first}`)?.focus();
      return;
    }

    setStatus("sending");
    const failed = (reason: string) => {
      trackFormSubmitError(FORM, reason);
      setStatus("error");
      captcha.reset();
    };
    const industry = form.industry === "Other" ? form.otherIndustry.trim() : toLead(form.industry);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: `${form.firstName.trim()} ${form.lastName.trim()}`,
          email: form.email.trim(),
          company: form.company.trim(),
          phone: form.phone.trim(),
          industry,
          roles: [form.roles.trim()],
          numberOfProfessionals: form.size,
          timeline: form.timeline,
          additionalRequirements: form.notes.trim(),
          recaptchaToken: captcha.token,
        }),
      });
      if (!res.ok) return failed(`http_${res.status}`);
      trackLeadSubmitted(FORM, { industry, timeline: form.timeline });
      clearPersisted();
      setStatus("sent");
    } catch {
      failed("network_error");
    }
  };

  if (status === "sent")
    return (
      <div
        className={`${CARD} flex min-h-[420px] flex-col items-center justify-center text-center lg:min-h-[650px]`}
      >
        <span className="flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#EDFDF4]">
          <Tick size={28} />
        </span>
        <h3
          ref={thanks}
          tabIndex={-1}
          className="mt-[20px] text-[28px] font-semibold leading-[36px] tracking-[-0.28px] text-[#18181B] outline-none"
        >
          Thanks, we&apos;ve got your request
        </h3>
        <p className="mt-[8px] max-w-[340px] [text-wrap:balance] text-[16px] leading-[24px] text-[#52525B]">
          Our team will be in touch within 24 business hours.
        </p>
      </div>
    );

  const input = (k: Key) => ({
    id: `request-${k}`,
    name: k,
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => set(k, e.target.value),
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `request-${k}-error` : undefined,
    className: INPUT,
  });
  const select = (k: Key, options: string[], placeholder: string) => (
    <Select
      id={`request-${k}`}
      options={options}
      placeholder={placeholder}
      value={form[k]}
      onChange={(v) => set(k, v)}
      invalid={!!errors[k]}
      describedBy={errors[k] ? `request-${k}-error` : undefined}
      className={INPUT}
    />
  );

  return (
    <form
      ref={formRef}
      onSubmit={submit}
      noValidate
      aria-label="Request talent"
      className={`flex flex-col gap-[12px] lg:gap-[22px] ${CARD}`}
    >
      <div className="grid items-start gap-[12px] lg:grid-cols-2 lg:gap-x-[20px] lg:gap-y-[22px]">
        <Field id="request-firstName" label="First Name" error={errors.firstName}>
          <input
            {...input("firstName")}
            autoComplete="given-name"
            required
            placeholder="Your first name"
          />
        </Field>
        <Field id="request-lastName" label="Last Name" error={errors.lastName}>
          <input
            {...input("lastName")}
            autoComplete="family-name"
            required
            placeholder="Your last name"
          />
        </Field>
        <Field id="request-company" label="Company Name (Optional)">
          <input {...input("company")} autoComplete="organization" placeholder="Your company" />
        </Field>
        <Field id="request-email" label="Business Email" error={errors.email}>
          <input
            {...input("email")}
            type="email"
            autoComplete="email"
            required
            onBlur={onEmailBlur}
            placeholder="name@company.com"
          />
        </Field>
        <Field id="request-phone" label="Phone Number" error={errors.phone}>
          <input
            {...input("phone")}
            type="tel"
            autoComplete="tel"
            required
            placeholder="+1 (000) 000-0000"
          />
        </Field>
        <div className="flex flex-col gap-[12px]">
          <Field id="request-industry" label="Industry / Vertical" error={errors.industry}>
            {select("industry", INDUSTRIES, "Select your industry")}
          </Field>
          {form.industry === "Other" && (
            <Field id="request-otherIndustry" label="Your industry" error={errors.otherIndustry}>
              <input {...input("otherIndustry")} required placeholder="e.g. Real estate" />
            </Field>
          )}
        </div>
        <Field id="request-roles" label="Roles you need" error={errors.roles}>
          <input {...input("roles")} required placeholder="e.g. Estimator, AR specialist" />
        </Field>
        <Field id="request-size" label="How many professionals (Optional)">
          {select("size", SIZES, "Select a number")}
        </Field>
        <Field id="request-timeline" label="Timeline" error={errors.timeline}>
          {select("timeline", TIMELINES, "Select a timeline")}
        </Field>
        <Field id="request-notes" label="Additional notes (Optional)">
          <input {...input("notes")} placeholder="Anything we should know?" />
        </Field>
      </div>
      <Captcha id="request-captcha" captcha={captcha} error={errors.captcha} />
      <div className="flex flex-col gap-[12px] lg:h-[62px] lg:flex-row lg:items-center lg:justify-between lg:pt-[10px]">
        <p className="flex items-center gap-[10px] text-[14px] leading-[18px] text-[#52525B] lg:leading-[20px]">
          <span className="hidden h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full bg-[#EDFDF4] lg:flex">
            <Tick size={14} />
          </span>
          No commitment required. We&apos;ll be in touch within 24 business hours.
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="group flex h-[52px] shrink-0 items-center gap-[10px] self-start rounded-full bg-[#F99621] pl-[26px] pr-[8px] text-[16px] font-medium leading-[24px] text-[#09090B] transition-colors duration-200 hover:bg-[#E07E0B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A65A08] disabled:opacity-70"
        >
          {status === "sending" ? "Sending…" : "Find my Talentz"}
          <span className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-[#18181B]">
            <svg
              width="15"
              height="12"
              viewBox="-1 -1 15 12"
              fill="none"
              stroke="#fff"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
              className="transition-transform duration-200 group-hover:translate-x-[2px]"
            >
              <path d="M0 5H13M8 0L13 5L8 10" />
            </svg>
          </span>
        </button>
      </div>
      {status === "error" && (
        <p role="alert" className="text-[14px] leading-[20px] text-[#DC2626]">
          Something went wrong and your request wasn’t sent. Please try again, or call{" "}
          <a href="tel:+16145021440" className="underline">
            +1 (614) 502-1440
          </a>
          .
        </p>
      )}
    </form>
  );
}

function Tick({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={(size * 14) / 18}
      viewBox="-2 -2 18 14"
      fill="none"
      stroke="#0B7F48"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M0 5L5 10L14 0" />
    </svg>
  );
}
