import Image from "next/image";

// Figma: "About the program" (480:3, 1440×820; Mobile 1036:28365, 390×1113). On mobile the tags sit under the photo.

const TAGS = [
  { t: "Live projects", pos: "lg:left-[860px] lg:top-[250px]", tip: "right-[12px]" },
  { t: "Real mentors", pos: "lg:left-[1240px] lg:top-[320px]", tip: "left-[12px]" },
  { t: "Professional network", pos: "lg:left-[800px] lg:top-[520px]", tip: "right-[12px]" },
  { t: "Confidence", pos: "lg:left-[1250px] lg:top-[600px]", tip: "left-[12px]" },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="intern-about"
      className="scroll-mt-[64px] overflow-hidden bg-white lg:scroll-mt-0"
    >
      <div className="desk-zoom lg:h-[820px] lg:bg-[linear-gradient(90deg,#F4F4F5_1px,transparent_1px)] lg:bg-[length:240px_100%] lg:bg-[position:calc(50%+120px)_0]">
        <div className="relative mx-auto flex max-w-[560px] flex-col gap-[16px] px-[24px] py-[48px] lg:block lg:h-full lg:w-[1440px] lg:max-w-none lg:p-0">
          <p className="text-[14px] font-medium uppercase leading-[18px] tracking-[0.14em] text-[#A65A08] lg:absolute lg:left-[116px] lg:top-[110px] lg:leading-[20px]">
            About the program
          </p>
          <h2
            id="intern-about"
            className="text-[min(41px,10.5vw)] font-bold leading-[1.244] tracking-[-0.04em] text-[#18181B] lg:absolute lg:left-[112px] lg:top-[148px] lg:whitespace-nowrap lg:text-[68px] lg:leading-[70px]"
          >
            Experience that
            <br />
            prepares you for
            <br />
            the real world
            <span
              aria-hidden
              className="ml-[10px] hidden h-[18px] w-[18px] rounded-full bg-[#F99621] lg:inline-block"
            />
          </h2>
          <div className="relative aspect-square overflow-hidden rounded-[20px] lg:absolute lg:left-[760px] lg:top-[140px] lg:h-[680px] lg:w-[680px] lg:rounded-none lg:[mask-image:linear-gradient(90deg,transparent,#000_18%)]">
            <Image
              src="/redesign/internship/graduate.webp"
              alt="Smiling graduate holding a laptop"
              fill
              sizes="(min-width: 1024px) 680px, 100vw"
              className="object-cover"
            />
          </div>
          <ul className="flex flex-wrap gap-[8px] lg:contents">
            {TAGS.map((t) => (
              <li
                key={t.t}
                className={`relative h-[44px] text-[12px] font-medium leading-[16px] text-white lg:absolute ${t.pos}`}
              >
                <span className="block whitespace-nowrap rounded-[3px] bg-[#2B2622] px-[14px] py-[9px]">
                  {t.t}
                </span>
                <svg
                  aria-hidden
                  width="12"
                  height="9"
                  viewBox="0 0 12 9"
                  className={`absolute top-[33px] ${t.tip}`}
                >
                  <path d="M0 0H12L6 9Z" fill="#2B2622" />
                </svg>
              </li>
            ))}
          </ul>
          <p className="text-[18px] leading-[23px] text-[#52525B] lg:absolute lg:left-[116px] lg:top-[386px] lg:w-[560px] lg:leading-[28px]">
            The All Talentz Graduate Internship Program gives aspiring professionals a seat at the
            table, working on live projects, learning from experienced teams, and seeing how a
            modern, globally-facing business runs.
          </p>
          <p className="text-[16px] leading-[20px] text-[#52525B] lg:absolute lg:left-[116px] lg:top-[514px] lg:w-[560px] lg:leading-[24px]">
            Whether you’re awaiting NYSC or sharpening your edge before the job hunt, this is where
            you build the confidence, skills, and network that classrooms don’t teach. It’s also
            part of how we give back: a commitment to raising the next generation of talent.
          </p>
          <a
            href="#apply"
            className="self-start rounded-full bg-[#2B2622] px-[30px] py-[17px] text-[14px] font-medium leading-[20px] text-white transition-colors duration-200 hover:bg-[#4A423B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A65A08] lg:absolute lg:left-[116px] lg:top-[642px]"
          >
            Apply for the internship
          </a>
        </div>
      </div>
    </section>
  );
}
