"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ROUTES } from "@/lib/redesign/routes";

// Figma: Header (196:202) + Nav/Menu (682:22403). Dropdowns open on hover with a
// 250ms ease-out smart-animate, which reads as a fade.
const FADE = { duration: 0.25, ease: [0, 0, 0.58, 1] as const };

type MenuKey = "hire" | "company" | "resources";

const HIRE_LEFT = [
  { label: "Tech", href: ROUTES.tech, icon: "tech" },
  { label: "Healthcare", href: ROUTES.healthcare, icon: "healthcare" },
  { label: "Finance", href: ROUTES.finance, icon: "finance" },
];
const HIRE_RIGHT = [
  { label: "Construction", href: ROUTES.construction, icon: "construction" },
  { label: "Legal", href: ROUTES.legal, icon: "legal" },
  { label: "Pest Control", href: ROUTES.pestControl, icon: "pest-control" },
];
const COMPANY = [
  { label: "About us", href: ROUTES.company },
  { label: "Our Global Talentz", href: ROUTES.globalTalentz },
  { label: "Success Stories", href: ROUTES.successStories },
  { label: "Contact Us", href: ROUTES.contact },
];
const RESOURCES = [
  { label: "Blogs", href: ROUTES.blog },
  { label: "FAQs", href: ROUTES.faq },
];

const navText = "whitespace-nowrap font-poppins text-[16px] leading-[30px] tracking-[-0.06em] text-[#18181B]";
const itemText = "font-poppins text-[14px] leading-[30px] tracking-[-0.06em] text-[#121212]";
const pill =
  "flex h-[30px] items-center gap-[10px] whitespace-nowrap rounded-[8px] bg-white/65 px-[12px] transition-colors hover:bg-white";

function Chevron() {
  return <Image src="/redesign/icons/chevron-double.svg" alt="" width={12} height={12} unoptimized />;
}

function Dropdown({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    // pt-[26px] is the Figma hover zone between the menu label and the panel.
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={FADE}
      className="absolute left-[-16px] top-full z-50 w-max pt-[26px]"
    >
      <div
        className={`rounded-[16px] border-[1.5px] border-white/85 bg-white/50 px-[16px] py-[14px] shadow-[0_16px_40px_rgba(107,61,13,0.12)] backdrop-blur-[14px] ${className}`}
      >
        {children}
      </div>
    </motion.div>
  );
}

function MenuItem({
  id,
  label,
  href,
  open,
  setOpen,
  children,
}: {
  id: MenuKey;
  label: string;
  href: string;
  open: MenuKey | null;
  setOpen: (k: MenuKey | null) => void;
  children: React.ReactNode;
}) {
  const isOpen = open === id;
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(id)}
      onMouseLeave={() => setOpen(null)}
      onFocus={() => setOpen(id)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null);
      }}
      onKeyDown={(e) => e.key === "Escape" && setOpen(null)}
    >
      <Link href={href} className={`flex items-center gap-[2px] ${navText}`} aria-expanded={isOpen}>
        {label}
        <Chevron />
      </Link>
      <AnimatePresence>{isOpen && children}</AnimatePresence>
    </div>
  );
}

