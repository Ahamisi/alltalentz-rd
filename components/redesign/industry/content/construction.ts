import { ROUTES } from "@/lib/redesign/routes";
import type { Review } from "../IndustryTestimonials";
import { BillList, Buildings, Calendar, Clipboard, DocumentPlain, Home, Ruler } from "../solar";
import type { IndustryContent } from "../types";

// Figma: Construction & Restoration · Desktop (293:6) 1440×5745, Mobile (1032:23807) 390×7595.5.

// Placeholder quotes as in Figma, to be replaced with real client reviews.
const review = (avatar: string, about: string): Review => ({
  avatar,
  quote: `“[Client quote about ${about}.]”`,
  name: "[Client name]",
  role: "[Role], [Company]",
});

const CTA = { label: "Get Construction Talent", href: ROUTES.getTalentz };

export const construction: IndustryContent = {
  hero: {
    heading: ["ATRA-certified", "construction support.", "In under 48 hours."],
    underline: { left: 116, top: 230, width: 323 },
    sub: "Keep your bids moving. Keep your back office lean.",
    cta: CTA,
    avatars: ["56fa564df7", "c39e8e0c17", "4e2f7b756a", "a349ec5a4d"],
    stat: { value: "48 h", label: "to your first vetted shortlist" },
    photos: {
      topLeft: "/redesign/construction/estimating.webp",
      bottomLeft: "/redesign/construction/admin.webp",
      tall: "/redesign/construction/site.webp",
      alt: ["Site crew in hard hats reviewing plans", "Two construction professionals holding a blueprint", "Project lead in a hard hat reading plans"],
    },
    cards: {
      shortlist: { label: "Shortlist in", value: "48 hours" },
      savings: { title: "Cost savings", value: "Up to 75%", note: "vs a local hire" },
      badge: ["Estimators, project admin", "and AR specialists"],
      pill: "Ready in under 48 hours",
    },
    art: { width: 695.9, height: 629.5 },
  },
  roles: {
    title: ["Roles We Place", "in Construction"],
    cta: CTA,
    icons: [Buildings, Home, Ruler, Calendar, BillList, Clipboard, DocumentPlain],
    status: {
      title: "Estimator",
      body: "Produces accurate estimates to win more bids.",
      rows: [
        { label: "Bid #118 estimate", status: "Submitted", tone: "green" },
        { label: "Bid #121 estimate", status: "In review", tone: "orange" },
        { label: "Change order #7", status: "Approved", tone: "green" },
      ],
    },
    tracker: {
      title: "Project Administrator",
      body: "Handles docs and scheduling for your site team.",
      head: "Project docs",
      stages: ["Permits filed", "Site schedule", "RFIs logged", "Closeout docs"],
      done: 2,
      floatIcon: Home,
    },
    team: {
      title: "AR Specialist",
      body: "Manages invoicing to protect project cash flow.",
      people: ["13ed8ee28c", "6de6e2be20", "88d94bdc63", "c448bdb93b", "ec37b7b337", "803e3d9f18", "d4a3518137", "2249672ede", "5ead287204"],
    },
  },
  why: {
    window: {
      stat: "Estimating delays costs firms bids they can't recover.",
      title: "Bid pipeline",
      filter: "This month",
      rows: [
        { label: "Bid #118", detail: "Due today", chip: "Estimate late", tone: "red", flagged: true },
        { label: "Bid #121", detail: "Due in 2 days", chip: "In progress", tone: "amber" },
        { label: "Bid #124", detail: "Due in 5 days", chip: "On track", tone: "green" },
        { label: "Bid #109", detail: "Closed", chip: "Lost to delay", tone: "red", flagged: true },
      ],
    },
    chart: {
      stat: "Admin overload is a top cause of project delays.",
      orbs: [Buildings, Home, Ruler, Calendar, BillList, Clipboard],
      title: "Project delays",
      chip: "12 months",
      value: "Rising",
      tag: "Top cause: admin",
    },
  },
  brings: { certified: "Verified · ISO 27001 & SOC 2", costLabel: "Cost-efficient" },
  testimonials: {
    heading: ["Construction teams that", "chose vetted talent."],
    proof: { avatars: ["88d94bdc63", "6703fdde77", "2249672ede", "b279f7a4c0"], text: "Growing teams across the U.S." },
    video: { src: "/redesign/construction/video.webp", alt: "Construction client video testimonial" },
    rows: [
      [
        review("88d94bdc63", "winning more bids"),
        review("6703fdde77", "clearing an estimating backlog"),
        review("2249672ede", "savings versus a local estimator"),
        review("b279f7a4c0", "how fast the estimator was ready"),
        review("803e3d9f18", "accurate Xactimate estimates"),
      ],
      [
        review("5ead287204", "healthier project cash flow"),
        review("d4a3518137", "fitting into our project tools"),
        review("c0c16e09fd", "responsiveness and communication"),
        review("c355402c36", "organized site documents"),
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
