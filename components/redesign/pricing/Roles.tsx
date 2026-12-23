import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/redesign/routes";
import Icon from "../Icon";
import HireNow from "./HireNow";

// Figma: "Our Pricing Model · Light option" (640:22237, 1440×2826; Mobile 1036:30207, 390×6447).
// "Hire Now" sits at the bottom of every card so the buttons line up across a row (they don't in Figma).

const ROLES = [
  {
    t: "Data Annotators",
    img: "annotators",
    price: "400",
    d: "Clean, structured training data that powers your AI and ML models; labeled with precision so your algorithms actually learn what you need them to.",
  },
  {
    t: "AI/ML Specialists",
    img: "ai-ml",
    price: "1,500",
    d: "From model development to deployment, our AI/ML specialists help you move from concept to production; without the six-month search for niche technical talent.",
  },
  {
    t: "Medical Billing Specialists",
    img: "billing",
    price: "400",
    d: "Accurate coding, timely claims, and a healthier revenue cycle; our medical billing specialists reduce denials and keep your cash flow moving.",
  },
  {
    t: "Software Developers",
    img: "developers",
    price: "1,500",
    d: "Full-stack, front-end, or back-end; our developers build and maintain scalable applications built to your spec, your stack, and your security requirements.",
  },
  {
    t: "UI/UX Designers",
    img: "designers",
    price: "400",
    d: "Interfaces that make sense to real users; our UI/UX designers blend research and design to create experiences that drive product adoption and reduce churn.",
  },
  {
    t: "Estimator",
    img: "estimator",
    price: "400",
    d: "Accurate, defensible project estimates that protect your margins and win bids; our Xactimate-trained estimators are built for the pace of restoration and construction.",
  },
  {
    t: "Call Center Support",
    img: "call-center",
    price: "400",
    d: "A professionally trained, dedicated call center team — handling inbound and outbound support, client intake, and customer service — deployed and ready within 2 weeks.",
  },
  {
    t: "Account Receivables Specialist",
    img: "receivables",
    price: "400",
    d: "Invoicing, payment tracking, and collections managed with precision — keeping your cash flow consistent and your receivables under control.",
  },
  {
    t: "Virtual Assistant",
    img: "assistant",
    price: "400",
    d: "Email, scheduling, document management, and more — our virtual assistants handle the operational tasks that slow your team down, so you can focus on what actually grows the business.",
  },
  {
    t: "Client Outreach & Admin Assistants",
    img: "outreach",
    price: "400",
    d: "Outbound client outreach, lead generation calls, data entry, documentation, and appointment setting — handled by trained assistants who represent your brand professionally.",
  },
  {
    t: "Digital Marketers",
    img: "marketers",
    price: "400",
    d: "SEO, social media, content creation, and lead generation — our digital marketers execute your online strategy and bring in the visibility your business needs to grow.",
  },
];

// x, y (from the section), width, height, colour
const BLOBS: [number, number, number, number, string][] = [
  [60, 420, 520, 420, "rgba(249,150,33,0.35)"],
  [860, 700, 560, 460, "rgba(247,217,15,0.35)"],
  [300, 1250, 620, 480, "rgba(255,178,122,0.4)"],
  [900, 1650, 560, 460, "rgba(249,150,33,0.3)"],
  [120, 2050, 600, 440, "rgba(247,217,15,0.3)"],
];

