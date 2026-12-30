import { ROUTES } from "@/lib/redesign/routes";
import type { Review } from "../IndustryTestimonials";
import { Calendar, Clipboard, DocumentText, Folder, Microphone, Notebook, Pen } from "../solar";
import type { IndustryContent } from "../types";

// Figma: Legal · Desktop (293:2072) 1440×5745, Mobile (1032:25058) 390×7528.5.

// Placeholder quotes as in Figma, to be replaced with real client reviews.
const review = (avatar: string, about: string): Review => ({
  avatar,
  quote: `“[Client quote about ${about}.]”`,
  name: "[Client name]",
  role: "[Role], [Company]",
});

const CTA = { label: "Get Legal Talent", href: ROUTES.getTalentz };

export const legal: IndustryContent = {
  hero: {
    heading: ["Vetted legal support", "professionals.", "In under 48 hours."],
    underline: { left: 276, top: 168, width: 334 },
    sub: "Cut costs. Maintain compliance. Meet every deadline.",
    cta: CTA,
    avatars: ["56fa564df7", "d9eede178a", "1866735bc3", "8210f01ac9"],
    stat: { value: "48 h", label: "to your first vetted shortlist" },
    photos: {
      topLeft: "/redesign/legal/paralegal.webp",
      bottomLeft: "/redesign/legal/transcriptionist.webp",
      tall: "/redesign/legal/team.webp",
      alt: ["Paralegal and attorney reviewing documents", "Legal professional talking through a case at a table", "Three legal professionals standing together"],
    },
    cards: {
      shortlist: { label: "Shortlist in", value: "48 hours" },
      savings: { title: "Cost savings", value: "Up to 75%", note: "vs a local hire" },
      badge: ["Paralegal, legal VA and", "transcription specialists"],
      pill: "Ready in under 48 hours",
    },
    // Mobile shows the group at 348 wide (half size), a little past the 342 column as in Figma.
    art: { width: 695.9, height: 629.5, mobileWidth: 348 },
  },
  roles: {
    title: ["Roles We Place", "in Legal"],
    cta: CTA,
    icons: [DocumentText, Folder, Calendar, Microphone, Clipboard, Notebook, Pen],
    status: {
      title: "Paralegal",
      body: "Supports case prep, legal research, and documentation.",
      rows: [
        { label: "Case #2291 brief", status: "Drafted", tone: "green" },
        { label: "Discovery docs", status: "In review", tone: "orange" },
        { label: "Filing deadline", status: "On track", tone: "green" },
      ],
    },
    tracker: {
      title: "Legal Virtual Assistant",
      body: "Handles scheduling so attorneys can focus on billable work.",
      head: "Attorney calendar",
      stages: ["Client intake", "Court dates", "Deposition prep", "Billing entries"],
      done: 2,
      floatIcon: Folder,
    },
    team: {
      title: "Transcriptionist",
      body: "Delivers accurate, confidential transcription of proceedings.",
      people: ["5faf88c663", "d861c6f5df", "88d94bdc63", "9cfa101922", "ec37b7b337", "803e3d9f18", "d4a3518137", "2249672ede", "5ead287204"],
    },
  },
  why: {
    window: {
      stat: "Paralegal costs are rising fast in US firms.",
      title: "Paralegal costs",
      filter: "US firms",
      rows: [
        { label: "In-house paralegal", detail: "Salary + benefits", chip: "Rising", tone: "red", flagged: true },
        { label: "Contract paralegal", detail: "Agency rate", chip: "High", tone: "amber" },
        { label: "All Talentz paralegal", detail: "Same role", chip: "Up to 75% less", tone: "green" },
        { label: "Time to shortlist", detail: "All Talentz", chip: "48 hours", tone: "green" },
      ],
    },
    chart: {
      stat: "Document backlogs cause most missed deadlines.",
      orbs: [DocumentText, Folder, Calendar, Microphone, Clipboard, Notebook],
      title: "Document backlog",
      chip: "12 months",
      value: "Growing",
      tag: "Missed deadlines",
    },
  },
  brings: { certified: "Verified · ISO 27001 & SOC 2", costLabel: "Cost-efficient" },
  testimonials: {
    heading: ["Legal teams that", "chose vetted talent."],
    proof: { avatars: ["88d94bdc63", "6703fdde77", "2249672ede", "b279f7a4c0"], text: "Growing teams across the U.S." },
    video: { src: "/redesign/legal/video.webp", alt: "Legal client video testimonial" },
    rows: [
      [
        review("88d94bdc63", "meeting every filing deadline"),
        review("6703fdde77", "clearing a document backlog"),
        review("2249672ede", "savings versus an in-house paralegal"),
        review("b279f7a4c0", "how fast the paralegal was ready"),
        review("803e3d9f18", "accurate legal research"),
      ],
      [
        review("5ead287204", "confidential transcription"),
        review("d4a3518137", "fitting into our case software"),
        review("c0c16e09fd", "responsiveness and communication"),
        review("c355402c36", "organized case files"),
        review("ec37b7b337", "freeing attorneys for billable work"),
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
