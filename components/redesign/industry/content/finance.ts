import { ROUTES } from "@/lib/redesign/routes";
import type { Review } from "../IndustryTestimonials";
import { BillList, Calculator, Card, Dollar, GraphUp, PieChart, Wallet } from "../solar";
import type { IndustryContent } from "../types";

// Figma: Finance · Desktop (288:16964) 1440×5745, Mobile (1031:25946) 390×7512.5.

// Placeholder quotes as in Figma, to be replaced with real client reviews.
const review = (avatar: string, about: string): Review => ({
  avatar,
  quote: `“[Client quote about ${about}.]”`,
  name: "[Client name]",
  role: "[Role], [Company]",
});

const CTA = { label: "Get Finance Talent", href: ROUTES.getTalentz };

export const finance: IndustryContent = {
  hero: {
    heading: ["Trained finance", "professionals.", "In under 48 hours."],
    underline: { left: 293, top: 168, width: 200 },
    sub: "Clean books. Healthy cash flow. Lower costs.",
    cta: CTA,
    avatars: ["56fa564df7", "8cfc7c869f", "cad6fa652f", "70c2d02f80"],
    stat: { value: "48 h", label: "to your first vetted shortlist" },
    photos: {
      topLeft: "/redesign/finance/review.webp",
      bottomLeft: "/redesign/finance/bookkeeper.webp",
      tall: "/redesign/finance/team.webp",
      alt: ["Two finance professionals reviewing work at a laptop", "Bookkeeper going through paperwork at his desk", "Finance team looking at a tablet together"],
    },
    cards: {
      shortlist: { label: "Shortlist in", value: "48 hours" },
      savings: { title: "Cost savings", value: "Up to 75%", note: "vs a local hire" },
      badge: ["Bookkeeping, AR/AP and", "analyst specialists"],
      pill: "Ready in under 48 hours",
    },
    // Mobile shows the group at 336.9 wide with the two big numbers at three quarters size.
    art: { width: 695.9, height: 629.5, mobileWidth: 336.9 },
    mobileTweaks: { shortlistPx: 10.2, savingsPx: 8.7, shortlistTop: 29.6 },
  },
  roles: {
    title: ["Roles We Place", "in Finance"],
    cta: CTA,
    icons: [Wallet, Calculator, BillList, Card, Dollar, PieChart, GraphUp],
    status: {
      title: "Bookkeeper",
      body: "Keeps your records clean and audit-ready.",
      rows: [
        { label: "Bank reconciliation", status: "Done", tone: "green" },
        { label: "Month-end close", status: "In progress", tone: "orange" },
        { label: "Audit prep", status: "Ready", tone: "green" },
      ],
    },
    tracker: {
      title: "AR/AP Specialist",
      body: "Oversees billing cycles and reduces denial rates.",
      head: "Invoice cycle",
      stages: ["Invoices sent", "Payments received", "Vendor bills", "Collections follow-up"],
      done: 2,
      floatIcon: Calculator,
    },
    team: {
      title: "Financial Analyst",
      body: "Delivers reporting to support better decisions.",
      people: ["b55bab7bb5", "3c041ecf06", "88d94bdc63", "9d4130ed81", "ec37b7b337", "803e3d9f18", "d4a3518137", "2249672ede", "5ead287204"],
    },
  },
  why: {
    window: {
      stat: "AR backlogs cost US businesses billions yearly.",
      title: "Accounts receivable aging",
      filter: "This quarter",
      rows: [
        { label: "Invoice #2041", detail: "30 days", chip: "Overdue", tone: "amber" },
        { label: "Invoice #2045", detail: "60 days", chip: "At risk", tone: "red", flagged: true },
        { label: "Invoice #2050", detail: "90+ days", chip: "Write-off risk", tone: "red", flagged: true },
        { label: "Invoice #2052", detail: "Current", chip: "Paid", tone: "green" },
      ],
    },
    chart: {
      stat: "Finance roles see high annual staff turnover.",
      orbs: [Wallet, Calculator, BillList, Card, Dollar, PieChart],
      title: "Finance staff turnover",
      chip: "12 months",
      value: "High",
      tag: "Annual turnover",
    },
  },
  brings: { certified: "Verified · ISO 27001 & SOC 2", costLabel: "Cost-efficient" },
  testimonials: {
    heading: ["Finance teams that", "chose vetted talent."],
    proof: { avatars: ["88d94bdc63", "6703fdde77", "2249672ede", "b279f7a4c0"], text: "Growing teams across the U.S." },
    video: { src: "/redesign/finance/video.webp", alt: "Finance client video testimonial" },
    rows: [
      [
        review("88d94bdc63", "clean, audit-ready books"),
        review("6703fdde77", "clearing an AR backlog"),
        review("2249672ede", "savings versus a local accountant"),
        review("b279f7a4c0", "how fast the bookkeeper was ready"),
        review("803e3d9f18", "accurate month-end close"),
      ],
      [
        review("5ead287204", "healthier cash flow"),
        review("d4a3518137", "fitting into our finance stack"),
        review("c0c16e09fd", "responsiveness and communication"),
        review("c355402c36", "clear, timely reporting"),
        review("ec37b7b337", "scaling the finance team"),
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
