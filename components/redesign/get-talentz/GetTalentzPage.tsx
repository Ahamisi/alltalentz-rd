import AskAi from "@/components/redesign/AskAi";
import DesktopScale from "@/components/redesign/DesktopScale";
import FinalCta from "@/components/redesign/FinalCta";
import Footer from "@/components/redesign/Footer";
import Header from "@/components/redesign/Header";
import SmoothScroll from "@/components/redesign/SmoothScroll";
import Clients from "./Clients";
import Hero from "./Hero";
import RequestForm from "./RequestForm";
import Talk from "./Talk";

// Figma: Get Talentz · Desktop (454:7637), 1440×4691; Mobile (1036:25440), 390×5608.5.
// No lead popup here: it would cover the form that asks for the same thing.
export default function GetTalentzPage() {
  return (
    <div
      data-redesign
      data-theme="light"
      className="relative bg-white font-geist text-content antialiased"
    >
      <DesktopScale />
      <SmoothScroll />
      <Header transparent />
      <Hero />
      <section
        id="request"
        aria-labelledby="get-request"
        className="scroll-mt-[64px] bg-white lg:scroll-mt-0"
      >
        <div className="desk-zoom px-[24px] py-[48px] lg:px-0 lg:pb-[80px] lg:pt-[104px]">
          <p className="text-[14px] font-medium leading-[18px] text-[#A65A08] lg:text-center lg:leading-[20px]">
            Request talent
          </p>
          <h2
            id="get-request"
            className="mt-[16px] text-[35px] font-bold leading-[44px] tracking-[-0.35px] text-[#18181B] lg:mt-[12px] lg:text-center lg:text-[48px] lg:leading-[56px] lg:tracking-[-0.48px]"
          >
            Let&apos;s find your Talentz
          </h2>
          <div className="mt-[16px] lg:mx-auto lg:mt-[48px] lg:w-[960px]">
            <RequestForm />
            <p className="mt-[16px] text-center text-[12px] leading-[16px] text-[#71717A]">
              By entering your details, you agree that we may save your progress and contact you
              about your request.
            </p>
          </div>
        </div>
      </section>
      <Clients />
      <Talk />
      <FinalCta />
      <Footer />
      <AskAi />
    </div>
  );
}
