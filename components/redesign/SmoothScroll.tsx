"use client";

import Lenis from "lenis";
import { useEffect } from "react";

// Lenis smooth scrolling for mouse wheels and trackpads on the redesigned pages. Scroll-linked
// effects (the pinned card stack, the Custom request ribbons) then move in one continuous glide
// instead of in wheel steps. Lenis still drives the browser's own scroll, so position: sticky and
// scroll listeners keep working.
// - Touch devices keep native scrolling (Lenis leaves touch alone unless syncTouch is set).
// - prefers-reduced-motion turns smoothing off (respectReducedMotion, on by default).
// - autoToggle pauses Lenis while <html> is overflow: hidden, which is how the mobile menu and
//   the lead popup lock scrolling.
// - allowNestedScroll lets inner scrollers (Ask AI chat, popup, menu) scroll natively.
export default function SmoothScroll() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      anchors: true,
      autoToggle: true,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
    });
    return () => lenis.destroy();
  }, []);
  return null;
}
