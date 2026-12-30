import AskAi from "@/components/redesign/AskAi";
import DesktopScale from "@/components/redesign/DesktopScale";
import FinalCta from "@/components/redesign/FinalCta";
import Footer from "@/components/redesign/Footer";
import Header from "@/components/redesign/Header";
import LeadPopup from "@/components/redesign/LeadPopup";
import SmoothScroll from "@/components/redesign/SmoothScroll";
import Questions from "./Questions";

// Figma: FAQ · Desktop (452:7381), 1440×3260; Mobile (1035:25644), 390×3656.2.
export default function FaqPage() {
  return (
    <div
      data-redesign
      data-theme="light"
      className="relative bg-[#FAFAFA] font-geist text-content antialiased"
    >
      <DesktopScale />
      <SmoothScroll />
      <Header transparent />
      <Questions />
      <div className="lg:pt-[96px]">
        <FinalCta />
      </div>
      <Footer />
      <AskAi />
      <LeadPopup />
    </div>
  );
}
