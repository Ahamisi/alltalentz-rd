import { ROUTES } from "@/lib/redesign/routes";

export const INDUSTRIES = [
  "Tech",
  "Healthcare",
  "Finance",
  "Construction",
  "Legal",
  "Pest Control",
] as const;
export type Industry = (typeof INDUSTRIES)[number];

export type Story = {
  id: string;
  img: string;
  alt: string;
  badge: string;
  // Which filter pill shows it. Leave out when the client's industry isn't confirmed ("All" only).
  industry?: Industry;
  title: string;
  summary: string;
  // A client video on our YouTube channel, or a page.
  video?: string;
  href?: string;
};

// Figma only writes the Healthcare story; its other five cards are "[Story title]" placeholders. Those
// slots hold the five client videos from the previous version of this page, with their own quotes.
export const STORIES: Story[] = [
  {
    id: "healthcare",
    img: "healthcare",
    alt: "Two healthcare colleagues reviewing files",
    badge: "Healthcare",
    industry: "Healthcare",
    title: "68% reduction in billing costs",
    summary: "A medical practice cut denials and reclaimed revenue.",
    href: ROUTES.healthcare,
  },
  {
    id: "towne",
    img: "client-towne",
    alt: "Bryan Towne of PuroClean of Burlington",
    badge: "Restoration",
    industry: "Construction",
    title: "“It’s been fantastic so far”",
    summary: "Bryan Towne, PuroClean of Burlington",
    video: "aN_0I5tN5Eo",
  },
  {
    id: "johnson",
    img: "client-johnson",
    alt: "Johnetta Johnson of Alacrity Solutions",
    badge: "Client story",
    title: "“Very top notch”",
    summary: "Johnetta Johnson, SVP Operations, Alacrity Solutions",
    video: "ze9eSdRedt0",
  },
  {
    id: "hawkins",
    img: "client-hawkins",
    alt: "Craig and Jenny Hawkins of PuroClean of Redmond",
    badge: "Restoration",
    industry: "Construction",
    title: "“It’s been amazing”",
    summary: "Craig and Jenny Hawkins, PuroClean of Redmond",
    video: "NeVJwPh3GZ0",
  },
  {
    id: "caprico",
    img: "client-caprico",
    alt: "Christian Caprico and Joe Samango",
    badge: "Restoration",
    industry: "Construction",
    title: "Christian Caprico and Joe Samango",
    summary: "On working with All Talentz.",
    video: "_Vx_xNe4TdA",
  },
  {
    id: "hennings",
    img: "client-hennings",
    alt: "Wendy Hennings",
    badge: "Client story",
    title: "Wendy Hennings",
    summary: "On working with All Talentz.",
    video: "p5F-iGADZRI",
  },
];

export type Slide = {
  industry: Industry;
  img: string;
  title: [string, string];
  summary: string;
  href: string;
};

// Only Healthcare has a client result in Figma. The rest use the headline of their industry page, so
// nothing here claims a result we can't back. Swap in real results as they come.
export const SLIDES: Slide[] = [
  {
    industry: "Healthcare",
    img: "healthcare",
    title: ["68% reduction in", "billing costs"],
    summary: "A medical practice cut denials and reclaimed revenue.",
    href: ROUTES.healthcare,
  },
  {
    industry: "Tech",
    img: "tech",
    title: ["Pre-vetted AI and", "tech talent"],
    summary: "Scale your team without the salary overhead.",
    href: ROUTES.tech,
  },
  {
    industry: "Finance",
    img: "finance",
    title: ["Trained finance", "professionals"],
    summary: "Clean books. Healthy cash flow. Lower costs.",
    href: ROUTES.finance,
  },
  {
    industry: "Construction",
    img: "construction",
    title: ["ATRA-certified", "construction support"],
    summary: "Keep your bids moving. Keep your back office lean.",
    href: ROUTES.construction,
  },
  {
    industry: "Legal",
    img: "legal",
    title: ["Vetted legal support", "professionals"],
    summary: "Cut costs. Maintain compliance. Meet every deadline.",
    href: ROUTES.legal,
  },
  {
    industry: "Pest Control",
    img: "pest",
    title: ["Back-office support", "for pest control"],
    summary: "Free your field team. Let us handle the admin.",
    href: ROUTES.pestControl,
  },
];
