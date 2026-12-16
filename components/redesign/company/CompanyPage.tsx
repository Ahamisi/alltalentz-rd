import AskAi from "@/components/redesign/AskAi";
import DesktopScale from "@/components/redesign/DesktopScale";
import FinalCta from "@/components/redesign/FinalCta";
import Footer from "@/components/redesign/Footer";
import Header from "@/components/redesign/Header";
import LeadPopup from "@/components/redesign/LeadPopup";
import SmoothScroll from "@/components/redesign/SmoothScroll";
import CompanyHero from "./CompanyHero";
import Leadership from "./Leadership";
import OurStory from "./OurStory";
import Standard from "./Standard";

// Figma: Company · Desktop (345:6026), 1440×5446.8; Mobile (1034:25406), 390×4681.2.
export default function CompanyPage() {
  return (
    <div
      data-redesign
      data-theme="light"
      className="relative bg-[linear-gradient(180deg,#F4F2EF,#ECE9E5)] font-geist text-content antialiased"
    >
      <DesktopScale />
      <SmoothScroll />
      <Header transparent />
      <CompanyHero />
      <OurStory />
      <Standard />
      <Leadership />
      <FinalCta />
      <Footer />
      <AskAi />
      <LeadPopup />
    </div>
  );
}
