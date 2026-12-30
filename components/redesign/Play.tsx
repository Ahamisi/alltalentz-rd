"use client";

import { useInView } from "framer-motion";
import { useRef, type ComponentProps } from "react";

// Starts the CSS animations inside it in view and pauses them off screen (see [data-play] in globals.css).
export default function Play({
  amount,
  children,
  ...p
}: { amount: number } & ComponentProps<"div">) {
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { amount });
  return (
    <div ref={ref} data-play={on} {...p}>
      {children}
    </div>
  );
}
