import AskAi from "@/components/redesign/AskAi";
import DesktopScale from "@/components/redesign/DesktopScale";
import FinalCta from "@/components/redesign/FinalCta";
import Footer from "@/components/redesign/Footer";
import Header from "@/components/redesign/Header";
import SmoothScroll from "@/components/redesign/SmoothScroll";
import ContactForm from "./ContactForm";

// Figma: Contact · Desktop (440:6909), 1440×3117; Mobile (1035:24993), 390×3099.
// No lead popup here: it would cover a form that asks for the same details.

const PHONE = (
  <path d="M16.1 13.36L16.56 12.91M18.97 12.59L20.88 13.63M21.42 16.88L20 18.3M18.68 18.97C17.05 19.12 13.06 18.95 8.82 14.73C4.81 10.74 4.09 7.33 4 5.75M10.19 7.48L10.48 7.2M10.63 4.54L9.37 2.86M6.26 2.57L4.69 4.14M10.19 7.48C10.19 7.48 9.11 8.56 12.06 11.5C15.02 14.44 16.1 13.36 16.1 13.36M9.37 2.86C8.61 1.84 7.14 1.71 6.26 2.57M4 5.75C3.97 5.13 4.26 4.57 4.69 4.14M20 18.3C19.64 18.65 19.19 18.92 18.68 18.97M10.48 7.2C11.18 6.49 11.25 5.37 10.63 4.54M20.88 13.63C22.11 14.29 22.38 15.93 21.42 16.88M16.56 12.91C17.19 12.28 18.17 12.15 18.97 12.59" />
);
const PIN = (
  <>
    <path d="M13.46 21.67C12.53 22.11 11.47 22.11 10.54 21.67M4 10.14C4 14.61 6.55 19.81 10.54 21.67M20 10.14C20 14.61 17.45 19.81 13.46 21.67M12 2C16.42 2 20 5.65 20 10.14M12 2C7.58 2 4 5.65 4 10.14" />
    <circle cx="12" cy="10" r="3" />
  </>
);

const map = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const METHODS = [
  { title: "Call us", text: "+1 (614) 502-1440", href: "tel:+16145021440", icon: PHONE },
  {
    title: "United States",
    text: "2020 Brice Road, Suite 180, Reynoldsburg, OH 43068",
    href: map("2020 Brice Road, Suite 180, Reynoldsburg, OH 43068"),
    icon: PIN,
  },
  {
    title: "Nigeria",
    text: "151 Herbert Macaulay Way, Yaba, Lagos",
    href: map("151 Herbert Macaulay Way, Yaba, Lagos, Nigeria"),
    icon: PIN,
  },
];

