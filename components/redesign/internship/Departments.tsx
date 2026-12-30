import Icon, { type IconName } from "../Icon";

// Figma: "Departments" (488:2, 1440×860; Mobile 1036:29211, 390×1213).

const TEAMS: { t: string; d: string; icon: IconName }[] = [
  { t: "Marketing", d: "Campaigns, content and brand growth", icon: "volume" },
  { t: "Human Relations (HR)", d: "People, culture and talent operations", icon: "user" },
  { t: "Tech / Engineering", d: "Build and ship real product work", icon: "code" },
  { t: "Procurement", d: "Sourcing, vendors and supply decisions", icon: "cart" },
  { t: "Accounting / Finance", d: "Numbers, reporting and financial health", icon: "bill" },
  { t: "Business Development", d: "Partnerships, outreach and new markets", icon: "buildings" },
  { t: "Relationship Management", d: "Client care, trust and long-term accounts", icon: "hand" },
];

export default function Departments() {
  return (
    <section aria-labelledby="intern-teams" className="bg-white">
      <div className="desk-zoom px-[24px] py-[48px] lg:pb-[80px] lg:pt-[96px]">
        <div className="text-center">
          <p className="text-[14px] font-medium uppercase leading-[18px] tracking-[0.14em] text-[#A65A08]">
            Departments
          </p>
          <h2
            id="intern-teams"
            className="mt-[16px] text-[35px] font-semibold leading-[46px] tracking-[-0.02em] text-[#18181B] lg:mt-[14px] lg:text-[48px] lg:leading-[62px]"
          >
            Choose where you want to grow
          </h2>
          <p className="mx-auto mt-[16px] max-w-[560px] text-[18px] leading-[23px] text-[#52525B] lg:mt-[10px] lg:leading-[28px]">
            Seven teams. One of them fits you. Apply to the department that matches your interests
            and ambitions.
          </p>
        </div>
        <ol className="mx-auto mt-[16px] max-w-[560px] lg:mt-[60px] lg:grid lg:w-[1120px] lg:max-w-none lg:grid-flow-col lg:grid-cols-[540px_540px] lg:grid-rows-[repeat(4,116px)] lg:gap-x-[40px]">
          {TEAMS.map((x, i) => (
            <li
              key={x.t}
              className={i ? `border-t border-[#EDE7E1] ${i === 4 ? "lg:border-t-0" : ""}` : ""}
            >
              <a
                href="#apply"
                className="group relative flex min-h-[111px] items-center rounded-[12px] pl-[102px] pr-[34px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#A65A08] lg:min-h-[115px] lg:pl-[108px]"
              >
                <span className="absolute left-[14px] top-1/2 flex h-[72px] w-[72px] -translate-y-1/2 items-center justify-center rounded-full border border-[#F3E2CC] bg-[#FFF6EA] text-[#F99621] transition-colors duration-200 group-hover:bg-[#FFE9CF]">
                  <Icon name={x.icon} size={32} />
                </span>
                <span
                  aria-hidden
                  className="absolute left-0 top-1/2 flex h-[28px] w-[28px] -translate-y-1/2 items-center justify-center rounded-full bg-[#18181B] text-[13px] font-semibold text-white ring-2 ring-white"
                >
                  {i + 1}
                </span>
                <span className="flex flex-col gap-[3px] py-[10px] text-[13px] leading-[18px] lg:gap-[4px] lg:text-[15px] lg:leading-[20px]">
                  <span className="text-[17px] font-semibold leading-[22px] text-[#18181B] lg:text-[20px] lg:leading-[26px]">
                    {x.t}
                  </span>
                  <span className="font-medium text-[#18181B]">
                    Department&nbsp; •&nbsp; Internship track
                  </span>
                  <span className="text-[#52525B]">{x.d}</span>
                </span>
                <Icon
                  name="chevron"
                  size={24}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-black transition-transform duration-200 group-hover:translate-x-[4px] motion-reduce:transition-none lg:right-[12px]"
                />
              </a>
            </li>
          ))}
          <li className="max-lg:mt-[16px] lg:border-t lg:border-[#EDE7E1] lg:pt-[23px]">
            <p className="flex items-center gap-[12px] rounded-[20px] border border-[#F3E2CC] bg-[#FFF6EA] px-[19px] py-[23px] text-[15px] font-medium leading-[20px] text-[#18181B]">
              <Icon name="check" size={24} className="shrink-0 text-[#F99621]" />
              Can’t decide? Choose your closest match on the form.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}
