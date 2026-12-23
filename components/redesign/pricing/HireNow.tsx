"use client";

import Link from "next/link";
import { saveHiringBrief } from "@/lib/redesign/hiringBrief";
import { ROUTES } from "@/lib/redesign/routes";
import Icon from "../Icon";

// Opens the request form with this role already filled in.
export default function HireNow({ role }: { role: string }) {
  return (
    <Link
      href={ROUTES.getTalentz}
      onClick={() => saveHiringBrief({ roles: role })}
      aria-label={`Hire Now: ${role}`}
      className="group mt-auto flex h-[48px] items-center justify-center gap-[8px] rounded-full bg-[#17110C] text-[15px] font-medium leading-[20px] text-white transition-colors duration-200 hover:bg-[#3A2E25] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A65A08]"
    >
      Hire Now
      <Icon
        name="arrow"
        size={18}
        className="transition-transform duration-200 group-hover:translate-x-[3px] motion-reduce:transition-none"
      />
    </Link>
  );
}
