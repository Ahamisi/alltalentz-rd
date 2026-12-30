import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

// Small shared pieces of the 2026 industry pages (Figma: Healthcare · Desktop 255:2420 and siblings).

// Figma STAR (5 points, default ratio) filling its box.
const STAR = "M12 0L14.83 9.17L24 9.17L16.58 14.83L19.42 24L12 18.33L4.58 24L7.42 14.83L0 9.17L9.17 9.17Z";
export function Star({ size, color = "#F99621", style }: { size: number; color?: string; style?: CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden style={style}>
      <path d={STAR} fill={color} />
    </svg>
  );
}

export function Stars({ size, gap }: { size: number; gap: number }) {
  return (
    <span className="flex" style={{ gap }} aria-label="5 out of 5 stars" role="img">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={size} />
      ))}
    </span>
  );
}

// Tick drawn as in Figma (stroke, round caps). `w`×`h` is the vector box.
export function Tick({ w, h, color, stroke, className = "" }: { w: number; h: number; color: string; stroke: number; className?: string }) {
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none" aria-hidden className={`overflow-visible ${className}`}>
      <path d={`M0 ${h * 0.5556}L${w / 3} ${h}L${w} 0`} stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRight({ color = "#18181B", stroke = 1.6 }: { color?: string; stroke?: number }) {
  return (
    <svg width="9" height="9" viewBox="0 0 9 9" fill="none" aria-hidden className="overflow-visible">
      <path d="M0 9L9 0M3 0L9 0L9 6" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Cursor({ w = 16, h = 23, className = "", style }: { w?: number; h?: number; className?: string; style?: CSSProperties }) {
  return (
    <svg width={w} height={h} viewBox="0 0 16 23" fill="none" aria-hidden className={`overflow-visible ${className}`} style={style}>
      <path d="M0 0L0 20L5.5 15L9 23L12 22L8.5 14L16 14L0 0Z" fill="#18181B" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

// White pill with the brand gradient border (Figma: stroke LINEAR #F7D90F → #F99621, inside).
export function GradientPill({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full border-[1.2px] border-transparent shadow-[0_6px_14px_rgba(102,51,0,0.12)] [background:linear-gradient(#fff,#fff)_padding-box,linear-gradient(90deg,#F7D90F,#F99621)_border-box] ${className}`}
      style={style}
    >
      {children}
    </span>
  );
}

// Wax seal component (183:13590 ISO, 183:13622 SOC) at `size`, using the Home seal renders.
const SEAL_IMG = { iso: [-7.9, 0, 237, 241.7], soc: [-3.9, 0, 238.2, 239.4] } as const;
export function WaxSeal({ k, size, rot, alt }: { k: keyof typeof SEAL_IMG; size: number; rot: number; alt: string }) {
  const [dx, dy, w, h] = SEAL_IMG[k].map((n) => (n * size) / 220);
  return (
    <div className="absolute" style={{ width: size, height: size, transform: `rotate(${rot}deg)`, transformOrigin: "0 0" }}>
      <Image
        src={`/redesign/seals/${k}.webp`}
        alt={alt}
        width={Math.round(w * 2)}
        height={Math.round(h * 2)}
        className="absolute max-w-none"
        style={{ left: dx, top: dy, width: w, height: h }}
      />
    </div>
  );
}

// Round photo from the shared people pool (public/redesign/people, 320px squares).
export function Person({
  hash,
  size,
  ring = 0,
  shadow,
  className = "",
  style,
}: {
  hash: string;
  size: number;
  ring?: number;
  shadow?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      className={`block shrink-0 overflow-hidden rounded-full bg-[#F4F4F5] ${className}`}
      style={{ width: size, height: size, boxShadow: shadow, ...style }}
    >
      <Image src={`/redesign/people/${hash}.webp`} alt="" width={size} height={size} sizes={`${Math.ceil(size * 2)}px`} className="h-full w-full object-cover" />
      {ring > 0 && (
        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-full" style={{ boxShadow: `inset 0 0 0 ${ring}px #fff` }} />
      )}
    </span>
  );
}

// Avatar with an inside white ring (Figma stroke INSIDE), overlapped in a row.
export function AvatarStack({ hashes, size, ring, overlap }: { hashes: readonly string[]; size: number; ring: number; overlap: number }) {
  return (
    <span className="flex">
      {hashes.map((h, i) => (
        <span
          key={h + i}
          className="relative block shrink-0 overflow-hidden rounded-full bg-[#F4F4F5]"
          style={{ width: size, height: size, marginLeft: i ? -overlap : 0 }}
        >
          <Image src={`/redesign/people/${h}.webp`} alt="" width={size} height={size} sizes={`${Math.ceil(size * 2)}px`} className="h-full w-full object-cover" />
          <span aria-hidden className="absolute inset-0 rounded-full" style={{ boxShadow: `inset 0 0 0 ${ring}px #fff` }} />
        </span>
      ))}
    </span>
  );
}
