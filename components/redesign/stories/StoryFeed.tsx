"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ROUTES } from "@/lib/redesign/routes";
import { INDUSTRIES, STORIES, type Industry, type Story } from "./data";

// Figma: "Story feed" (431:270…634). The pills swap the filter and the arrows move a page of three,
// both 450ms. An industry ends in a dashed "coming soon" card. Search has no action in Figma; here it
// filters by name, company and industry.

const STEP = 414; // 380 card + 34 gap
const PAGE = 3;
const T = "duration-[450ms] ease-figma-in-out motion-reduce:transition-none";
type Filter = "All" | Industry;

const lower = (f: Filter) => f.toLowerCase();

// Everything inside a card; `m` is the mobile card, the same thing at 0.9.
function Card({
  s,
  play,
  m,
  tabIndex,
}: {
  s: Story;
  play: (s: Story) => void;
  m?: boolean;
  tabIndex?: number;
}) {
  const inner = (
    <>
      <Image
        src={`/redesign/stories/${s.img}.webp`}
        alt={s.alt}
        fill
        sizes="(min-width: 1024px) 380px, 100vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
      />
      <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,18,13,0)_25%,rgba(23,18,13,0.95))]" />
      <span
        className={`absolute rounded-full bg-[#F99621] font-medium text-[#09090B] ${m ? "left-[18px] top-[18px] px-[9px] py-[3.6px] text-[10.8px] leading-[15px]" : "left-[20px] top-[20px] px-[10px] py-[4px] text-[12px] leading-[16px]"}`}
      >
        {s.badge}
      </span>
      {s.video && (
        <span
          className={`absolute rounded-full bg-[#17120D]/40 font-medium text-white ${m ? "right-[18px] top-[18px] px-[9px] py-[3.6px] text-[10.8px] leading-[15px]" : "right-[20px] top-[20px] px-[10px] py-[4px] text-[12px] leading-[16px]"}`}
        >
          Video
        </span>
      )}
      <span
        className={`absolute flex flex-col text-left text-white ${m ? "inset-x-[18px] bottom-[18px]" : "inset-x-[20px] bottom-[20px]"}`}
      >
        <span
          className={`font-semibold ${m ? "text-[21.6px] leading-[29px]" : "text-[24px] leading-[32px]"}`}
        >
          {s.title}
        </span>
        <span
          className={`text-white/70 ${m ? "mt-[7px] text-[12.6px] leading-[18px]" : "mt-[8px] text-[14px] leading-[20px]"}`}
        >
          {s.summary}
        </span>
        <span
          className={`font-medium ${m ? "mt-[9px] text-[12.6px] leading-[18px]" : "mt-[10px] text-[14px] leading-[20px]"}`}
        >
          {s.video ? "Watch story ↗" : "See how we help ↗"}
        </span>
      </span>
    </>
  );
  const cls = `group relative block w-full overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F99621] ${m ? "h-[270px] rounded-[18px]" : "h-[300px] rounded-[20px]"}`;
  return s.video ? (
    <button type="button" onClick={() => play(s)} className={cls} tabIndex={tabIndex}>
      {inner}
    </button>
  ) : (
    <Link href={s.href!} className={cls} tabIndex={tabIndex}>
      {inner}
    </Link>
  );
}

function More({ filter, q, first, m }: { filter: Filter; q: string; first: boolean; m?: boolean }) {
  return (
    <div
      className={`flex w-full flex-col items-center justify-center gap-[10px] border-[1.5px] border-dashed border-white/20 bg-white/[0.04] px-[20px] text-center ${m ? "h-[270px] rounded-[18px]" : "h-[300px] rounded-[20px]"}`}
    >
      <p className="text-[24px] font-semibold leading-[32px] text-white/75">
        {q ? (
          "No stories match"
        ) : (
          <>
            {first ? `${filter} stories` : `More ${lower(filter)} stories`}
            <br />
            coming soon
          </>
        )}
      </p>
      <p className="text-[14px] leading-[20px] text-white/[0.6]">
        Have a result to share?{" "}
        <Link href={ROUTES.contact} className="underline underline-offset-2 hover:text-white">
          Talk to our team.
        </Link>
      </p>
    </div>
  );
}

