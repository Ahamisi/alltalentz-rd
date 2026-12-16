import Roadmap from "./Roadmap";

// Figma: Company › "Our Story" (1440×846, #F4F2EF; Mobile 390×758).
export default function OurStory() {
  return (
    <section id="our-story" aria-labelledby="co-story" className="relative scroll-mt-[80px] bg-[#F4F2EF]">
      <div className="flex flex-col gap-[8px] pb-[24px] pt-[48px] lg:hidden">
        <div className="flex flex-col gap-[12px] px-[24px] text-center">
          <p className="text-[14px] font-medium leading-[18px] text-[#A65A08]">2022 — 2026</p>
          <h2 className="text-[35px] font-bold leading-[44px] tracking-[-0.35px] text-[#18181B]">Our Story</h2>
          <p className="text-[18px] leading-[23px] text-[#52525B]">
            We started with a simple mission: connect great talent to great businesses. Four years on, that mission has only gotten sharper.
          </p>
        </div>
        <Roadmap mobile />
      </div>

      <div className="desk-zoom relative hidden h-[846px] overflow-hidden lg:block">
        <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
          <p className="absolute inset-x-0 top-[96px] text-center text-[14px] font-medium leading-[20px] text-[#A65A08]">2022 — 2026</p>
          <h2 id="co-story" className="absolute inset-x-0 top-[126px] text-center text-[48px] font-bold leading-[56px] tracking-[-0.48px] text-[#18181B]">
            Our Story
          </h2>
          <p className="absolute left-[411px] top-[198px] w-[618px] text-center text-[18px] leading-[28px] text-[#52525B]">
            We started with a simple mission: connect great talent to great businesses. Four years on, that mission has only gotten sharper.
          </p>
          <div className="absolute left-1/2 top-[222px] w-[max(1440px,100vw)] -translate-x-1/2">
            <Roadmap />
          </div>
        </div>
      </div>
    </section>
  );
}
