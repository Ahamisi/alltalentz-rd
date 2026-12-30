import { ROUTES } from "@/lib/redesign/routes";

// Figma: Hero talent slider · animated (120:22887). Feature x/y are the hotspot
// group's top-left inside the 1440×800 hero.
export type HeroFeature = { x: number; y: number; title: string; detail: string; icon: string };
export type HeroSlide = {
  key: string;
  tab: string;
  industry: string;
  headline: [string, string];
  paragraph: string;
  cta: string;
  href: string;
  photo: string;
  /** Colour of the wash that fades in towards the bottom right. */
  tint: string;
  features: [HeroFeature, HeroFeature, HeroFeature];
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    key: "healthcare",
    tab: "Healthcare",
    industry: "Healthcare",
    headline: ["Hire the", "Billing Pro."],
    paragraph:
      "Certified medical billing specialists who clean up claims, cut denials and keep your revenue cycle moving. From $400/mo.",
    cta: "Hire a billing specialist",
    href: ROUTES.healthcare,
    photo: "/redesign/hero/healthcare.webp",
    tint: "191,219,254",
    features: [
      { x: 680, y: 382, title: "HIPAA trained", detail: "Privacy and compliance training before day one", icon: "hc-hipaa" },
      { x: 1130, y: 492, title: "Epic · Kareo · athena", detail: "Fluent in the major EHR and billing systems", icon: "hc-ehr" },
      { x: 930, y: 412, title: "Claims & denials", detail: "Submits, tracks and appeals denied claims", icon: "hc-claims" },
    ],
  },
  {
    key: "technology",
    tab: "Technology",
    industry: "Technology",
    headline: ["Ship with", "Top Devs."],
    paragraph:
      "Front-end, back-end and full-stack developers who work in your stack and your sprint rhythm. From $1,500/mo.",
    cta: "Hire a developer",
    href: ROUTES.tech,
    photo: "/redesign/hero/technology.webp",
    tint: "221,214,254",
    features: [
      { x: 950, y: 272, title: "Full-stack", detail: "React, Node, Python and cloud deployments", icon: "tech-fullstack" },
      { x: 610, y: 342, title: "Your stack, your sprint", detail: "Joins your standups, tools and repo", icon: "tech-sprint" },
      { x: 1165, y: 392, title: "Code-reviewed", detail: "Senior review on every pull request", icon: "tech-review" },
    ],
  },
  {
    key: "construction",
    tab: "Construction",
    industry: "Construction & Restoration",
    headline: ["Estimate", "Faster."],
    paragraph:
      "Xactimate-trained estimators and project admins built for the pace of restoration. From $400/mo.",
    cta: "Hire an estimator",
    href: ROUTES.construction,
    photo: "/redesign/hero/construction.webp",
    tint: "254,211,154",
    features: [
      { x: 850, y: 302, title: "Xactimate trained", detail: "Builds estimates to carrier standards", icon: "con-xactimate" },
      { x: 960, y: 497, title: "Scope & sketch", detail: "Room-by-room scopes and floor sketches", icon: "con-scope" },
      { x: 1065, y: 407, title: "Photo reports", detail: "Site photos organised into claim-ready reports", icon: "con-photo" },
    ],
  },
  {
    key: "pest-control",
    tab: "Pest Control",
    industry: "Pest Control",
    headline: ["Keep Routes", "Full."],
    paragraph:
      "Schedulers and customer service reps who book jobs, handle renewals and answer every call. From $400/mo.",
    cta: "Hire a CS rep",
    href: ROUTES.pestControl,
    photo: "/redesign/hero/pest-control.webp",
    tint: "168,240,198",
    features: [
      { x: 890, y: 482, title: "Scheduling", detail: "Books and reroutes jobs in your CRM", icon: "pest-schedule" },
      { x: 805, y: 292, title: "Inbound & outbound", detail: "Answers every call and follows up leads", icon: "pest-calls" },
      { x: 1130, y: 462, title: "Renewals", detail: "Reminds customers and renews service plans", icon: "pest-renewals" },
    ],
  },
  {
    key: "finance",
    tab: "Finance",
    industry: "Finance",
    headline: ["Books,", "Balanced."],
    paragraph:
      "Bookkeepers, AR/AP specialists and payroll processors who close your month on time. From $400/mo.",
    cta: "Hire a bookkeeper",
    href: ROUTES.finance,
    photo: "/redesign/hero/finance.webp",
    tint: "153,246,228",
    features: [
      { x: 970, y: 482, title: "QuickBooks · Xero", detail: "Daily bookkeeping in your own ledger", icon: "fin-ledger" },
      { x: 750, y: 352, title: "AR / AP", detail: "Invoices out, bills paid, on time", icon: "fin-arap" },
      { x: 1110, y: 352, title: "Month-end close", detail: "Reconciliations and reports every month", icon: "fin-close" },
    ],
  },
  {
    key: "legal",
    tab: "Legal",
    industry: "Legal",
    headline: ["Briefs,", "On Time."],
    paragraph:
      "Paralegals and legal assistants who research, draft and keep every matter moving. From $400/mo.",
    cta: "Hire a paralegal",
    href: ROUTES.legal,
    photo: "/redesign/hero/legal.webp",
    tint: "252,240,138",
    features: [
      { x: 890, y: 302, title: "Legal research", detail: "Case law and statute research summaries", icon: "legal-research" },
      { x: 1185, y: 327, title: "Drafting", detail: "Drafts letters, motions and contracts", icon: "legal-drafting" },
      { x: 1090, y: 522, title: "Case management", detail: "Keeps deadlines and files in order", icon: "legal-case" },
    ],
  },
];
