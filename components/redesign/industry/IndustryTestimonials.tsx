import Image from "next/image";
import type { CSSProperties } from "react";
import { AvatarStack, Stars } from "./parts";
import PlayWhenVisible from "./PlayWhenVisible";

// Figma: Testimonials · Healthcare — Desktop (275:2596) 1440×980, Mobile (1031:23938) 390×943.9.
// Desktop: two rows of review cards drift in opposite directions behind the soft-masked video
// (the prototype's AFTER_TIMEOUT swap, as a continuous CSS loop: 1700px per 30s). Mobile: a
// swipeable row of the same cards. Tech, Finance, Construction, Legal and Pest Control add a
// featured review card (Tech 284:1145) over the phone's lower right; on mobile it follows the row.

export type Review = { avatar: string; quote: string; name: string; role: string };
export type FeaturedReview = { quote: string; name: string; place: string };
export type TestimonialsContent = {
  heading: readonly [string, string];
  /** `mobileScale`: Figma shrinks the proof row on mobile only when it is wider than 342. */
  proof: { avatars: readonly string[]; text: string; mobileScale?: number };
  video: { src: string; alt: string };
  rows: readonly [readonly Review[], readonly Review[]];
  featured?: FeaturedReview;
};

function Proof({ c }: { c: TestimonialsContent["proof"] }) {
  return (
    <div className="flex items-center gap-[12px]">
      <AvatarStack hashes={c.avatars} size={38} ring={2.5} overlap={10} />
      <div className="flex flex-col gap-[2px]">
        <Stars size={14} gap={3} />
        <span className="whitespace-nowrap text-[12px] font-medium leading-[16px] text-[#18181B]">{c.text}</span>
      </div>
    </div>
  );
}

// 400 wide, orange 1.5px border, 22/24 padding, gap 14. Desktop tilts it 3° and lets it bob.
function FeaturedCard({ r, className = "", style }: { r: FeaturedReview; className?: string; style?: CSSProperties }) {
  return (
    <figure
      className={`flex w-[400px] flex-col gap-[14px] rounded-[22px] bg-white px-[24px] py-[22px] shadow-[inset_0_0_0_1.5px_#F99621,0_20px_44px_rgba(102,51,0,0.18)] ${className}`}
      style={style}
    >
      <Stars size={15} gap={3} />
      <blockquote className="text-[16px] leading-[24px] text-[#18181B]">{r.quote}</blockquote>
      <figcaption className="flex flex-col gap-[2px]">
        <span className="text-[16px] font-medium leading-[24px] text-[#18181B]">{r.name}</span>
        <span className="text-[12px] leading-[16px] text-[#52525B]">{r.place}</span>
      </figcaption>
    </figure>
  );
}

function ReviewCard({ r }: { r: Review }) {
  return (
    <figure className="relative h-[156px] w-[300px] shrink-0 rounded-[20px] bg-white p-[20px] shadow-[0_4px_16px_rgba(0,0,0,0.04)]">
      <Stars size={13} gap={3} />
      <blockquote className="mt-[11px] h-[40px] w-[260px] text-[14px] leading-[20px] text-[#18181B]">{r.quote}</blockquote>
      <figcaption className="absolute left-[20px] top-[104px] flex gap-[10px]">
        <Image src={`/redesign/people/${r.avatar}.webp`} alt="" width={32} height={32} className="h-[32px] w-[32px] rounded-full object-cover" />
        <span className="flex flex-col">
          <span className="h-[18px] text-[14px] font-medium leading-[20px] text-[#18181B]">{r.name}</span>
          <span className="text-[12px] leading-[16px] text-[#52525B]">{r.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

function MarqueeRow({ reviews, dir }: { reviews: readonly Review[]; dir: "l" | "r" }) {
  return (
    <div className={`ind-marquee ind-marquee-${dir} flex w-max gap-[40px]`}>
      {[...reviews, ...reviews].map((r, i) => (
        <div key={i} aria-hidden={i >= reviews.length || undefined}>
          <ReviewCard r={r} />
        </div>
      ))}
    </div>
  );
}

const pill = "inline-block rounded-full bg-white px-[14px] py-[6px] text-[12px] font-medium leading-[16px] text-[#18181B]";

export default function IndustryTestimonials({ c }: { c: TestimonialsContent }) {
  return (
    <section aria-labelledby="ind-testimonials" className="relative overflow-hidden bg-[#FAFAFA]">
      <PlayWhenVisible />
      <div className="flex flex-col gap-[16px] px-[24px] py-[48px] lg:hidden">
        <div>
          <span className={pill}>Testimonials</span>
        </div>
        <h2 id="ind-testimonials" className="text-center text-[34px] font-bold uppercase leading-[43px] tracking-[-1.02px] text-[#18181B]">
          {c.heading[0]}
          <br />
          {c.heading[1]}
        </h2>
        <div style={{ zoom: c.proof.mobileScale ?? 1 }}>
          <Proof c={c.proof} />
        </div>
        <Image src={c.video.src} alt={c.video.alt} width={684} height={786} sizes="342px" className="h-[393px] w-full rounded-[20px] object-cover" />
        <div className="-mr-[24px] flex snap-x snap-mandatory gap-[12px] overflow-x-auto pr-[24px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {[...c.rows[0], ...c.rows[1]].map((r, i) => (
            <div key={i} className="snap-start">
              <ReviewCard r={r} />
            </div>
          ))}
        </div>
        {c.featured && (
          <div style={{ zoom: 342 / 400 }}>
            <FeaturedCard r={c.featured} />
          </div>
        )}
      </div>

      <div className="desk-zoom relative hidden h-[980px] lg:block">
        <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
          <div className="absolute inset-x-0 top-[380px] h-[346px]">
            <div className="absolute left-0 top-0">
              <MarqueeRow reviews={c.rows[0]} dir="l" />
            </div>
            <div className="absolute left-0 top-[190px]">
              <MarqueeRow reviews={c.rows[1]} dir="r" />
            </div>
          </div>
          <span aria-hidden className="absolute left-0 top-0 h-full w-[200px] bg-[linear-gradient(90deg,#F5F5F5,rgba(245,245,245,0))]" />
          <span aria-hidden className="absolute right-0 top-0 h-full w-[200px] bg-[linear-gradient(270deg,#F5F5F5,rgba(245,245,245,0))]" />

          <span className={`${pill} absolute left-1/2 top-[80px] -translate-x-1/2`}>Testimonials</span>
          <h2 className="absolute inset-x-0 top-[118px] text-center text-[56px] font-bold uppercase leading-[58px] tracking-[-1.68px] text-[#18181B]">
            {c.heading[0]}
            <br />
            {c.heading[1]}
          </h2>
          <div className="absolute left-1/2 top-[254px] -translate-x-1/2">
            <Proof c={c.proof} />
          </div>
          <Image
            src={c.video.src}
            alt={c.video.alt}
            width={934}
            height={1400}
            sizes="467px"
            className="absolute left-[487px] top-[310px] h-[700px] w-[467px] object-cover [mask-image:radial-gradient(closest-side,#000_62%,transparent_98%)]"
          />
          <span aria-hidden className="absolute inset-x-0 top-[860px] h-[120px] bg-[linear-gradient(180deg,rgba(245,245,245,0),#F5F5F5)]" />
          {c.featured && (
            <div className="absolute left-[870px] top-[640px]" style={{ transform: "rotate(3deg)", transformOrigin: "0 0" }}>
              <FeaturedCard r={c.featured} className="ind-float" style={{ "--float-dur": "7s" } as CSSProperties} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
