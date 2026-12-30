import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/redesign/routes";

// Figma: Footer (252:2321). 1440×856 at desktop. Static in the prototype (links only).
// Link targets follow the prototype's navigation where a page exists; see docs/redesign-2026.md.

type FooterLink = { label: string; href: string; external?: boolean };

const COLUMNS: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "Businesses",
    links: [
      { label: "Industries", href: ROUTES.hireTalentz },
      { label: "How it works", href: ROUTES.ourSolutions },
      { label: "Pricing", href: ROUTES.pricing },
      { label: "Customer stories", href: ROUTES.successStories },
      { label: "Book a call", href: ROUTES.contact },
    ],
  },
  {
    heading: "Talent",
    links: [
      { label: "Open roles", href: ROUTES.internship },
      { label: "Join the watchlist", href: ROUTES.watchlist },
      { label: "Internship", href: ROUTES.internship },
      { label: "Development programme", href: ROUTES.pdp },
      { label: "Academy ↗", href: ROUTES.academy },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: ROUTES.company },
      { label: "Careers", href: ROUTES.internship },
      { label: "Contact", href: ROUTES.contact },
      { label: "Blog", href: ROUTES.blog },
      { label: "FAQs", href: ROUTES.faq },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: ROUTES.privacy },
      { label: "Terms & Conditions", href: ROUTES.privacy },
      { label: "Cookie policy", href: ROUTES.privacy },
      { label: "Security", href: ROUTES.privacy },
    ],
  },
];

const tileCls =
  "flex h-[36px] w-[36px] items-center justify-center rounded-[8px] bg-white/60 text-[#18181B] shadow-[inset_0_0_0_1px_#E4E4E7] transition-colors duration-200 hover:bg-white";

