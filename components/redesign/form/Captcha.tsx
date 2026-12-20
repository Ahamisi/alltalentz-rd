"use client";

import Script from "next/script";
import { useCallback, useRef, useState } from "react";

// reCAPTCHA, needed by /api/enquiry and /api/contact in production. Not in Figma, so it sits above the
// submit button. Skipped locally: the site key is public but tied to the live domain.
export const CAPTCHA = process.env.NODE_ENV === "production";
const SITE_KEY = "6LcsqxIsAAAAAJqcWPOgXKPKDjB1hNVpb_sNEacQ";

type Api = {
  ready: (cb: () => void) => void;
  render: (el: HTMLElement, o: Record<string, unknown>) => number;
  reset: (id: number) => void;
};
const api = () => (window as unknown as { grecaptcha?: Api }).grecaptcha;

export function useCaptcha(onSolved: () => void) {
  const [token, setToken] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const id = useRef<number | null>(null);
  const solved = useRef(onSolved);

  // Rendered by hand: the script's own scan only runs once, so it misses client-side navigations.
  const mount = useCallback(() => {
    api()?.ready(() => {
      if (!box.current || id.current !== null) return;
      id.current = api()!.render(box.current, {
        sitekey: SITE_KEY,
        callback: (t: string) => {
          setToken(t);
          solved.current();
        },
        "expired-callback": () => setToken(null),
      });
    });
  }, []);

  // A token only works once, so a failed send needs a new one.
  const reset = () => {
    if (id.current !== null) api()?.reset(id.current);
    setToken(null);
  };

  return { token, box, mount, reset };
}

export default function Captcha({
  id,
  captcha,
  error,
}: {
  id: string;
  captcha: ReturnType<typeof useCaptcha>;
  error?: string;
}) {
  if (!CAPTCHA) return null;
  return (
    <div id={id} tabIndex={-1} className="outline-none">
      <Script
        src="https://www.google.com/recaptcha/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={captcha.mount}
      />
      {/* 304px wide; scaled to fit the narrowest phones. */}
      <div ref={captcha.box} className="h-[78px] max-[389px]:[zoom:0.8]" />
      {error && <p className="mt-[6px] text-[12px] leading-[16px] text-[#DC2626]">{error}</p>}
    </div>
  );
}
