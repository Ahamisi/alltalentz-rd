"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { VIDEOS } from "./data";

// "Apply" and the play buttons open these. In Figma "Apply to the PDP" goes to Contact, but the current page
// says applications are closed, so that message stays until the next cycle. The play buttons have no target in
// Figma; they show the participant interviews from the previous page.

type Which = "apply" | "videos";
const Ctx = createContext<(w: Which) => void>(() => {});

export function Open({ which, ...p }: { which: Which } & React.ComponentProps<"button">) {
  const open = useContext(Ctx);
  return <button type="button" aria-haspopup="dialog" onClick={() => open(which)} {...p} />;
}

const CLOSE =
  "flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#F4F4F5] text-[#18181B] transition-colors duration-200 hover:bg-[#E4E4E7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A65A08]";

export default function Dialogs({ children }: { children: React.ReactNode }) {
  const [which, setWhich] = useState<Which | null>(null);
  const [video, setVideo] = useState(0);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!which) return;
    ref.current?.showModal();
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = before;
    };
  }, [which]);

  const close = () => ref.current?.close();

  return (
    <Ctx.Provider value={setWhich}>
      {children}
      {which && (
        <dialog
          ref={ref}
          data-lenis-prevent
          aria-labelledby="pdp-dialog"
          onClose={() => setWhich(null)}
          // A click on the dialog itself is a click on the backdrop: the content fills the box.
          onClick={(e) => e.target === e.currentTarget && close()}
          className={`m-auto w-[calc(100%-32px)] rounded-[24px] bg-white p-0 font-geist text-[#18181B] shadow-[0_24px_60px_rgba(0,0,0,0.35)] backdrop:bg-black/60 backdrop:backdrop-blur-[6px] motion-safe:animate-[ai-fade_0.25s_ease-out] ${which === "apply" ? "max-w-[440px]" : "max-w-[880px]"}`}
        >
          {which === "apply" ? (
            <div className="flex flex-col items-center px-[28px] py-[36px] text-center">
              <h2
                id="pdp-dialog"
                className="text-[28px] font-semibold leading-[36px] tracking-[-0.28px]"
              >
                Applications are closed
              </h2>
              <p className="mt-[8px] max-w-[320px] [text-wrap:balance] text-[16px] leading-[24px] text-[#52525B]">
                The application period for this programme has ended. Please look out for the next
                cycle.
              </p>
              <button
                type="button"
                onClick={close}
                className="mt-[24px] h-[46px] rounded-full bg-[#17110C] px-[24px] text-[14px] font-medium leading-[20px] text-white transition-colors duration-200 hover:bg-[#3A2A1E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A65A08]"
              >
                Got it
              </button>
            </div>
          ) : (
            <div className="p-[16px] lg:p-[24px]">
              <div className="flex items-center justify-between gap-[16px]">
                <h2
                  id="pdp-dialog"
                  className="text-[20px] font-semibold leading-[28px] lg:text-[24px] lg:leading-[32px]"
                >
                  Hear from past participants
                </h2>
                <button type="button" onClick={close} aria-label="Close" className={CLOSE}>
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                    <path
                      d="M1 1L13 13M13 1L1 13"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
              <div className="mt-[16px] aspect-video overflow-hidden rounded-[16px] bg-black">
                <iframe
                  key={video}
                  src={`https://www.youtube-nocookie.com/embed/${VIDEOS[video].id}?autoplay=1&rel=0&playsinline=1`}
                  title={`${VIDEOS[video].name}’s interview`}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
              <div className="mt-[16px] flex flex-wrap gap-[8px]">
                {VIDEOS.map((v, i) => (
                  <button
                    key={v.id}
                    type="button"
                    aria-pressed={i === video}
                    onClick={() => setVideo(i)}
                    className={`h-[44px] rounded-full px-[18px] text-[14px] font-medium leading-[20px] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A65A08] ${i === video ? "bg-[#F99621] text-[#09090B]" : "bg-[#F4F4F5] hover:bg-[#E4E4E7]"}`}
                  >
                    {v.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </dialog>
      )}
    </Ctx.Provider>
  );
}
