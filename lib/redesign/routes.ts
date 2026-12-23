// Route map for the 2026 redesign. Existing URLs are kept where a page already exists (SEO).
export const ROUTES = {
  home: "/",
  hireTalentz: "/hiring-services",
  getTalentz: "/request-talent",
  healthcare: "/hire-healthcare-talents",
  tech: "/hire-tech-talents",
  finance: "/hire-finance-talents",
  construction: "/hire-remediation-talents",
  legal: "/hire-legal-talents",
  pestControl: "/hire-pest-control-talents",
  ourSolutions: "/find-talent",
  agency: "/outsource-with-agency",
  pricing: "/pricing-model",
  company: "/about-us",
  globalTalentz: "/why-african-talents",
  successStories: "/success-stories",
  contact: "/contact-us",
  resources: "/resources",
  blog: "/blog",
  faq: "/faq",
  pdp: "/professional-development-programme",
  internship: "/internship",
  watchlist: "/our-watchlist",
  academy: "/academy",
  privacy: "/privacy-policy",
} as const;

// Pages already rebuilt in the 2026 design. Legacy global widgets are hidden on these.
export const REDESIGNED_PATHS: readonly string[] = [ROUTES.home, ROUTES.hireTalentz, ROUTES.healthcare, ROUTES.tech, ROUTES.finance, ROUTES.construction, ROUTES.legal, ROUTES.pestControl, ROUTES.ourSolutions, ROUTES.agency, ROUTES.company, ROUTES.globalTalentz, ROUTES.successStories, ROUTES.contact, ROUTES.resources, ROUTES.blog, ROUTES.faq, ROUTES.getTalentz, ROUTES.pdp, ROUTES.internship, ROUTES.pricing];

export const isRedesignedPath = (pathname: string | null) =>
  pathname != null && REDESIGNED_PATHS.includes(pathname);
