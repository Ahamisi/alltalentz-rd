import { UsersGroup } from "@/components/redesign/industry/solar";

// Figma: "Testimonials · Clients" (457:2, 1440×792; Mobile 1036:25920, 390×1423).

function Author({
  initials,
  name,
  place,
  dark,
}: {
  initials: string;
  name: string;
  place: string;
  dark?: boolean;
}) {
  return (
    <figcaption
      className={`flex items-center ${dark ? "gap-[9.8px]" : "gap-[10.7px]"} lg:gap-[12px]`}
    >
      <span
        aria-hidden
        className={`flex items-center justify-center rounded-full border-2 font-bold lg:h-[40px] lg:w-[40px] lg:text-[13px] ${dark ? "h-[32.6px] w-[32.6px] border-white/30 bg-[#F99621] text-[10.6px] text-[#17110C]" : "h-[35.6px] w-[35.6px] border-white bg-[#FFF6EB] text-[11.6px] text-[#A65A08]"}`}
      >
        {initials}
      </span>
      <span className="flex flex-col gap-[1.6px] lg:gap-[2px]">
        <span
          className={`font-medium lg:text-[14px] lg:leading-[20px] ${dark ? "text-[11.4px] leading-[16.3px] text-white" : "text-[12.5px] leading-[17.8px] text-[#18181B]"}`}
        >
          {name}
        </span>
        <span
          className={`lg:text-[12px] lg:leading-[16px] ${dark ? "text-[9.8px] leading-[13px] text-white/[0.55]" : "text-[10.7px] leading-[14.3px] text-[#52525B]"}`}
        >
          {place}
        </span>
      </span>
    </figcaption>
  );
}

const LIGHT =
  "flex flex-col justify-between rounded-[16px] border border-[#F4F4F5] bg-white p-[21.4px] lg:absolute lg:w-[384px] lg:rounded-[18px] lg:p-[23px]";
const QUOTE = "text-[14.3px] leading-[21.4px] text-[#18181B] lg:text-[16px] lg:leading-[24px]";

