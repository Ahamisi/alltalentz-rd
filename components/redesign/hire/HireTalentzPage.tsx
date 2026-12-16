import AskAi from "@/components/redesign/AskAi";
import DesktopScale from "@/components/redesign/DesktopScale";
import FinalCta from "@/components/redesign/FinalCta";
import Footer from "@/components/redesign/Footer";
import Header from "@/components/redesign/Header";
import SmoothScroll from "@/components/redesign/SmoothScroll";
import LeadPopup from "@/components/redesign/LeadPopup";
import CustomRequest from "./CustomRequest";
import HireHero from "./HireHero";
import { IndustriesIntro, IndustryGlows, StickyIndustryCards } from "./IndustryCards";

// Figma: Hire Talentz · Desktop (200:15757), 1440×7511, and Mobile (1030:23264), 390×7933.
export default function HireTalentzPage() {
  return (
    <div data-redesign data-theme="light" className="relative bg-[#FFF6EC] font-geist text-content antialiased">
      <DesktopScale />
      <SmoothScroll />
      <Header transparent />
      <HireHero />
      {/* The cards pin until the end of this block. Custom request scrolls over them, and once it
          fully covers them they leave with the block, so the browser stops re-blurring six hidden
          glass cards on every frame for the rest of the page. */}
      <div className="relative">
        <IndustryGlows />
        <IndustriesIntro />
        <StickyIndustryCards />
        <CustomRequest />
      </div>
      <div className="relative z-10">
        <FinalCta />
        <Footer />
      </div>
      <AskAi />
      <LeadPopup />
    </div>
  );
}
