import AskAi from "@/components/redesign/AskAi";
import DesktopScale from "@/components/redesign/DesktopScale";
import FinalCta from "@/components/redesign/FinalCta";
import Footer from "@/components/redesign/Footer";
import Header from "@/components/redesign/Header";
import LeadPopup from "@/components/redesign/LeadPopup";
import SmoothScroll from "@/components/redesign/SmoothScroll";
import { getFeed } from "./feed";
import Resources from "./Resources";

// Figma: Resources · Desktop (446:7095), 1440×4195; Mobile (1035:25219), 390×4695.7.
export default async function ResourcesPage() {
  const feed = await getFeed();
  return (
    <div
      data-redesign
      data-theme="light"
      className="relative bg-[#FFF8EF] font-geist text-content antialiased"
    >
      <DesktopScale />
      <SmoothScroll />
      <Header transparent dark />
      <Resources feed={feed} />
      <FinalCta />
      <Footer />
      <AskAi />
      <LeadPopup />
    </div>
  );
}
