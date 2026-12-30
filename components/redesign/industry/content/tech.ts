import { ROUTES } from "@/lib/redesign/routes";
import type { Review } from "../IndustryTestimonials";
import { Bug, Cloud, Code, Cpu, Database, Programming, Server } from "../solar";
import type { IndustryContent } from "../types";

// Figma: Tech · Desktop (282:2) 1440×5745, Mobile (1031:24682) 390×7475.

// Placeholder quotes as in Figma, to be replaced with real client reviews.
const review = (avatar: string, about: string): Review => ({
  avatar,
  quote: `“[Client quote about ${about}.]”`,
  name: "[Client name]",
  role: "[Role], [Company]",
});

const CTA = { label: "Get Tech Talent", href: ROUTES.getTalentz };

export const tech: IndustryContent = {
  hero: {
    heading: ["Pre-vetted AI and", "tech talent.", "In under 48 hours."],
    underline: { left: 372, top: 168, width: 169 },
    sub: "Scale your team without the salary overhead.",
    cta: CTA,
    avatars: ["56fa564df7", "c0be1c79de", "966ffea892", "cc33cb3d25"],
    stat: { value: "48 h", label: "to your first vetted shortlist" },
    photos: {
      topLeft: "/redesign/tech/pair.webp",
      bottomLeft: "/redesign/tech/annotator.webp",
      tall: "/redesign/tech/team.webp",
      alt: ["Two developers working together at a laptop", "Data annotator thinking at her laptop", "Smiling tech professional putting on headphones"],
    },
    cards: {
      shortlist: { label: "Shortlist in", value: "48 hours" },
      savings: { title: "Cost savings", value: "Up to 75%", note: "vs a local hire" },
      badge: ["AI/ML, data and", "software specialists"],
      pill: "Ready in under 48 hours",
    },
    art: { width: 695.9, height: 629.5 },
  },
  roles: {
    title: ["Roles We Place", "in Technology"],
    cta: CTA,
    icons: [Code, Programming, Cpu, Server, Database, Cloud, Bug],
    status: {
      title: "AI/ML Engineer",
      body: "Builds and trains models for your product.",
      rows: [
        { label: "Model v3.2", status: "Training", tone: "orange" },
        { label: "Eval suite", status: "Passed", tone: "green" },
        { label: "Deploy to prod", status: "Queued", tone: "orange" },
      ],
    },
    tracker: {
      title: "Data Annotator",
      body: "Creates the training data your models need.",
      head: "Labeling batch",
      stages: ["Image tagging", "Text classification", "QA review", "Export dataset"],
      done: 2,
      floatIcon: Code,
    },
    team: {
      title: "Software Developer",
      body: "Ships clean, reliable code across your stack.",
      people: ["d1655b1c82", "4f73892a2b", "88d94bdc63", "78c486b126", "ec37b7b337", "803e3d9f18", "d4a3518137", "2249672ede", "5ead287204"],
    },
  },
  why: {
    window: {
      stat: "US AI engineer salaries average $160K+ yearly.",
      title: "Hiring an AI/ML engineer",
      filter: "US market",
      rows: [
        { label: "US in-house hire", detail: "Avg. salary", chip: "$160K+", tone: "red", flagged: true },
        { label: "All Talentz engineer", detail: "Same role", chip: "Up to 75% less", tone: "green" },
        { label: "Time to fill", detail: "US average", chip: "90+ days", tone: "amber" },
        { label: "Time to shortlist", detail: "All Talentz", chip: "48 hours", tone: "green" },
      ],
    },
    chart: {
      stat: "Most AI roles take 90+ days to fill.",
      orbs: [Code, Cpu, Database, Server, Cloud, Bug],
      title: "Time to fill AI roles",
      chip: "US average",
      value: "90+ days",
      tag: "Avg. time to fill",
    },
  },
  brings: { certified: "Verified · ISO 27001 & SOC 2", costLabel: "Cost-efficient" },
  testimonials: {
    heading: ["Tech teams that", "chose vetted talent."],
    proof: { avatars: ["88d94bdc63", "6703fdde77", "2249672ede", "b279f7a4c0"], text: "Growing teams across the U.S." },
    video: { src: "/redesign/tech/video.webp", alt: "Tech client video testimonial" },
    rows: [
      [
        review("88d94bdc63", "shipping features faster"),
        review("6703fdde77", "clearing a model-training backlog"),
        review("2249672ede", "savings versus a US engineering hire"),
        review("b279f7a4c0", "how fast the engineer was ready"),
        review("803e3d9f18", "code quality and reviews"),
      ],
      [
        review("5ead287204", "data labeling accuracy"),
        review("d4a3518137", "fitting into our sprint rhythm"),
        review("c0c16e09fd", "responsiveness and communication"),
        review("c355402c36", "test coverage and reliability"),
        review("ec37b7b337", "scaling the engineering team"),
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
