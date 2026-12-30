"use client";

import { useEffect, useState } from "react";

// Figma: Theme switch (720:22534). Fixed 94×50 pill at right 28, under the Ask AI launcher.
// The prototype wires neither option to anything and no dark page designs exist yet, so the
// choice is remembered but pages stay light until dark designs land (see docs/redesign-2026.md).

type Theme = "light" | "dark";
const KEY = "at-theme";

function Sun() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <circle cx="10" cy="10" r="3.1" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <path key={a} d="M17 10H20" transform={`rotate(${a} 10 10)`} />
      ))}
    </svg>
  );
}

function Moon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
      <path d="M16.6 12.4A7 7 0 0 1 7.6 3.4 7 7 0 1 0 16.6 12.4Z" />
    </svg>
  );
}

export default function ThemeSwitch() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved === "dark" || saved === "light") setTheme(saved);
  }, []);

  const choose = (t: Theme) => {
    setTheme(t);
    localStorage.setItem(KEY, t);
  };

  const option = (t: Theme, label: string, icon: React.ReactNode) => (
    <button
      type="button"
      role="radio"
      aria-checked={theme === t}
      aria-label={label}
      onClick={() => choose(t)}
      className={`flex h-[40px] w-[40px] items-center justify-center rounded-full transition-colors duration-200 ${
        theme === t ? "bg-[#F99621] text-[#09090B]" : "text-[#52525B] hover:text-[#18181B]"
      }`}
    >
      {icon}
    </button>
  );

  return (
    <div
      role="radiogroup"
      aria-label="Colour theme"
      className="fixed bottom-[190px] right-[28px] z-[60] flex gap-[4px] rounded-full bg-white/[0.56] p-[5px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.72),0_8px_24px_rgba(0,0,0,0.16)] backdrop-blur-[8px]"
    >
      {option("light", "Light theme", <Sun />)}
      {option("dark", "Dark theme", <Moon />)}
    </div>
  );
}
