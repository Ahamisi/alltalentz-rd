import AskAi from "@/components/redesign/AskAi";
import DesktopScale from "@/components/redesign/DesktopScale";
import FinalCta from "@/components/redesign/FinalCta";
import Footer from "@/components/redesign/Footer";
import Header from "@/components/redesign/Header";
import LeadPopup from "@/components/redesign/LeadPopup";
import SmoothScroll from "@/components/redesign/SmoothScroll";
import { ROUTES } from "@/lib/redesign/routes";
import Brings from "../Brings";
import IndustryHero, { type HeroContent } from "../IndustryHero";
import IndustryTestimonials, { type Review, type TestimonialsContent } from "../IndustryTestimonials";
import HealthcareRoles from "./Roles";
import HealthcareWhyItMatters from "./WhyItMatters";

// Figma: Healthcare · Desktop (255:2420) 1440×5745 and Mobile (1031:23445) 390×7412.

const HERO: HeroContent = {
  heading: ["HIPAA-certified", "medical billing specialists.", "Ready in 7 days."],
  underline: { left: 116, top: 230, width: 363 },
  sub: "Reduce denials. Clear backlogs. Cut costs by up to 75%.",
  cta: { label: "Get Healthcare Talent", href: ROUTES.getTalentz },
  avatars: ["1c7c75b729", "6703fdde77", "5ead287204", "ec37b7b337"],
  stat: { value: "48 h", label: "to your first vetted shortlist" },
  photos: {
    topLeft: "/redesign/healthcare/billing.webp",
    bottomLeft: "/redesign/healthcare/rcm.webp",
    tall: "/redesign/healthcare/admin.webp",
    alt: ["Medical billing specialist at work", "Revenue cycle specialist on a call", "Healthcare administrator"],
  },
  cards: {
    shortlist: { label: "Shortlist in", value: "48 hours" },
    savings: { title: "Cost savings", value: "Up to 75%", note: "vs a local hire" },
    badge: ["HIPAA-compliant billing", "and RCM specialists"],
    pill: "Ready in 7 days",
  },
};

// Placeholder quotes as in Figma, to be replaced with real client reviews.
const review = (avatar: string, about: string): Review => ({
  avatar,
  quote: `“[Client quote about ${about}.]”`,
  name: "[Client name]",
  role: "[Role], [Practice]",
});

const TESTIMONIALS: TestimonialsContent = {
  heading: ["Healthcare teams that", "chose vetted talent."],
  proof: { avatars: ["88d94bdc63", "6703fdde77", "2249672ede", "b279f7a4c0"], text: "Practices and billing teams across the U.S." },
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
};

export default function HealthcarePage() {
  return (
    <div data-redesign data-theme="light" className="relative bg-white font-geist text-content antialiased">
      <DesktopScale />
      <SmoothScroll />
      <Header />
      <IndustryHero c={HERO} />
      <HealthcareRoles />
      <HealthcareWhyItMatters />
      <Brings pill="Verified · HIPAA-compliant" />
      <IndustryTestimonials c={TESTIMONIALS} />
      <FinalCta />
      <Footer />
      <AskAi />
      <LeadPopup />
    </div>
  );
}
