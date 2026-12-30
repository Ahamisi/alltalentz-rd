import { ShowcaseDesktop, ShowcaseMobile } from "./Showcase";
import StoryFeed from "./StoryFeed";

// Figma: Success Stories › "Stories" (430:270, 1440×1408; Mobile 1034:26908, 390×2521).
const SUB = "Placements in healthcare, tech, finance, construction, legal and pest control.";

export default function Stories() {
  return (
    <section
      id="stories"
      aria-label="Client stories"
      className="relative scroll-mt-[64px] overflow-hidden bg-[linear-gradient(180deg,#17120E,#211810)] lg:scroll-mt-0"
    >
      <div className="desk-zoom relative px-[24px] pb-[48px] pt-[48px] lg:h-[1408px] lg:p-0">
        <div className="lg:absolute lg:inset-y-0 lg:left-1/2 lg:w-[1440px] lg:-translate-x-1/2">
          <span
            aria-hidden
            className="absolute left-[270px] top-[900px] hidden h-[500px] w-[900px] rounded-full bg-[#F99621]/[0.12] blur-[90px] lg:block"
          />
          <div className="lg:absolute lg:left-[116px] lg:top-[72px]">
            <StoryFeed />
          </div>
          <h2 className="mt-[16px] text-[29px] font-semibold leading-[36px] tracking-[-0.29px] text-white lg:absolute lg:left-[116px] lg:top-[644px] lg:mt-0 lg:text-[40px] lg:leading-[48px] lg:tracking-[-0.4px]">
            Results across every industry
          </h2>
          <p className="mt-[16px] text-[16px] leading-[20px] text-white/60 lg:absolute lg:left-[116px] lg:top-[700px] lg:mt-0 lg:leading-[24px]">
            {SUB}
          </p>
          <div className="mt-[16px] lg:hidden">
            <ShowcaseMobile />
          </div>
          <div className="absolute left-[116px] top-[752px] hidden lg:block">
            <ShowcaseDesktop />
          </div>
        </div>
      </div>
    </section>
  );
}
