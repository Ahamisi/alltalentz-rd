import AskAi from "@/components/redesign/AskAi";
import DesktopScale from "@/components/redesign/DesktopScale";
import FinalCta from "@/components/redesign/FinalCta";
import Footer from "@/components/redesign/Footer";
import Header from "@/components/redesign/Header";
import LeadPopup from "@/components/redesign/LeadPopup";
import SmoothScroll from "@/components/redesign/SmoothScroll";
import Stories from "./Stories";
import StoriesHero from "./StoriesHero";

// Figma: Success Stories · Desktop (428:6716), 1440×3873; Mobile (1034:26848), 390×5432.2.
export default function StoriesPage() {
  return (
    <div
      data-redesign
      data-theme="light"
      className="relative bg-white font-geist text-content antialiased"
    >
      <DesktopScale />
      <SmoothScroll />
      <Header transparent />
      <StoriesHero />
      <Stories />
      <FinalCta />
      <Footer />
      <AskAi />
      <LeadPopup />
    </div>
  );
}