// transparent: the desktop bar sits over the page's hero image (Hire Talentz), as in Figma.
// dark: light wordmark and white top-level links for dark heroes (Our Solutions). Figma keeps the
// dark-on-dark header there, which is unreadable; dropdowns keep their light panels.
export default function Header({ transparent = false, dark = false }: { transparent?: boolean; dark?: boolean }) {
  const [open, setOpen] = useState<MenuKey | null>(null);

  return (
    <>
    <MobileHeader />
    <header
      className={`desk-zoom z-40 hidden lg:block ${transparent ? "absolute inset-x-0 top-0 bg-transparent" : "relative bg-white"} ${dark ? "[&_nav>a]:text-white [&_nav>div>a]:text-white [&_nav>div>a>img]:invert" : ""}`}
    >
      <div className="mx-auto flex h-[100px] max-w-[1440px] items-center justify-between gap-[24px] px-[116px]">
        <Link href={ROUTES.home} aria-label="All Talentz home" className="shrink-0">
          <Image src={dark ? "/redesign/icons/logo-light.svg" : "/redesign/icons/logo.svg"} alt="All Talentz" width={149} height={39} priority unoptimized />
        </Link>

        <nav aria-label="Main" className="flex items-center gap-[34px]">
          <MenuItem id="hire" label="Hire Talentz" href={ROUTES.hireTalentz} open={open} setOpen={setOpen}>
            <Dropdown className="flex gap-[20px]">
              <ul className="flex flex-col gap-[10px]">
                {HIRE_LEFT.map((i) => (
                  <HireLink key={i.label} {...i} />
                ))}
              </ul>
              <span aria-hidden className="w-[0.5px] self-stretch bg-[#B6B6B6]" />
              <ul className="flex flex-col gap-[10px]">
                {HIRE_RIGHT.map((i) => (
                  <HireLink key={i.label} {...i} />
                ))}
              </ul>
            </Dropdown>
          </MenuItem>

          <MenuItem id="company" label="Company" href={ROUTES.company} open={open} setOpen={setOpen}>
            <Dropdown>
              <ul className="flex flex-col gap-[10px]">
                {COMPANY.map((i) => (
                  <li key={i.label} className="flex">
                    <Link href={i.href} className={`${pill} ${itemText}`}>
                      {i.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Dropdown>
          </MenuItem>

          <Link href={ROUTES.ourSolutions} className={navText}>
            Our Solutions
          </Link>
          <Link href={ROUTES.agency} className={navText}>
            Agency
          </Link>
          <Link href={ROUTES.pricing} className={navText}>
            Pricing Model
          </Link>

          <MenuItem id="resources" label="Resources" href={ROUTES.resources} open={open} setOpen={setOpen}>
            <Dropdown>
              <ul className="flex flex-col gap-[10px]">
                {RESOURCES.map((i) => (
                  <li key={i.label} className="flex">
                    <Link href={i.href} className={`${pill} ${itemText}`}>
                      {i.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Dropdown>
          </MenuItem>
        </nav>

        <Link
          href={ROUTES.getTalentz}
          className="flex h-[60px] w-[216px] shrink-0 items-center justify-center rounded-full bg-brand-500 font-montserrat text-[16px] leading-[19.5px] text-white transition-colors hover:bg-brand-600"
        >
          Hire Talentz
        </Link>
      </div>
    </header>
    </>
  );
}

// Figma: Mobile · Header (1021:22916). 64px bar; the menu drops down as a sheet with rounded
// bottom corners, 200ms dissolve. The Appearance row (theme switch) is left out while the
// theme switch is hidden.
const M_GROUPS: { label: string; href: string; sub?: { label: string; href: string }[] }[] = [
  {
    label: "Hire Talentz",
    href: ROUTES.hireTalentz,
    sub: [
      { label: "Healthcare", href: ROUTES.healthcare },
      { label: "Tech", href: ROUTES.tech },
      { label: "Finance", href: ROUTES.finance },
      { label: "Construction", href: ROUTES.construction },
      { label: "Legal", href: ROUTES.legal },
      { label: "Pest Control", href: ROUTES.pestControl },
    ],
  },
  {
    label: "Company",
    href: ROUTES.company,
    sub: [
      { label: "About us", href: ROUTES.company },
      { label: "Our Global Talentz", href: ROUTES.globalTalentz },
      { label: "Success Stories", href: ROUTES.successStories },
      { label: "Contact", href: ROUTES.contact },
    ],
  },
  { label: "Our Solutions", href: ROUTES.ourSolutions },
  { label: "Agency", href: ROUTES.agency },
  { label: "Pricing Model", href: ROUTES.pricing },
  {
    label: "Resources",
    href: ROUTES.resources,
    sub: [
      { label: "Blog", href: ROUTES.blog },
      { label: "FAQ", href: ROUTES.faq },
    ],
  },
];

function MobileHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      document.documentElement.style.overflow = overflow;
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 lg:hidden">
      <div className="relative z-20 flex h-[64px] items-center justify-between bg-white py-[12px] pl-[20px] pr-[16px] shadow-[inset_0_-1px_0_#F4F4F5]">
        <Link href={ROUTES.home} aria-label="All Talentz home" onClick={close}>
          <Image src="/redesign/icons/logo.svg" alt="All Talentz" width={122} height={32} priority unoptimized />
        </Link>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#FAFAFA] text-[#18181B]"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
            {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3.5 6h13M3.5 10h13M3.5 14h13" />}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="scrim"
              aria-hidden
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 top-[64px] z-0 bg-black/10"
            />
            <motion.nav
              key="menu"
              id="mobile-menu"
              aria-label="Main"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-x-0 top-[64px] z-10 max-h-[calc(100dvh-64px)] overflow-y-auto rounded-b-[24px] bg-white px-[20px] pb-[24px] pt-[8px] shadow-[0_16px_40px_rgba(0,0,0,0.18)]"
            >
              <ul className="flex flex-col gap-[4px]">
                {M_GROUPS.map((g) => (
                  <li key={g.label} className="flex flex-col gap-[8px] py-[12px] shadow-[inset_0_-1px_0_#F4F4F5]">
                    <Link href={g.href} onClick={close} className="flex items-center justify-between text-[16px] font-semibold leading-[24px] text-[#18181B]">
                      {g.label}
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#A1A1AA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="M7 4.5l4.5 4.5L7 13.5" />
                      </svg>
                    </Link>
                    {g.sub && (
                      <div className="flex flex-wrap gap-[8px]">
                        {g.sub.map((l) => (
                          <Link
                            key={l.label}
                            href={l.href}
                            onClick={close}
                            className="rounded-full bg-[#FAFAFA] px-[14px] py-[8px] text-[14px] font-medium leading-[20px] text-[#52525B] transition-colors hover:bg-[#F4F4F5]"
                          >
                            {l.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
              <Link
                href={ROUTES.getTalentz}
                onClick={close}
                className="mt-[20px] flex h-[52px] items-center justify-center gap-[8px] rounded-full bg-[#F99621] text-[16px] font-medium leading-[24px] text-[#09090B]"
              >
                Hire Talentz
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M3.5 9h11M10 4.5L14.5 9 10 13.5" />
                </svg>
              </Link>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

function HireLink({ label, href, icon }: { label: string; href: string; icon: string }) {
  return (
    <li className="flex">
      <Link href={href} className={`${pill} ${itemText}`}>
        <Image
          src={`/redesign/icons3d/${icon}.webp`}
          alt=""
          width={28}
          height={28}
          className="rounded-[8px]"
        />
        {label}
      </Link>
    </li>
  );
}
