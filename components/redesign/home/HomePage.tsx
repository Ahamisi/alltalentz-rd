import AskAi from "@/components/redesign/AskAi";
import DesktopScale from "@/components/redesign/DesktopScale";
import Header from "@/components/redesign/Header";
import SmoothScroll from "@/components/redesign/SmoothScroll";
import LeadPopup from "@/components/redesign/LeadPopup";
import Footer from "@/components/redesign/Footer";
import FAQ from "./FAQ";
import FinalCta from "@/components/redesign/FinalCta";
import GetStarted from "./GetStarted";
import HeroSlider from "./HeroSlider";
import HowItWorks from "./HowItWorks";
import Industries from "./Industries";
import Stats from "./Stats";
import Testimonials from "./Testimonials";
import Trusted from "./Trusted";

// Figma: Home · Desktop (39:2). Sections are added top to bottom as they're built.
export default function HomePage() {
  return (
    <div data-redesign data-theme="light" className="bg-white font-geist text-content antialiased">
      <DesktopScale />
      <SmoothScroll />
      <Header />
      <HeroSlider />
      <Trusted />
      <Stats />
      <Industries />
      <HowItWorks />
      <Testimonials />
      <GetStarted />
      <FAQ />
      <FinalCta />
      <Footer />
      <AskAi />
      {/* ThemeSwitch (components/redesign/ThemeSwitch.tsx) is hidden until dark designs exist. */}
      <LeadPopup />
    </div>
  );
}
