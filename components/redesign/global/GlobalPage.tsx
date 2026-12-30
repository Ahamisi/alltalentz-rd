import AskAi from "@/components/redesign/AskAi";
import DesktopScale from "@/components/redesign/DesktopScale";
import FinalCta from "@/components/redesign/FinalCta";
import Footer from "@/components/redesign/Footer";
import Header from "@/components/redesign/Header";
import LeadPopup from "@/components/redesign/LeadPopup";
import SmoothScroll from "@/components/redesign/SmoothScroll";
import GlobalHero from "./GlobalHero";
import Talent from "./Talent";
import TrainedOn from "./TrainedOn";
import Vetting from "./Vetting";

// Figma: Our Global Talentz · Desktop (365:6441), 1440×5269; Mobile (1034:25781), 390×6541.2.
export default function GlobalPage() {
  return (
    <div
      data-redesign
      data-theme="light"
      className="relative bg-[#FAF7F2] font-geist text-content antialiased"
    >
      <DesktopScale />
      <SmoothScroll />
      <Header transparent />
      <GlobalHero />
      <Vetting />
      <Talent />
      <TrainedOn />
      <FinalCta />
      <Footer />
      <AskAi />
      <LeadPopup />
    </div>
  );
}
