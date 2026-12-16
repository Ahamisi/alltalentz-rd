import type { ComponentType, SVGProps } from "react";
import type { HeroContent } from "./IndustryHero";
import type { TestimonialsContent } from "./IndustryTestimonials";

// One industry page (Healthcare, Tech, Finance, Construction & Restoration, Legal, Pest Control).
// The six Figma pages share every section and widget; only this content changes between them.

export type Icon = ComponentType<SVGProps<SVGSVGElement>>;
export type Link = { label: string; href: string };

/** Dark role card: a glass panel of work items, each resolving to a status pill. */
export type StatusPanelContent = {
  title: string;
  body: string;
  rows: readonly { label: string; status: string; tone: "orange" | "green" }[];
};

/** Light role card: a white tracker whose stages tick off, plus a floating icon. */
export type TrackerContent = {
  title: string;
  body: string;
  head: string;
  stages: readonly string[];
  /** How many stages Figma shows as done. */
  done: number;
  floatIcon: Icon;
};

/** Team role card: the photo collage (nine people, Figma's fixed positions). */
export type TeamContent = {
  title: string;
  body: string;
  people: readonly [string, string, string, string, string, string, string, string, string];
};

export type RolesContent = {
  title: readonly [string, string];
  cta: Link;
  /** Seven icons on the orange card. */
  icons: readonly Icon[];
  status: StatusPanelContent;
  tracker: TrackerContent;
  team: TeamContent;
};

export type ChipTone = "green" | "red" | "amber";

/** First "Why it matters" card: a tilted window of rows, one flagged in red. */
export type WindowCardContent = {
  stat: string;
  title: string;
  filter: string;
  rows: readonly { label: string; detail: string; chip: string; tone: ChipTone; flagged?: boolean }[];
};

/** Second "Why it matters" card: icon orbs around a rising chart. */
export type ChartCardContent = {
  stat: string;
  /** Six icons for the orbs (left column top/bottom, left middle, right column top/middle/bottom). */
  orbs: readonly [Icon, Icon, Icon, Icon, Icon, Icon];
  title: string;
  chip: string;
  value: string;
  tag: string;
};

export type IndustryContent = {
  hero: HeroContent;
  roles: RolesContent;
  why: { window: WindowCardContent; chart: ChartCardContent };
  brings: { certified: string; costLabel: string };
  testimonials: TestimonialsContent;
};
