import { ROUTES } from "@/lib/redesign/routes";
import type { Review } from "../IndustryTestimonials";
import { Bug, Calendar, Clipboard, Home, MapIcon, Phone, UsersGroup } from "../solar";
import type { IndustryContent } from "../types";

// Figma: Pest Control · Desktop (293:3938) 1440×5745, Mobile (1032:26291) 390×7499.5.
// The mobile frame has no hero button (unlike the other five); we keep it, so mobile runs 72px taller.

// Placeholder quotes as in Figma, to be replaced with real client reviews.
const review = (avatar: string, about: string): Review => ({
  avatar,
  quote: `“[Client quote about ${about}.]”`,
  name: "[Client name]",
  role: "[Role], [Company]",
});

const CTA = { label: "Get Pest Control Talent", href: ROUTES.getTalentz };

export const pestControl: IndustryContent = {
  hero: {
    heading: ["Back-office support", "for pest control.", "In under 48 hours."],
    underline: { left: 185, top: 230, width: 307 },
    sub: "Free your field team. Let us handle the admin.",
    cta: CTA,
    avatars: ["56fa564df7", "f04d600126", "fe7e2e3695", "e4c0a07122"],
    stat: { value: "48 h", label: "to your first vetted shortlist" },
    photos: {
      topLeft: "/redesign/pest/scheduling.webp",
      bottomLeft: "/redesign/pest/service.webp",
      tall: "/redesign/pest/team.webp",
      alt: ["Scheduling team talking at their desks", "Customer service agent smiling on a headset call", "Pest control technician in protective gear"],
    },
    cards: {
      shortlist: { label: "Shortlist in", value: "48 hours" },
      savings: { title: "Cost savings", value: "Up to 75%", note: "vs a local hire" },
      badge: ["Admin, scheduling and", "customer service specialists"],
      pill: "Ready in under 48 hours",
    },
    // Mobile shows the group at 348 wide (half size) with the two big numbers at three quarters size.
    art: { width: 695.9, height: 629.5, mobileWidth: 348 },
    mobileTweaks: { shortlistPx: 10.5, savingsPx: 9, shortlistTop: 29.6 },
  },
  roles: {
    title: ["Roles We Place", "in Pest Control"],
    cta: CTA,
    icons: [Bug, MapIcon, Calendar, Phone, Clipboard, UsersGroup, Home],
    status: {
      title: "Admin Support",
      body: "Manages daily operations, paperwork, and back-office tasks",
      rows: [
        { label: "Service reports", status: "Filed", tone: "green" },
        { label: "Invoices", status: "In progress", tone: "orange" },
        { label: "Contract renewals", status: "Sent", tone: "green" },
      ],
    },
    tracker: {
      title: "Scheduling Coordinator",
      body: "Organizes routes and technician calendars for efficiency.",
      head: "Route schedule",
      stages: ["Morning routes", "Afternoon routes", "Reschedules", "Follow-up visits"],
      done: 2,
      floatIcon: MapIcon,
    },
    team: {
      title: "Customer Service Agent",
      body: "Handles inquiries and keeps clients satisfied and retained.",
      people: ["93caf7260f", "28ad234724", "88d94bdc63", "6a7c1a6c72", "ec37b7b337", "803e3d9f18", "d4a3518137", "2249672ede", "5ead287204"],
    },
  },
  why: {
    window: {
      stat: "Technicians lose 30% of time to admin work.",
      title: "Technician week",
      filter: "This week",
      rows: [
        { label: "Field service", detail: "Billable", chip: "70% of time", tone: "green" },
        { label: "Paperwork", detail: "Admin", chip: "Lost time", tone: "red", flagged: true },
        { label: "Scheduling calls", detail: "Admin", chip: "Lost time", tone: "red", flagged: true },
        { label: "With All Talentz", detail: "Admin handled", chip: "Back in field", tone: "green" },
      ],
    },
    chart: {
      stat: "Poor scheduling drives most missed appointments.",
      orbs: [Bug, MapIcon, Calendar, Phone, Clipboard, UsersGroup],
      title: "Missed appointments",
      chip: "12 months",
      value: "Rising",
      tag: "Scheduling gaps",
    },
  },
  brings: { certified: "Verified · ISO 27001 & SOC 2", costLabel: "Cost-efficient" },
  testimonials: {
    heading: ["Pest control teams that", "chose vetted talent."],
    proof: { avatars: ["88d94bdc63", "6703fdde77", "2249672ede", "b279f7a4c0"], text: "Growing teams across the U.S." },
    video: { src: "/redesign/pest/video.webp", alt: "Pest control client video testimonial" },
    rows: [
      [
        review("88d94bdc63", "freeing technicians for field work"),
        review("6703fdde77", "clearing a paperwork backlog"),
        review("2249672ede", "savings versus a local admin hire"),
        review("b279f7a4c0", "how fast the coordinator was ready"),
        review("803e3d9f18", "tighter route scheduling"),
      ],
      [
        review("5ead287204", "fewer missed appointments"),
        review("d4a3518137", "fitting into our field software"),
        review("c0c16e09fd", "responsiveness and communication"),
        review("c355402c36", "happier, retained customers"),
        review("ec37b7b337", "scaling the back office"),
      ],
    ],
    // As in Figma (the same review appears on all five pages that have this card).
    featured: {
      quote:
        "“Ella has been doing fantastic and we are so pleased with her performances. She has been responsive to our request and is supplying quality estimates. We are very pleased with Ella. Thank you!”",
      name: "Robert Jordan",
      place: "Puroclean of Lynwood, Washington, USA",
    },
  },
};
