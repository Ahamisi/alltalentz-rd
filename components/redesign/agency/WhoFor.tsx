import Image from "next/image";

// Figma: Agency › Who this is for (1440×928; Mobile 390×1841). Card states 321:7 / 321:8: on hover
// (smart animate 450ms) the photo zooms to 110%, the shade deepens, the headline rises 10px and the
// card gets an orange 2px border with an orange glow. Mobile shows the same cards at 342/386.7.

const CARDS = [
  { n: "01", title: "Businesses replacing a full in-house department", img: "/redesign/agency/who-1.webp" },
  { n: "02", title: "Growing startups building their first team", img: "/redesign/agency/who-2.webp" },
  { n: "03", title: "Operators scaling beyond 5 remote professionals", img: "/redesign/agency/who-3.webp" },
];
const T = "duration-[450ms] ease-in-out-cubic motion-reduce:transition-none";

function Card({ n, title, img }: (typeof CARDS)[number]) {
  return (
    <article
      className={`group relative h-[600px] w-[386.7px] shrink-0 overflow-hidden rounded-[36px] bg-[#16110D] transition-shadow hover:shadow-[0_20px_48px_rgba(249,150,33,0.35)] ${T}`}
    >
      <Image src={img} alt="" fill sizes="387px" className={`object-cover transition-transform group-hover:scale-110 ${T}`} />
      <span aria-hidden className={`absolute inset-0 bg-[linear-gradient(180deg,rgba(23,18,13,0)_45%,rgba(23,18,13,0.96))] transition-opacity group-hover:opacity-0 ${T}`} />
      <span aria-hidden className={`absolute inset-0 bg-[linear-gradient(180deg,rgba(23,18,13,0)_35%,rgba(23,18,13,0.98))] opacity-0 transition-opacity group-hover:opacity-100 ${T}`} />
      <span aria-hidden className={`absolute inset-0 rounded-[36px] shadow-[inset_0_0_0_2px_#F99621] opacity-0 transition-opacity group-hover:opacity-100 ${T}`} />
      <span className="absolute left-[36px] top-[36px] text-[14px] font-medium leading-[20px] text-[#F99621]">{n}</span>
      <h3
        className={`absolute bottom-[36px] left-[36px] w-[314.7px] text-[30px] font-semibold leading-[36px] tracking-[-0.45px] text-white transition-transform group-hover:-translate-y-[10px] ${T}`}
      >
        {title}
      </h3>
    </article>
  );
}

const SUB = "One placement or an entire team — we scale to what you need.";

export default function WhoFor() {
  return (
    <section aria-labelledby="ag-who" className="bg-white">
      <div className="flex flex-col gap-[16px] px-[24px] py-[48px] lg:hidden">
        <h2 className="text-[34px] font-bold leading-[43px] tracking-[-0.68px] text-[#18181B]">Who this is for</h2>
        <p className="text-[18px] leading-[23px] text-[#52525B]">{SUB}</p>
        {CARDS.map((c) => (
          <div key={c.n} style={{ zoom: 342 / 386.7 }}>
            <Card {...c} />
          </div>
        ))}
      </div>

      <div className="desk-zoom hidden h-[928px] lg:block">
        <div className="mx-auto w-[1208px] pt-[96px]">
          <div className="flex items-end justify-between">
            <h2 id="ag-who" className="text-[56px] font-bold leading-[64px] tracking-[-1.12px] text-[#18181B]">
              Who this is for
            </h2>
            <p className="mb-[8px] w-[519px] text-[18px] leading-[28px] text-[#52525B]">{SUB}</p>
          </div>
          <div className="mt-[56px] flex gap-[24px]">
            {CARDS.map((c) => (
              <Card key={c.n} {...c} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
