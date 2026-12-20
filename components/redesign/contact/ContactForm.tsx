"use client";

import { useEffect, useRef, useState } from "react";
import { useFormPersist } from "@/hooks/useFormPersist";
import {
  trackFormStart,
  trackFormSubmitError,
  trackFormValidationError,
  trackLeadSubmitted,
} from "@/utils/analytics";
import Captcha, { CAPTCHA, useCaptcha } from "../form/Captcha";
import { BOX, Field } from "../form/Field";
import Select, { INDUSTRIES } from "../form/Select";

// Figma: Contact › "Form" (440:6983, 520×642; Mobile 1035:25037, 342×669). Posts to /api/enquiry, which
// needs a reCAPTCHA token in production, so the widget (not in Figma) sits above the button there.

const FORM = "contact_us_enquiry";

// `name`, `email`, `phone`, `industry` and `message` are also the keys /api/capture-partial reads.
const EMPTY = { name: "", email: "", phone: "", industry: "", message: "" };
type Key = keyof typeof EMPTY;
type Errors = Partial<Record<Key | "captcha", string>>;
const ORDER: (Key | "captcha")[] = ["name", "email", "phone", "industry", "captcha"];

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const captcha = useCaptcha(() => setErrors((e) => ({ ...e, captcha: undefined })));
  const started = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);
  const { clearPersisted, onEmailBlur } = useFormPersist("contact-us", form);

  useEffect(() => {
    if (status === "sent") thanks.current?.focus();
  }, [status]);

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
    if (!form.name.trim()) bad.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      bad.email = "Please add a valid email address.";
    if (!form.phone.trim()) bad.phone = "Please add a phone number.";
    if (!form.industry) bad.industry = "Please choose your industry.";
    if (CAPTCHA && !captcha.token) bad.captcha = "Please tick the box to show you’re not a robot.";
    setErrors(bad);
    const first = ORDER.find((k) => bad[k]);
    if (first) {
      trackFormValidationError(FORM, Object.keys(bad));
      formRef.current?.querySelector<HTMLElement>(`#contact-${first}`)?.focus();
      return;
    }

    setStatus("sending");
    const failed = (reason: string) => {
      trackFormSubmitError(FORM, reason);
      setStatus("error");
      captcha.reset();
    };
    try {
      const { name, ...rest } = form;
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...rest, fullName: name, recaptchaToken: captcha.token }),
      });
      if (!res.ok) return failed(`http_${res.status}`);
      trackLeadSubmitted(FORM);
      clearPersisted();
      setStatus("sent");
    } catch {
      failed("network_error");
    }
  };

  const input = (k: Key) => ({
    id: `contact-${k}`,
    name: k,
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      set(k, e.target.value),
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `contact-${k}-error` : undefined,
  });

  const shell =
    "rounded-[20px] border border-[#F4F4F5] bg-white px-[20px] py-[24px] lg:min-h-[642px] lg:p-[28px]";

  if (status === "sent")
    return (
      <div
        className={`${shell} flex min-h-[420px] flex-col items-center justify-center text-center`}
      >
        <span className="flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#EDFDF4]">
          <svg
            width="28"
            height="22"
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
        </span>
        <h3
          ref={thanks}
          tabIndex={-1}
          className="mt-[20px] text-[28px] font-semibold leading-[36px] tracking-[-0.28px] text-[#18181B] outline-none"
        >
          Thanks for reaching out
        </h3>
        <p className="mt-[8px] max-w-[320px] [text-wrap:balance] text-[16px] leading-[24px] text-[#52525B]">
          Our team will respond within 24 business hours.
        </p>
      </div>
    );

  return (
    <form
      ref={formRef}
      onSubmit={submit}
      noValidate
      aria-label="Contact us"
      className={`flex flex-col gap-[12px] lg:gap-[18px] ${shell}`}
    >
      <Field id="contact-name" label="Name" error={errors.name}>
        <input
          {...input("name")}
          autoComplete="name"
          required
          placeholder="Your full name"
          className={`${BOX} h-[68px] lg:h-[48px]`}
        />
      </Field>
      <Field id="contact-email" label="Email Address" error={errors.email}>
        <input
          {...input("email")}
          type="email"
          autoComplete="email"
          required
          onBlur={onEmailBlur}
          placeholder="name@company.com"
          className={`${BOX} h-[68px] lg:h-[48px]`}
        />
      </Field>
      <Field id="contact-phone" label="Phone" error={errors.phone}>
        <input
          {...input("phone")}
          type="tel"
          autoComplete="tel"
          required
          placeholder="+1 (000) 000-0000"
          className={`${BOX} h-[68px] lg:h-[48px]`}
        />
      </Field>
      <Field id="contact-industry" label="Industry" error={errors.industry}>
        <Select
          id="contact-industry"
          options={INDUSTRIES}
          placeholder="Select your industry"
          value={form.industry}
          onChange={(v) => set("industry", v)}
          invalid={!!errors.industry}
          describedBy={errors.industry ? "contact-industry-error" : undefined}
          className={`${BOX} h-[68px] lg:h-[48px]`}
        />
      </Field>
      <Field id="contact-message" label="Message (Optional)">
        <textarea
          {...input("message")}
          placeholder="Tell us about the role you need to fill"
          className={`${BOX} block min-h-[68px] resize-none py-[24px] [field-sizing:content] lg:h-[110px] lg:resize-y lg:py-[15px] lg:[field-sizing:fixed]`}
        />
      </Field>
      <Captcha id="contact-captcha" captcha={captcha} error={errors.captcha} />
      <button
        type="submit"
        disabled={status === "sending"}
        className="h-[68px] shrink-0 rounded-[28px] bg-[#F99621] text-[16px] font-medium leading-[24px] text-[#09090B] transition-colors duration-200 hover:bg-[#E07E0B] disabled:opacity-70 lg:h-[52px] lg:rounded-full"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "error" && (
        <p role="alert" className="text-[14px] leading-[20px] text-[#DC2626]">
          Something went wrong and your message wasn’t sent. Please try again, or call{" "}
          <a href="tel:+16145021440" className="underline">
            +1 (614) 502-1440
          </a>
          .
        </p>
      )}
    </form>
  );
}
