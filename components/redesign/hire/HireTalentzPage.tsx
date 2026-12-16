import AskAi from "@/components/redesign/AskAi";
import DesktopScale from "@/components/redesign/DesktopScale";
import FinalCta from "@/components/redesign/FinalCta";
import Footer from "@/components/redesign/Footer";
import Header from "@/components/redesign/Header";
import LeadPopup from "@/components/redesign/LeadPopup";
import CustomRequest from "./CustomRequest";
import HireHero from "./HireHero";
import { IndustriesIntro, IndustryGlows, StickyIndustryCards } from "./IndustryCards";

// Figma: Hire Talentz · Desktop (200:15757), 1440×7511, and Mobile (1030:23264), 390×7933.
export default function HireTalentzPage() {
  return (
    <div data-redesign data-theme="light" className="relative bg-[#FFF6EC] font-geist text-content antialiased">
      <DesktopScale />
      <Header transparent />
      <HireHero />
      {/* The pinned cards stay pinned to the end of this block; everything after the stack
          scrolls over them, as in the prototype. */}
      <div className="relative">
        <IndustryGlows />
        <IndustriesIntro />
        <StickyIndustryCards />
        <CustomRequest />
        <div className="relative z-10">
          <FinalCta />
          <Footer />
        </div>
      </div>
      <AskAi />
      <LeadPopup />
    </div>
  );
}
