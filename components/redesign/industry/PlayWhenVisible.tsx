"use client";

import { useEffect, useRef } from "react";

// Marks its parent with data-inview so the looping CSS animations inside it (`.ind-anim`) only run
// while the section is on screen (see globals.css). Without JS everything simply plays.
export default function PlayWhenVisible() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host) return;
    const io = new IntersectionObserver(([e]) => {
      host.dataset.inview = String(e.isIntersecting);
    });
    io.observe(host);
    return () => io.disconnect();
  }, []);
  return <span ref={ref} hidden />;
}
