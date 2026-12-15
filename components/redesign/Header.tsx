"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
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

export default function Header() {
  const [open, setOpen] = useState<MenuKey | null>(null);

  return (
    <header className="relative z-40 bg-white">
      <div className="mx-auto flex h-[100px] max-w-[1440px] items-center justify-between gap-[24px] px-6 xl:px-[116px]">
        <Link href={ROUTES.home} aria-label="All Talentz home" className="shrink-0">
          <Image src="/redesign/icons/logo.svg" alt="All Talentz" width={149} height={39} priority unoptimized />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-[20px] lg:flex xl:gap-[34px]">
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
