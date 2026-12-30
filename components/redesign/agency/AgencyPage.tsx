import AskAi from "@/components/redesign/AskAi";
import DesktopScale from "@/components/redesign/DesktopScale";
import FinalCta from "@/components/redesign/FinalCta";
import Footer from "@/components/redesign/Footer";
import Header from "@/components/redesign/Header";
import LeadPopup from "@/components/redesign/LeadPopup";
import SmoothScroll from "@/components/redesign/SmoothScroll";
import AgencyHero from "./AgencyHero";
import Certifications from "./Certifications";
import Compare from "./Compare";
import Process from "./Process";
import WhoFor from "./WhoFor";

// Figma: Agency · Desktop (314:5623), 1440×6197; Mobile (1034:24498), 390×7299.3.
export default function AgencyPage() {
  return (
    <div data-redesign data-theme="light" className="relative bg-[#FAFAFA] font-geist text-content antialiased">
      <DesktopScale />
      <SmoothScroll />
      <Header transparent />
      <AgencyHero />
      <Compare />
      <WhoFor />
      <Process />
      <Certifications />
      <FinalCta />
      <Footer />
      <AskAi />
      <LeadPopup />
    </div>
  );
}
