import AskAi from "@/components/redesign/AskAi";
import DesktopScale from "@/components/redesign/DesktopScale";
import FinalCta from "@/components/redesign/FinalCta";
import Footer from "@/components/redesign/Footer";
import Header from "@/components/redesign/Header";
import SmoothScroll from "@/components/redesign/SmoothScroll";
import About from "./About";
import Closed from "./Closed";
import Departments from "./Departments";
import Gain from "./Gain";
import Hero from "./Hero";
import Steps from "./Steps";

// Figma: Internship · Desktop (478:7938), 1440×6438; Mobile (1036:28304), 390×8834.
// No lead popup: it asks for hiring enquiries, and this page is for graduates.
export default function InternshipPage() {
  return (
    <div
      data-redesign
      data-theme="light"
      className="relative bg-white font-geist text-content antialiased"
    >
      <DesktopScale />
      <SmoothScroll />
      {/* The hero panel is inset by 16px on desktop, and the header with it. */}
      <div className="max-lg:contents lg:absolute lg:inset-x-0 lg:top-[calc(16px*var(--dz,1))] lg:z-40">
        <Header transparent dark />
      </div>
      <Hero />
      <About />
      <Gain />
      <Departments />
      <Steps />
      <Closed />
      <FinalCta />
      <Footer />
      <AskAi />
    </div>
  );
}
