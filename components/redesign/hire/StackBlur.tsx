"use client";

import { useEffect } from "react";

// The frosted glass (backdrop-filter) on the pinned industry cards is the costliest thing on the
// page: the page glows scroll behind the cards, so any blurred card is re-rendered every frame.
// The blur only matters while a card slides in over the previous card's content, so each card
// gets a state (read by the .stack-glass rules in globals.css):
//   sliding: moving up over the previous card. Blurred.
//   pinned:  in front and still. Not blurred; only plain glass edges and the soft glows are behind it.
//   covered: the next card is pinned over it (or Custom request has covered it). Its content is
//            hidden, since only its plain 22px top edge shows, and it is not blurred.
// The first card has no card behind it, so it never needs the blur.
export default function StackBlur() {
  useEffect(() => {
    const cards = [...document.querySelectorAll<HTMLElement>("[data-stack-card]")];
    const cover = document.querySelector<HTMLElement>('section[aria-label="Custom requests"]');
    if (!cards.length) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const coverTop = cover ? cover.getBoundingClientRect().top : Infinity;
      cards.forEach((card, i) => {
        const top = card.getBoundingClientRect().top;
        const next = cards[i + 1];
        let state: string;
        if (next ? next.getBoundingClientRect().top <= 1 : coverTop <= 1) state = "covered";
        else if (top <= 1) state = "pinned";
        else if (i > 0 && top < vh) state = "sliding";
        else state = "idle";
        if (card.dataset.stack !== state) card.dataset.stack = state;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
