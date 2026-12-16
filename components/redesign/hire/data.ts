import { ROUTES } from "@/lib/redesign/routes";

// The six industries in Figma order (Hire Talentz · Desktop 200:15757 / Mobile 1030:23264).
export const INDUSTRIES = [
  {
    key: "healthcare",
    tab: "Healthcare",
    role: "Medical billing specialist",
    desc: "Medical billing and revenue cycle teams that know your payers and stay HIPAA compliant.",
    title: "Healthcare Talents",
    roles: "Medical Billing Specialists · Revenue Cycle Managers",
    tint: "31,138,132",
    href: ROUTES.healthcare,
  },
  {
    key: "technology",
    tab: "Technology",
    role: "AI/ML engineer",
    desc: "Engineers, designers and data teams that ship in your stack and your sprint rhythm.",
    title: "Tech Talents",
    roles: "AI/ML Engineers · Data Annotators · Software Developers",
    tint: "91,91,214",
    href: ROUTES.tech,
  },
  {
    key: "construction",
    tab: "Construction & Restoration",
    role: "Xactimate estimator",
    desc: "Xactimate-trained estimators and project admins built for the pace of restoration.",
    title: "Restoration Talents",
    roles: "Xactimate Estimators · Project Administrators",
    tint: "249,150,33",
    href: ROUTES.construction,
  },
  {
    key: "pest",
    tab: "Pest Control",
    role: "Route scheduler",
    desc: "Schedulers and customer teams that keep routes full and renewals on time.",
    title: "Pest Control Talents",
    roles: "Route Schedulers · Customer Service Reps",
    tint: "127,163,50",
    href: ROUTES.pestControl,
  },
  {
    key: "finance",
    tab: "Finance",
    role: "Bookkeeper",
    desc: "Bookkeeping, AR/AP and payroll handled with precision, month after month.",
    title: "Finance Talents",
    roles: "Bookkeepers · AR/AP Specialists · Payroll Specialists",
    tint: "217,169,26",
    href: ROUTES.finance,
  },
  {
    key: "legal",
    tab: "Legal",
    role: "Paralegal",
    desc: "Paralegals and legal assistants who keep matters moving and documents in order.",
    title: "Legal Talents",
    roles: "Paralegals · Legal Virtual Assistants",
    tint: "176,48,106",
    href: ROUTES.legal,
  },
] as const;

export type Industry = (typeof INDUSTRIES)[number];
