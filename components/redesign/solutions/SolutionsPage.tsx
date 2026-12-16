import AskAi from "@/components/redesign/AskAi";
import DesktopScale from "@/components/redesign/DesktopScale";
import FinalCta from "@/components/redesign/FinalCta";
import Footer from "@/components/redesign/Footer";
import Header from "@/components/redesign/Header";
import LeadPopup from "@/components/redesign/LeadPopup";
import SmoothScroll from "@/components/redesign/SmoothScroll";
import Pricing from "./Pricing";
import Qualities from "./Qualities";
import SolutionsFaq from "./SolutionsFaq";
import SolutionsHero from "./SolutionsHero";

// Figma: Our Solutions · Desktop (302:18779), 1440×5075; Mobile (1032:27535), 390×7112.7.
export default function SolutionsPage() {
  return (
    <div data-redesign data-theme="light" className="relative bg-white font-geist text-content antialiased">
      <DesktopScale />
      <SmoothScroll />
      <Header transparent dark />
      <SolutionsHero />
      <Qualities />
      <Pricing />
      <SolutionsFaq />
      <FinalCta />
      <Footer />
      <AskAi />
      <LeadPopup />
    </div>
  );
}
