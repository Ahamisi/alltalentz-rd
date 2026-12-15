"use client";

import { usePathname } from "next/navigation";
import SocialMedia from "@/components/SocialMedia";
import WelcomeLeadModal from "@/components/shared/WelcomeLeadModal";
import { isRedesignedPath } from "@/lib/redesign/routes";

/** Old site-wide floating widgets. Hidden on pages already rebuilt in the 2026 design. */
export function LegacySocialMedia() {
  return isRedesignedPath(usePathname()) ? null : <SocialMedia />;
}

export function LegacyWelcomeLeadModal() {
  return isRedesignedPath(usePathname()) ? null : <WelcomeLeadModal />;
}