export default function Roles() {
  return (
    <section
      aria-labelledby="pricing-roles"
      className="relative overflow-hidden bg-[#FFF9F2] bg-[radial-gradient(50%_50%,rgba(249,150,33,0.14),rgba(249,150,33,0))] lg:bg-[radial-gradient(83.3%_200%_at_50%_220%,rgba(249,150,33,0.14),rgba(249,150,33,0))]"
    >
      <div className="desk-zoom relative px-[24px] py-[48px] lg:pb-[116px] lg:pt-[96px]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2 max-lg:hidden"
        >
          <p className="absolute inset-x-0 top-[170px] bg-[linear-gradient(rgba(23,17,12,0.16),rgba(23,17,12,0.02)_75%,rgba(23,17,12,0))] bg-clip-text text-center text-[300px] font-bold leading-[300px] tracking-[-0.04em] text-transparent">
            Pricing
          </p>
          {BLOBS.map(([x, y, w, h, c]) => (
            <span
              key={y}
              className="absolute rounded-full blur-[55px]"
              style={{ left: x, top: y, width: w, height: h, background: c }}
            />
          ))}
        </div>

        <div className="relative text-center">
          <h2
            id="pricing-roles"
            className="text-[14px] font-medium uppercase leading-[18px] tracking-[0.14em] text-[#A65A08]"
          >
            Our Pricing Model
          </h2>
          <p className="mx-auto mt-[16px] max-w-[720px] text-[18px] leading-[23px] text-[#52525B] lg:mt-[14px] lg:leading-[28px]">
            Every role includes highly trained &amp; vetted professionals, 24/7 operational support
            and dedicated account management.
          </p>
        </div>

        <ul className="relative mx-auto mt-[16px] grid max-w-[792px] gap-[16px] md:grid-cols-2 md:gap-[24px] lg:mt-[196px] lg:w-[1200px] lg:max-w-none lg:grid-cols-[repeat(3,384px)]">
          {ROLES.map((r, i) => (
            <li
              key={r.t}
              // Only the first row has the giant word behind it, so only it needs the glass blur.
              className={`relative flex flex-col gap-[14px] overflow-hidden rounded-[22px] border-[1.5px] border-white/[0.85] bg-white/[0.42] p-[18px] shadow-[0_16px_40px_rgba(107,61,13,0.07)] lg:gap-[16px] lg:rounded-[24px] lg:p-[20px] ${i < 3 ? "lg:backdrop-blur-[14px]" : ""}`}
            >
              <span
                aria-hidden
                className="absolute left-[-80px] top-[-90px] h-[160px] w-[260px] rounded-full bg-[#F99621]/[0.22] blur-[35px]"
              />
              <div className="relative h-[178px] overflow-hidden rounded-[14px] lg:h-[200px] lg:rounded-[16px]">
                <Image
                  src={`/redesign/pricing/${r.img}.webp`}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 384px, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="relative">
                <h3 className="text-[22px] font-medium leading-[28px] text-[#D9730A] lg:text-[24px] lg:leading-[32px]">
                  {r.t}
                </h3>
                <p className="mt-[8px] text-[14px] leading-[20px] text-[#5C534C] lg:leading-[22px]">
                  {r.d}
                </p>
              </div>
              <div className="relative text-[#6F6660]">
                <p className="text-[12px] leading-[16px]">Starting from</p>
                <p className="mt-[2px] flex items-baseline gap-[4px] text-[16px] leading-[21px]">
                  <span>
                    <span className="mr-[4px] text-[20px] font-semibold text-[#E07E0B]">$</span>
                    <span className="text-[44px] font-bold leading-[48px] tracking-[-0.02em] text-[#17110C] lg:text-[48px] lg:leading-[52px]">
                      {r.price}
                    </span>
                  </span>
                  /mo
                </p>
              </div>
              <div className="relative mt-auto flex flex-col lg:pt-[17px]">
                <HireNow role={r.t} />
              </div>
            </li>
          ))}
          <li className="flex min-h-[420px] flex-col justify-end gap-[16px] rounded-[22px] bg-[linear-gradient(123deg,#F99621,#C25E05_71.5%)] px-[25px] py-[28px] md:min-h-0 lg:rounded-[24px] lg:px-[28px] lg:py-[32px]">
            <h3 className="text-[25px] font-semibold leading-[31px] tracking-[-0.02em] text-[#09090B] lg:text-[28px] lg:leading-[34px]">
              Not sure which role fits?
            </h3>
            <p className="text-[16px] leading-[24px] text-[#17110C]">
              Talk to our team and we’ll build a plan around your budget.
            </p>
            <Link
              href={ROUTES.contact}
              className="group flex h-[48px] items-center justify-center gap-[8px] rounded-full bg-[#17110C] text-[15px] font-medium leading-[20px] text-white transition-colors duration-200 hover:bg-[#3A2E25] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17110C]"
            >
              Talk to our team
              <Icon
                name="arrow"
                size={18}
                className="transition-transform duration-200 group-hover:translate-x-[3px] motion-reduce:transition-none"
              />
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
