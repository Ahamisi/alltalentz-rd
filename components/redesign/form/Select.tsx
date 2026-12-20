"use client";

import { useEffect, useId, useRef, useState } from "react";

// Figma: "Industry select" (442:2…57): placeholder, open and chosen states, 200ms.
// A select-only combobox: focus stays on the trigger, arrows move, typing jumps, Enter picks.

export const INDUSTRIES = [
  "Healthcare",
  "Technology",
  "Finance",
  "Construction & Restoration",
  "Legal",
  "Pest Control",
  "Other",
];

export default function Select({
  id,
  options,
  placeholder,
  value,
  onChange,
  className,
  invalid,
  describedBy,
}: {
  id: string;
  options: string[];
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  className: string;
  invalid: boolean;
  describedBy?: string;
}) {
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const typed = useRef({ text: "", time: 0 });
  const list = useId();

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const show = () => {
    setAt(Math.max(0, options.indexOf(value)));
    setOpen(true);
  };
  const pick = (i: number) => {
    onChange(options[i]);
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = options.length - 1;
    if (e.key === "Tab") {
      if (open) pick(at);
      return;
    }
    if (e.key === "Escape") {
      if (open) e.preventDefault();
      setOpen(false);
      return;
    }
    if (["ArrowDown", "ArrowUp", "Home", "End", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      if (!open) return show();
      if (e.key === "ArrowDown") setAt(Math.min(last, at + 1));
      if (e.key === "ArrowUp") setAt(Math.max(0, at - 1));
      if (e.key === "Home") setAt(0);
      if (e.key === "End") setAt(last);
      if (e.key === "Enter" || e.key === " ") pick(at);
      return;
    }
    if (e.key.length === 1 && !e.metaKey && !e.ctrlKey) {
      const t = typed.current;
      t.text = Date.now() - t.time > 600 ? e.key : t.text + e.key;
      t.time = Date.now();
      const i = options.findIndex((o) => o.toLowerCase().startsWith(t.text.toLowerCase()));
      if (i < 0) return;
      setOpen(true);
      setAt(i);
    }
  };

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        id={id}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={list}
        aria-labelledby={`${id}-label ${id}`}
        aria-activedescendant={open ? `${list}-${at}` : undefined}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        onBlur={() => setOpen(false)}
        className={`flex items-center justify-between text-left ${open ? "shadow-[inset_0_0_0_1.5px_#A65A08]" : ""} ${className}`}
      >
        <span className={value ? "" : "text-[14px] text-[#71717A]"}>{value || placeholder}</span>
        <svg
          width="14"
          height="8"
          viewBox="-1 -1 14 8"
          fill="none"
          stroke="#71717A"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          className={`mr-[-1px] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="M0 0L6 6L12 0" />
        </svg>
      </button>
      <ul
        id={list}
        role="listbox"
        aria-labelledby={`${id}-label`}
        className={`absolute inset-x-0 top-full z-20 mt-[8px] flex origin-top flex-col gap-[2px] rounded-[12px] border border-[#F4F4F5] bg-white p-[6px] shadow-[0_12px_28px_rgba(77,38,0,0.12)] transition-[opacity,transform,visibility] duration-200 ease-figma-in-out motion-reduce:transition-none ${open ? "" : "invisible -translate-y-[6px] opacity-0"}`}
      >
        {options.map((o, i) => (
          <li
            key={o}
            id={`${list}-${i}`}
            role="option"
            aria-selected={o === value}
            // Keep focus on the trigger so its blur doesn't close the list before the click.
            onPointerDown={(e) => e.preventDefault()}
            onMouseDown={(e) => e.preventDefault()}
            onPointerMove={() => setAt(i)}
            onClick={() => pick(i)}
            className={`flex h-[40px] shrink-0 cursor-pointer items-center rounded-[8px] px-[12px] text-[14px] leading-[20px] text-[#18181B] ${i === at ? "bg-[#FFF6EB]" : ""} ${o === value ? "font-medium" : ""}`}
          >
            {o}
          </li>
        ))}
      </ul>
    </div>
  );
}
