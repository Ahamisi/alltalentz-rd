import AskAi from "@/components/redesign/AskAi";
import DesktopScale from "@/components/redesign/DesktopScale";
import FinalCta from "@/components/redesign/FinalCta";
import Footer from "@/components/redesign/Footer";
import Header from "@/components/redesign/Header";
import LeadPopup from "@/components/redesign/LeadPopup";
import SmoothScroll from "@/components/redesign/SmoothScroll";
import Brings from "./Brings";
import IndustryHero from "./IndustryHero";
import IndustryTestimonials from "./IndustryTestimonials";
import RolesBento from "./RolesBento";
import type { IndustryContent } from "./types";
import WhyItMatters from "./WhyItMatters";

// The six industry pages (Healthcare 255:2420, Tech 282:2, Finance 288:16964,
// Construction & Restoration 293:6, Legal 293:2072, Pest Control 293:3938): 1440×5745 desktop,
// one shared layout. Each page is this component plus its file in ./content.
export default function IndustryPage({ c }: { c: IndustryContent }) {
  return (
    <div data-redesign data-theme="light" className="relative bg-white font-geist text-content antialiased">
      <DesktopScale />
      <SmoothScroll />
      <Header />
      <IndustryHero c={c.hero} />
      <RolesBento c={c.roles} />
      <WhyItMatters c={c.why} />
      <Brings c={c.brings} />
      <IndustryTestimonials c={c.testimonials} />
      <FinalCta />
      <Footer />
      <AskAi />
      <LeadPopup />
    </div>
  );
}