export const SOCIAL = [
  {
    label: "All Talentz on X",
    href: "https://twitter.com/AllTalentz",
    icon: (
      <svg width="12" height="13" viewBox="0 0 12 13" fill="none" aria-hidden>
        <path d="M0.8 0.8L11.2 12.2M11.2 0.8L0.8 12.2" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    label: "All Talentz on Instagram",
    href: "https://instagram.com/all_talentz",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
        <rect x="0.75" y="0.75" width="14.5" height="14.5" rx="4.25" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="7.5" cy="8.5" r="2.75" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="13" cy="4" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "All Talentz on LinkedIn",
    href: "https://www.linkedin.com/company/all-talentz/",
    icon: <span className="text-[15px] font-bold leading-[19.5px]">in</span>,
  },
  {
    label: "All Talentz on Facebook",
    href: "https://www.facebook.com/Alltalentz",
    icon: <span className="text-[15px] font-bold leading-[19.5px]">f</span>,
  },
];

const CERTS = [
  { src: "/redesign/footer/iso-27001.webp", alt: "ISO 27001 certified", w: 72, h: 72 },
  { src: "/redesign/footer/aicpa-soc.webp", alt: "AICPA SOC", w: 60, h: 60 },
  { src: "/redesign/footer/gptw.webp", alt: "Great Place to Work certified", w: 42, h: 60 },
  { src: "/redesign/footer/hipaa.webp", alt: "HIPAA compliant", w: 100, h: 56 },
];

const MOBILE_CERTS = [
  { src: "/redesign/footer/iso-27001.webp", alt: "ISO 27001 certified", w: 61, h: 61 },
  { src: "/redesign/footer/aicpa-soc.webp", alt: "AICPA SOC", w: 51, h: 51 },
  { src: "/redesign/footer/gptw.webp", alt: "Great Place to Work certified", w: 36, h: 51 },
  { src: "/redesign/footer/hipaa.webp", alt: "HIPAA compliant", w: 85, h: 48 },
];

// Figma: Mobile · Footer (1027:23247). 390×1177.
function MobileFooter() {
  return (
    <div className="relative flex flex-col gap-[28px] px-[24px] pt-[48px] lg:hidden">
      <div className="flex flex-col gap-[16px]">
        <Link href={ROUTES.home} aria-label="All Talentz home" className="self-start">
          <Image src="/redesign/icons/logo.svg" alt="All Talentz" width={149} height={39} unoptimized />
        </Link>
        <p className="text-[16px] leading-[24px] text-[#52525B]">Pre-vetted remote talent from Africa, for US businesses.</p>
        <div className="flex gap-[10px]">
          {SOCIAL.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className={tileCls}>
              {s.icon}
            </a>
          ))}
        </div>
        <form action="https://blog.alltalentz.com/subscribe" method="get" target="_blank" className="flex items-center gap-[8px]">
          <input
            type="email"
            name="email"
            required
            aria-label="Email for news"
            placeholder="Email for news"
            className="h-[48px] min-w-0 flex-1 rounded-full bg-white px-[16px] text-[14px] leading-[20px] text-[#18181B] shadow-[inset_0_0_0_1px_#71717A] outline-none placeholder:text-[#71717A] focus:shadow-[inset_0_0_0_1.5px_#E07E0B]"
          />
          <button
            type="submit"
            className="h-[46px] w-[102px] shrink-0 rounded-full bg-[#F99621] text-[14px] font-medium leading-[20px] text-[#09090B]"
          >
            Subscribe
          </button>
        </form>
      </div>

      <nav aria-label="Footer" className="grid grid-cols-2 gap-x-[16px] gap-y-[28px]">
        {COLUMNS.map((col) => (
          <div key={col.heading} className="flex flex-col gap-[12px]">
            <h2 className="text-[14px] font-medium leading-[20px] text-[#18181B]">{col.heading}</h2>
            {col.links.map((l) => (
              <Link key={l.label} href={l.href} className="self-start text-[14px] leading-[20px] text-[#52525B]">
                {l.label}
              </Link>
            ))}
          </div>
        ))}
      </nav>

      <div className="flex items-center gap-[20px]">
        {MOBILE_CERTS.map((c) => (
          <Image key={c.src} src={c.src} alt={c.alt} width={c.w} height={c.h} />
        ))}
      </div>

      <div className="h-px bg-[#F4F4F5]" />

      <div className="flex flex-col gap-[8px] text-[12px] leading-[16px] text-[#52525B]">
        <p>United States · 2020 Brice Road, Suite 180, Reynoldsburg, OH 43068</p>
        <p>Nigeria · 151 Herbert Macaulay Way, Yaba, Lagos</p>
        <p>© {new Date().getFullYear()} All Talentz LLC</p>
      </div>

      <div className="relative h-[240px]">
        <Image src="/redesign/footer/landscape.webp" alt="" fill sizes="(max-width: 1023px) 100vw, 1px" className="object-cover" />
        <span
          aria-hidden
          className="absolute inset-x-[-24px] top-[-20px] h-[120px]"
          style={{ background: "linear-gradient(180deg, #FFF8EF 0%, rgba(255,248,239,0.92) 74%, rgba(255,248,239,0) 100%)" }}
        />
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#FFF8EF] font-geist">
      <MobileFooter />
    <div className="desk-zoom relative hidden overflow-hidden px-[64px] pb-[420px] pt-[80px] lg:block">
      <Image
        src="/redesign/footer/landscape.webp"
        alt=""
        width={1440}
        height={617}
        sizes="100vw"
        className="absolute left-0 top-[239px] h-[617px] w-full object-cover"
      />
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[605px]"
        style={{ background: "linear-gradient(180deg, #FFF8EF 0%, rgba(255,248,239,0.92) 74%, rgba(255,248,239,0) 100%)" }}
      />

      <div className="relative mx-auto w-[1312px]">
        <div className="flex justify-between">
          <div className="flex w-[320px] flex-col gap-[20px]">
            <Link href={ROUTES.home} aria-label="All Talentz home" className="self-start">
              <Image src="/redesign/icons/logo.svg" alt="All Talentz" width={149} height={39} unoptimized />
            </Link>
            <p className="text-[16px] leading-[24px] text-[#52525B]">
              Pre-vetted remote talent from Africa, for US businesses.
            </p>
            <div className="flex gap-[8px]">
              {SOCIAL.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className={tileCls}>
                  {s.icon}
                </a>
              ))}
            </div>
            {/* The newsletter lives on Substack; the existing site sends subscribers there too. */}
            <form
              action="https://blog.alltalentz.com/subscribe"
              method="get"
              target="_blank"
              className="flex items-start gap-[4px]"
            >
              <input
                type="email"
                name="email"
                required
                aria-label="Email for news"
                placeholder="Email for news"
                className="h-[40px] w-[226px] rounded-[6px] bg-white px-[16px] text-[14px] leading-[20px] text-[#18181B] shadow-[inset_0_0_0_0.5px_#71717A] outline-none placeholder:text-[#71717A] focus:shadow-[inset_0_0_0_1px_#E07E0B]"
              />
              <button
                type="submit"
                className="h-[44px] w-[90px] rounded-full bg-[#F99621] text-[14px] font-medium leading-[20px] text-[#09090B] transition-colors duration-200 hover:bg-[#E07E0B]"
              >
                Subscribe
              </button>
            </form>
            <p className="text-[12px] leading-[16px] text-[#71717A]">By subscribing, you agree to receive our newsletter.</p>
          </div>

          <nav aria-label="Footer" className="flex gap-[72px]">
            {COLUMNS.map((col) => (
              <div key={col.heading} className="flex flex-col gap-[16px]">
                <h2 className="mb-[20px] text-[14px] font-medium leading-[20px] text-[#18181B]">{col.heading}</h2>
                {col.links.map((l) => (
                  <Link
                    key={l.label}
                    href={l.href}
                    className="text-[14px] leading-[20px] text-[#52525B] transition-colors duration-200 hover:text-[#18181B]"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        </div>

        <div className="absolute right-0 top-[236px] flex items-center gap-[28px]">
          {CERTS.map((c) => (
            <Image key={c.src} src={c.src} alt={c.alt} width={c.w} height={c.h} />
          ))}
        </div>

        <div className="mt-[56px] h-px bg-[#E4E4E7]" />
        <div className="mt-[20px] flex items-center justify-between text-[12px] leading-[16px] text-[#52525B]">
          <span>© {new Date().getFullYear()} All Talentz LLC</span>
          <div className="flex gap-[32px]">
            <span className="flex gap-[6px]">
              <span className="font-medium text-[#18181B]">United States</span>
              2020 Brice Road, Suite 180, Reynoldsburg, OH 43068
            </span>
            <span className="flex gap-[6px]">
              <span className="font-medium text-[#18181B]">Nigeria</span>
              151 Herbert Macaulay Way, Yaba, Lagos
            </span>
          </div>
        </div>
      </div>
    </div>
    </footer>
  );
}