function Search({
  q,
  setQ,
  className,
}: {
  q: string;
  setQ: (v: string) => void;
  className: string;
}) {
  return (
    <label
      className={`flex h-[48px] w-[320px] max-w-full items-center gap-[10px] rounded-full bg-white/[0.08] px-[18px] text-white/[0.45] focus-within:shadow-[inset_0_0_0_1.5px_#F99621] ${className}`}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        aria-hidden
        className="shrink-0"
      >
        <circle cx="8.6" cy="8.6" r="7.1" />
        <path d="M13.9 13.9L16.5 16.5" />
      </svg>
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        aria-label="Search stories"
        placeholder="Search stories…"
        className="w-full min-w-0 border-0 bg-transparent p-0 text-[16px] leading-[24px] text-white outline-none placeholder:text-white/[0.45] focus:ring-0"
      />
    </label>
  );
}

function Pills({
  filter,
  pick,
  className,
}: {
  filter: Filter;
  pick: (f: Filter) => void;
  className: string;
}) {
  return (
    <div role="group" aria-label="Filter by industry" className={`flex gap-[8px] ${className}`}>
      {(["All", ...INDUSTRIES] as Filter[]).map((f) => (
        <button
          key={f}
          type="button"
          aria-pressed={f === filter}
          onClick={() => pick(f)}
          className={`h-[42px] whitespace-nowrap rounded-full border px-[16px] text-[14px] font-medium leading-[20px] transition-colors ${T} ${
            f === filter
              ? "border-[#F99621] bg-[#F99621] text-[#09090B]"
              : "border-white/[0.12] bg-white/[0.06] text-white/80 hover:bg-white/[0.14]"
          }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
}

function Arrow({ dir, on, onClick }: { dir: "prev" | "next"; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      disabled={!on}
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous stories" : "More stories"}
      className={`flex h-[40px] w-[40px] items-center justify-center rounded-full transition-colors ${T} ${on ? "bg-white/90 text-[#17120E] hover:bg-white" : "bg-white/10 text-white/50"}`}
    >
      <Chevron dir={dir} />
    </button>
  );
}
export const Chevron = ({ dir }: { dir: "prev" | "next" }) => (
  <svg
    width="10"
    height="16"
    viewBox="-2 -2 10 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className={dir === "next" ? "rotate-180" : ""}
  >
    <path d="M6 0L0 6L6 12" />
  </svg>
);

// Native dialog: focus is trapped and Esc closes it.
function Player({ s, close }: { s: Story | null; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    if (s) ref.current?.showModal();
    else ref.current?.close();
  }, [s]);
  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      onClose={close}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="m-auto w-[min(1040px,calc(100vw-32px))] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-[#08080A]/80 backdrop:backdrop-blur-[6px]"
    >
      {s && (
        <>
          <div className="mb-[12px] flex items-center justify-between gap-[16px] font-geist text-white">
            <h3 id={id} className="text-[18px] font-medium leading-[24px]">
              {s.alt}
            </h3>
            <button
              type="button"
              onClick={close}
              aria-label="Close video"
              className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-white/20 hover:bg-white/30"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden
              >
                <path d="M2 2l10 10M12 2L2 12" />
              </svg>
            </button>
          </div>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${s.video}?autoplay=1&rel=0&playsinline=1`}
            title={`${s.alt}: client video`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="block aspect-video w-full rounded-[16px] border-0 bg-black"
          />
        </>
      )}
    </dialog>
  );
}

export default function StoryFeed() {
  const [filter, setFilter] = useState<Filter>("All");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(0);
  const [playing, setPlaying] = useState<Story | null>(null);

  const shown = useMemo(() => {
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return STORIES.filter((s) => {
      if (filter !== "All" && s.industry !== filter) return false;
      const text = `${s.title} ${s.summary} ${s.alt} ${s.badge} ${s.industry ?? ""}`.toLowerCase();
      return words.every((w) => text.includes(w));
    });
  }, [filter, q]);

  const searching = q.trim() !== "";
  const more = searching ? shown.length === 0 : filter !== "All";
  const count = shown.length + (more ? 1 : 0);
  const last = Math.max(0, Math.ceil(count / PAGE) - 1);
  const heading = filter === "All" ? "Featured stories" : `${filter} stories`;
  const moreKey = `${filter}-${searching}`;
  const update = (f: Filter, text: string) => {
    setFilter(f);
    setQ(text);
    setPage(0);
  };

  return (
    <>
      <p role="status" className="sr-only">
        {`${shown.length} ${shown.length === 1 ? "story" : "stories"} shown`}
      </p>

      <div className="flex flex-col gap-[12px] lg:hidden">
        <Search q={q} setQ={(v) => update(filter, v)} className="" />
        <Pills filter={filter} pick={(f) => update(f, q)} className="flex-wrap" />
        <h2 className="text-[23px] font-semibold leading-[29px] tracking-[-0.23px] text-white">
          {heading}
        </h2>
        {shown.map((s) => (
          <div
            key={s.id}
            className="animate-[ai-fade_450ms_ease-out_both] motion-reduce:animate-none"
          >
            <Card s={s} play={setPlaying} m />
          </div>
        ))}
        {more && <More key={moreKey} filter={filter} q={q.trim()} first={!shown.length} m />}
      </div>

      <div className="relative hidden h-[484px] w-[1324px] lg:block">
        <div className="absolute left-0 top-0 h-[72px] w-[1208px] rounded-full border border-white/[0.12] bg-white/[0.06]">
          <Search
            q={q}
            setQ={(v) => update(filter, v)}
            className="absolute left-[11px] top-[11px]"
          />
          <Pills
            filter={filter}
            pick={(f) => update(f, q)}
            className="absolute right-[11px] top-[14px]"
          />
        </div>
        <h2 className="absolute left-0 top-[128px] text-[28px] font-semibold leading-[36px] tracking-[-0.28px] text-white">
          {heading}
        </h2>
        <div className="absolute left-[1120px] top-[124px] flex gap-[8px]">
          <Arrow dir="prev" on={page > 0} onClick={() => setPage((p) => p - 1)} />
          <Arrow dir="next" on={page < last} onClick={() => setPage((p) => p + 1)} />
        </div>
        {/* Cut at the left margin like Figma; open to the right so the row reaches the window's edge. */}
        <div className="absolute left-0 top-[184px] h-[300px] w-full [clip-path:inset(-8px_-2000px_-8px_-4px)]">
          {STORIES.map((s) => {
            const i = shown.indexOf(s);
            const x = (Math.max(i, 0) - page * PAGE) * STEP;
            const visible = i >= 0 && i >= page * PAGE;
            return (
              <div
                key={s.id}
                aria-hidden={!visible}
                className={`absolute left-0 top-0 w-[380px] transition-[transform,opacity,visibility] ${T} ${i >= 0 ? "" : "invisible opacity-0"}`}
                style={{ transform: `translateX(${x}px)` }}
              >
                <Card s={s} play={setPlaying} tabIndex={visible ? undefined : -1} />
              </div>
            );
          })}
          {more && (
            <div
              key={moreKey}
              className="absolute top-0 w-[380px] animate-[ai-fade_450ms_ease-out_both] motion-reduce:animate-none"
              style={{ left: (shown.length - page * PAGE) * STEP }}
            >
              <More filter={filter} q={q.trim()} first={!shown.length} />
            </div>
          )}
        </div>
      </div>
      <Player s={playing} close={() => setPlaying(null)} />
    </>
  );
}
