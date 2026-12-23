import AskAi from "@/components/redesign/AskAi";
import DesktopScale from "@/components/redesign/DesktopScale";
import FinalCta from "@/components/redesign/FinalCta";
import Footer from "@/components/redesign/Footer";
import Header from "@/components/redesign/Header";
import LeadPopup from "@/components/redesign/LeadPopup";
import SmoothScroll from "@/components/redesign/SmoothScroll";
import Hero from "./Hero";
import Roles from "./Roles";

// Figma: Pricing Model · Desktop (632:21817), 1440×5373; Mobile (1036:30002), 390×9444.
export default function PricingPage() {
  return (
    <div
      data-redesign
      data-theme="light"
      className="relative bg-white font-geist text-content antialiased"
    >
      <DesktopScale />
      <SmoothScroll />
      <Header transparent />
      <Hero />
      <Roles />
      <FinalCta />
      <Footer />
      <AskAi />
      <LeadPopup />
    </div>
  );
}
