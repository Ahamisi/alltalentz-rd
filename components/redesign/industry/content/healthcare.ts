import { ROUTES } from "@/lib/redesign/routes";
import type { Review } from "../IndustryTestimonials";
import { BillList, CalendarMark, DocumentMedicine, HeartPulse, Hospital, ShieldPlus, Stethoscope, UsersGroup } from "../solar";
import type { IndustryContent } from "../types";

// Figma: Healthcare · Desktop (255:2420) 1440×5745, Mobile (1031:23445) 390×7412.

// Placeholder quotes as in Figma, to be replaced with real client reviews.
const review = (avatar: string, about: string): Review => ({
  avatar,
  quote: `“[Client quote about ${about}.]”`,
  name: "[Client name]",
  role: "[Role], [Practice]",
});

const CTA = { label: "Get Healthcare Talent", href: ROUTES.getTalentz };

export const healthcare: IndustryContent = {
  hero: {
    heading: ["HIPAA-certified", "medical billing specialists.", "Ready in 7 days."],
    underline: { left: 116, top: 230, width: 363 },
    sub: "Reduce denials. Clear backlogs. Cut costs by up to 75%.",
    cta: CTA,
    avatars: ["56fa564df7", "1362661f47", "0a3317de48", "9a207c9b2c"],
    stat: { value: "48 h", label: "to your first vetted shortlist" },
    photos: {
      topLeft: "/redesign/healthcare/billing.webp",
      bottomLeft: "/redesign/healthcare/rcm.webp",
      tall: "/redesign/healthcare/admin.webp",
      alt: ["Three medical professionals smiling in scrubs", "Specialist on a phone call reviewing paperwork", "Smiling healthcare professional with her arms crossed"],
    },
    cards: {
      shortlist: { label: "Shortlist in", value: "48 hours" },
      savings: { title: "Cost savings", value: "Up to 75%", note: "vs a local hire" },
      badge: ["HIPAA-compliant billing", "and RCM specialists"],
      pill: "Ready in 7 days",
    },
    art: { width: 665, height: 632 },
    mobileTweaks: { shortlistPx: 10, savingsPx: 10, shortlistTop: 29.6 },
  },
  roles: {
    title: ["Roles We Play", "in Healthcare"],
    cta: CTA,
    icons: [Hospital, Stethoscope, DocumentMedicine, CalendarMark, BillList, ShieldPlus, HeartPulse],
    status: {
      title: "Medical Billing Specialist",
      body: "Handles claims, denial management, and AR follow-up.",
      rows: [
        { label: "Claim #4821", status: "Resubmitted", tone: "orange" },
        { label: "Claim #4830", status: "Paid", tone: "green" },
        { label: "Claim #4836", status: "In follow-up", tone: "orange" },
      ],
    },
    tracker: {
      title: "Revenue Cycle Manager",
      body: "Oversees billing cycles and reduces denial rates.",
      head: "Billing cycle",
      stages: ["Charge entry", "Claim submission", "Payment posting", "Denial review"],
      done: 2,
      floatIcon: DocumentMedicine,
    },
    team: {
      title: "Healthcare Administrator",
      body: "Manages scheduling, records, and daily operations.",
      people: ["ad1c7e27ef", "6703fdde77", "88d94bdc63", "b279f7a4c0", "ec37b7b337", "803e3d9f18", "d4a3518137", "2249672ede", "5ead287204"],
    },
  },
  why: {
    window: {
      stat: "1 in 7 U.S. claims is denied on first submission.",
      title: "Claims submitted",
      filter: "This week",
      rows: [
        { label: "Claim #5102", detail: "BCBS", chip: "Paid", tone: "green" },
        { label: "Claim #5107", detail: "Aetna", chip: "Denied", tone: "red", flagged: true },
        { label: "Claim #5111", detail: "Cigna", chip: "Paid", tone: "green" },
        { label: "Claim #5114", detail: "UnitedHealth", chip: "Pending", tone: "amber" },
      ],
    },
    chart: {
      stat: "Billing staff turnover exceeds 30% annually.",
      orbs: [UsersGroup, CalendarMark, DocumentMedicine, BillList, Stethoscope, ShieldPlus],
      title: "Billing staff turnover",
      chip: "12 months",
      value: "30%+",
      tag: "Annual churn",
    },
  },
  brings: { certified: "Verified · HIPAA-compliant", costLabel: "Cost Efficient" },
  testimonials: {
    heading: ["Healthcare teams that", "chose vetted talent."],
    proof: { avatars: ["88d94bdc63", "6703fdde77", "2249672ede", "b279f7a4c0"], text: "Practices and billing teams across the U.S.", mobileScale: 342 / 372 },
    video: { src: "/redesign/healthcare/video.webp", alt: "Healthcare client video testimonial" },
    rows: [
      [
        review("88d94bdc63", "how denials dropped after onboarding"),
        review("6703fdde77", "clearing an AR backlog in weeks"),
        review("2249672ede", "savings versus a local billing hire"),
        review("b279f7a4c0", "how fast the specialist was ready"),
        review("803e3d9f18", "trust in HIPAA-compliant handling"),
      ],
      [
        review("5ead287204", "revenue cycle visibility"),
        review("d4a3518137", "a smoother front-office schedule"),
        review("c0c16e09fd", "responsiveness and communication"),
        review("c355402c36", "first-pass claim acceptance"),
        review("ec37b7b337", "scaling the billing team"),
      ],
    ],
  },
};