export default function ContactPage() {
  return (
    <div
      data-redesign
      data-theme="light"
      className="relative bg-white font-geist text-content antialiased"
    >
      <DesktopScale />
      <SmoothScroll />
      <Header transparent dark />
      <section aria-labelledby="contact-heading" className="relative">
        <div className="desk-zoom relative lg:pb-[120px]">
          <div className="relative overflow-hidden bg-[linear-gradient(139deg,#120D0A_14.3%,#2A1A0E_85.7%)] px-[24px] pb-[48px] pt-[40px] lg:h-[680px] lg:bg-[linear-gradient(160.5deg,#120D0A_14.3%,#2A1A0E_85.7%)] lg:p-0">
            <span
              aria-hidden
              className="absolute left-[calc(50%+180px)] top-[-120px] hidden h-[500px] w-[700px] rounded-full bg-[#F99621]/[0.18] blur-[90px] lg:block"
            />
            <span
              aria-hidden
              className="absolute inset-x-0 top-[100px] hidden h-px bg-white/[0.08] lg:block"
            />
            <div className="relative flex flex-col gap-[16px] lg:mx-auto lg:block lg:w-[1440px]">
              <h1
                id="contact-heading"
                className="text-[36px] font-semibold leading-[45px] tracking-[-0.9px] text-white lg:absolute lg:left-[116px] lg:top-[160px] lg:text-[60px] lg:leading-[66px] lg:tracking-[-1.5px]"
              >
                We’d love to hear <span className="block text-[#F99621]">from you.</span>
              </h1>
              <p className="text-[18px] leading-[23px] text-white/60 lg:absolute lg:left-[116px] lg:top-[312px] lg:leading-[28px]">
                A member of our team responds within 24 business hours.
              </p>
              <ul className="flex flex-col gap-[16px] lg:absolute lg:left-[116px] lg:top-[396px] lg:flex-row lg:gap-[24px]">
                {METHODS.map((m) => (
                  <li key={m.title} className="lg:w-[380px]">
                    <a
                      href={m.href}
                      {...(m.icon === PIN && { target: "_blank", rel: "noopener noreferrer" })}
                      className="group flex gap-[14.4px] lg:gap-[16px]"
                    >
                      <span className="flex h-[43.2px] w-[43.2px] shrink-0 items-center justify-center rounded-[12.6px] bg-[#F99621] text-[#1C274C] transition-colors duration-200 group-hover:bg-[#FBAF54] lg:h-[48px] lg:w-[48px] lg:rounded-[14px]">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          aria-hidden
                          className="h-[21.6px] w-[21.6px] lg:h-[24px] lg:w-[24px]"
                        >
                          {m.icon}
                        </svg>
                      </span>
                      <span className="flex flex-col gap-[3.6px] lg:gap-[4px]">
                        <span className="text-[18px] font-semibold leading-[26px] text-white lg:text-[20px] lg:leading-[28px]">
                          {m.title}
                        </span>
                        <span className="text-[12.6px] leading-[18px] text-white/60 transition-colors duration-200 group-hover:text-white lg:w-[316px] lg:text-[14px] lg:leading-[20px]">
                          {m.text}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative flex flex-col gap-[16px] bg-[linear-gradient(180deg,#FFF6EC,#FFE3C2)] px-[24px] py-[48px] lg:mx-auto lg:mt-[-180px] lg:block lg:min-h-[832px] lg:w-[1208px] lg:rounded-[28px] lg:pl-[624px] lg:shadow-[0_24px_60px_rgba(77,38,0,0.12)]">
            <div className="lg:w-[520px]">
              <ContactForm />
            </div>
            <div className="lg:absolute lg:left-[64px] lg:top-[294px] lg:w-[400px]">
              <h2 className="text-[32px] font-semibold leading-[40px] tracking-[-0.64px] text-[#18181B] lg:text-[44px] lg:leading-[50px] lg:tracking-[-0.88px]">
                Get in <span className="text-[#A65A08]">touch</span>
                <br />
                with us today
              </h2>
              <p className="mt-[16px] text-[16px] leading-[20px] text-[#52525B] lg:mt-[20px] lg:leading-[24px]">
                Tell us what you need. We’ll have the right talent matched and ready within 7 days.
              </p>
              <div className="mt-[16px] flex items-center gap-[12px] lg:mt-[32px]">
                <span className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-[#EDFDF4]">
                  <svg
                    width="18"
                    height="14"
                    viewBox="-2 -2 18 14"
                    fill="none"
                    stroke="#0B7F48"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M0 5L5 10L14 0" />
                  </svg>
                </span>
                <div className="flex flex-col gap-[2px]">
                  <span className="text-[14px] font-medium leading-[20px] text-[#18181B]">
                    ISO 27001 &amp; SOC 2 certified
                  </span>
                  <span className="text-[12px] leading-[16px] text-[#52525B]">
                    Your details stay protected.
                  </span>
                </div>
              </div>
              {/* Not in Figma: the form saves what's typed once there's an email (useFormPersist). */}
              <p className="mt-[16px] text-[12px] leading-[16px] text-[#52525B] lg:w-[320px]">
                By entering your details, you agree that we may save your progress and contact you
                about your enquiry.
              </p>
            </div>
          </div>
        </div>
      </section>
      <FinalCta />
      <Footer />
      <AskAi />
    </div>
  );
}