export default function Clients() {
  return (
    <section aria-labelledby="get-clients" className="bg-white">
      <div className="desk-zoom px-[24px] py-[48px] lg:px-0 lg:pb-[112px] lg:pt-[104px]">
        <div className="relative mx-auto flex flex-col items-start gap-[16px] lg:block lg:h-[576px] lg:w-[1208px]">
          <span className="rounded-full border border-[#F4F4F5] bg-[#FAFAFA] px-[14px] py-[6px] text-[12px] font-medium leading-[16px] text-[#18181B] lg:absolute lg:left-0 lg:top-0">
            Testimonials
          </span>
          <h2
            id="get-clients"
            className="text-[35px] font-bold leading-[44px] tracking-[-0.35px] text-[#18181B] lg:absolute lg:left-0 lg:top-[44px] lg:text-[48px] lg:leading-[56px] lg:tracking-[-0.48px]"
          >
            What clients say
          </h2>
          <p className="text-[18px] leading-[23px] text-[#52525B] lg:absolute lg:left-[837px] lg:top-[50px] lg:whitespace-nowrap lg:leading-[28px]">
            Real feedback from operators across the U.S. <br className="hidden lg:block" />
            who hired vetted talent with All Talentz.
          </p>

          <figure className="relative flex min-h-[342px] w-full flex-col justify-between overflow-hidden rounded-[14.7px] bg-[#141010] p-[19.5px] shadow-[0_18px_36px_rgba(0,0,0,0.3)] lg:absolute lg:left-0 lg:top-[156px] lg:h-[420px] lg:w-[420px] lg:rounded-[18px] lg:p-[24px]">
            <div
              aria-hidden
              className="absolute bottom-0 left-0 h-[420px] w-[420px] origin-bottom-left scale-[0.8143] lg:scale-100"
            >
              <span className="absolute left-[-60px] top-[200px] h-[160px] w-[300px] origin-top-left rotate-[18deg] rounded-full bg-[#F99621]/[0.35] blur-[30px]" />
              <span className="absolute left-[180px] top-[260px] h-[120px] w-[260px] origin-top-left rotate-[18deg] rounded-full bg-[#FFC27A]/[0.18] blur-[30px]" />
              <span className="absolute left-[60px] top-[320px] h-[100px] w-[220px] origin-top-left rotate-[18deg] rounded-full bg-[#F7C531]/20 blur-[30px]" />
            </div>
            <div className="relative">
              <div
                role="img"
                aria-label="5 out of 5 stars"
                className="flex gap-[2.4px] lg:gap-[3px]"
              >
                {[0, 1, 2, 3, 4].map((i) => (
                  <svg
                    key={i}
                    viewBox="0 0 13 13"
                    aria-hidden
                    className="h-[10.6px] w-[10.6px] lg:h-[13px] lg:w-[13px]"
                  >
                    <path
                      fill="#F99621"
                      d="M6.5 0L7.96 4.49H12.68L8.86 7.27L10.32 11.76L6.5 8.98L2.68 11.76L4.14 7.27L0.32 4.49H5.04Z"
                    />
                  </svg>
                ))}
              </div>
              <blockquote className="mt-[12.2px] text-[14.7px] leading-[22.8px] text-white/90 lg:mt-[15px] lg:text-[18px] lg:leading-[28px]">
                Ella has been doing fantastic and we are so pleased with her performances. She has
                been responsive to our request and is supplying quality estimates. We are very
                pleased with Ella. Thank you!
              </blockquote>
            </div>
            <div className="relative">
              <Author
                dark
                initials="RJ"
                name="Robert Jordan"
                place="Puroclean of Lynwood, Washington, USA"
              />
            </div>
          </figure>

          <figure
            className={`${LIGHT} min-h-[309.9px] w-full lg:left-[430px] lg:top-[156px] lg:h-[348px]`}
          >
            <blockquote className={QUOTE}>
              Hiring from All Talentz has helped take a lot of pressure off, and allowed me to focus
              more on administrative tasks, it’s been fantastic so far
            </blockquote>
            <Author initials="BT" name="Bryan Towne" place="Puroclean of Burlington, USA" />
          </figure>

          <a
            href="#request"
            className="flex h-[46.3px] w-full items-center justify-center rounded-full bg-[#17110C] text-[14.3px] font-medium leading-[21.4px] text-white shadow-[0_8px_18px_rgba(0,0,0,0.2)] transition-colors duration-200 hover:bg-[#3A2A1E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A65A08] lg:absolute lg:left-[824px] lg:top-[156px] lg:h-[52px] lg:w-[384px] lg:text-[16px] lg:leading-[24px]"
          >
            Let&apos;s build your team
          </a>

          <figure
            className={`${LIGHT} min-h-[318.8px] w-full lg:left-[824px] lg:top-[218px] lg:h-[358px]`}
          >
            <blockquote className={QUOTE}>
              The reliability, accountability, accuracy and communication style at AllTalentz has
              been very top notch.
            </blockquote>
            <Author initials="CH" name="Craig Hawkins" place="Owner, Puroclean of Redmond" />
          </figure>

          <p className="flex min-h-[55.2px] w-full items-center gap-[8.9px] rounded-[16px] border border-[#F4F4F5] bg-white px-[21.4px] text-[12.5px] font-medium leading-[17.8px] text-[#18181B] lg:absolute lg:left-[430px] lg:top-[514px] lg:h-[62px] lg:w-[384px] lg:gap-[10px] lg:rounded-[18px] lg:px-[23px] lg:text-[14px] lg:leading-[20px]">
            <UsersGroup className="h-[16px] w-[16px] shrink-0 lg:h-[18px] lg:w-[18px]" />
            Trusted by growing businesses across the U.S.
          </p>
        </div>
      </div>
    </section>
  );
}
