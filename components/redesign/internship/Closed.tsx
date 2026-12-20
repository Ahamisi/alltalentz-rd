// Figma: "Applications closed" (491:2, 1440×560; Mobile 1036:29871, 390×479). Every Apply button leads here.
// The doodles tile sideways, so the pattern carries on past 1440px.
export default function Closed() {
  return (
    <section
      id="apply"
      aria-labelledby="intern-closed"
      className="scroll-mt-[64px] overflow-hidden bg-[#F7F5F2] lg:scroll-mt-0"
    >
      <div className="desk-zoom relative flex flex-col items-center bg-[url(/redesign/internship/doodles.svg)] bg-[position:-120px_0] bg-repeat-x px-[24px] py-[96px] text-center lg:h-[560px] lg:bg-[position:50%_0] lg:pb-0 lg:pt-[168px]">
        <span
          aria-hidden
          className="absolute left-1/2 top-[40px] h-[400px] w-[600px] -translate-x-1/2 bg-[radial-gradient(closest-side,#F7F5F2,rgba(247,245,242,0.95)_62%,rgba(247,245,242,0))] lg:top-[70px] lg:h-[420px] lg:w-[900px]"
        />
        <p className="relative flex items-center gap-[8px] rounded-full border border-[#F3E2CC] bg-white px-[14px] py-[6px] text-[13px] font-medium uppercase leading-[17px] tracking-[0.12em] text-[#A65A08] max-[359px]:text-[11px]">
          <span aria-hidden className="h-[8px] w-[8px] rounded-full bg-[#F99621]" />
          Applications closed
        </p>
        <h2
          id="intern-closed"
          className="relative mt-[16px] max-w-[700px] [text-wrap:balance] text-[35px] font-semibold leading-[44px] tracking-[-0.02em] text-[#F99621] lg:mt-[13px] lg:text-[48px] lg:leading-[56px]"
        >
          We’re not accepting applications at this time
        </h2>
        <p className="relative mt-[16px] max-w-[540px] text-[18px] leading-[23px] text-[#18181B] lg:mt-[18px] lg:leading-[28px]">
          Thank you for your interest in the All Talentz Graduate Internship Program. Please check
          back for future opportunities.
        </p>
      </div>
    </section>
  );
}
