import AskAi from "@/components/redesign/AskAi";
import DesktopScale from "@/components/redesign/DesktopScale";
import FinalCta from "@/components/redesign/FinalCta";
import Footer from "@/components/redesign/Footer";
import Header from "@/components/redesign/Header";
import SmoothScroll from "@/components/redesign/SmoothScroll";
import Dialogs from "./Dialogs";
import Hero from "./Hero";
import Highlights from "./Highlights";
import PdpFaq from "./PdpFaq";
import Quotes from "./Quotes";
import Steps from "./Steps";

// Figma: PDP · Desktop (461:7760), 1440×6323; Mobile (1036:26087), 390×8983.
// No lead popup: it asks for hiring enquiries, and this page is for people looking for work.
export default function PdpPage() {
  return (
    <div
      data-redesign
      data-theme="light"
      className="relative bg-white font-geist text-content antialiased"
    >
      <DesktopScale />
      <SmoothScroll />
      <Header transparent />
      <Dialogs>
        <Hero />
        <Highlights />
        <Steps />
        <PdpFaq />
      </Dialogs>
      <Quotes />
      <FinalCta />
      <Footer />
      <AskAi />
    </div>
  );
}
