import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/redesign/icons";
import Button from "@/components/redesign/Button";
import { ROUTES } from "@/lib/redesign/routes";

// Figma: Home · Desktop › Trusted (136:14749). 1440×1244 at desktop.

// Seal boxes are the rotated bounding boxes from Figma; the 198px seal sits
// centred inside and is rotated about its centre. The exported PNG includes
// the drop shadow, so it is offset/oversized relative to the 198px box.
const SEALS = [
  [
    { key: "iso", label: "ISO 27001 certified", box: 218, rot: 6, img: [-7.9, 0, 237, 241.7] },
    { key: "soc", label: "SOC 2 Type 2 audited", box: 211, rot: -4, img: [-3.9, 0, 238.2, 239.4] },
  ],
  [
    { key: "gptw", label: "Great Place To Work certified", box: 208, rot: -3, img: [-14.6, -1.7, 257.9, 242.1] },
    { key: "hipaa", label: "HIPAA compliant", box: 215, rot: 5, img: [-7, 0, 237.1, 236.5] },
  ],
] as const;

const LOGO_ROWS = [
  { tone: "dark", logos: [["alacrity", "Alacrity"], ["cleanslate", "CleanSlate"], ["on-site", "On-Site"], ["property-doctors", "Property Doctors"]] },
  { tone: "light", logos: [["puroclean", "PuroClean"], ["servpro", "SERVPRO"], ["wonder", "Wonder"], ["signal", "Signal"]] },
] as const;

function GridLines() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
      {[64, 392, 720, 1048, 1376].map((x) => (
        <span key={x} className="absolute top-0 h-[1100px] w-px bg-[#E4E4E7] opacity-70" style={{ left: x }} />
      ))}
      <span className="absolute left-[-50vw] top-[96px] h-px w-[200vw] bg-[#E4E4E7] opacity-70" />
      <span className="absolute left-[980px] top-[-380px] h-[760px] w-[760px] rounded-full border border-[#E4E4E7]" />
      <span className="absolute left-[810px] top-[-550px] h-[1100px] w-[1100px] rounded-full border border-[#E4E4E7]" />
      <span className="absolute left-[-300px] top-[520px] h-[520px] w-[520px] rounded-full border border-[#E4E4E7]" />
    </div>
  );
}

function Seal({
  k,
  label,
  box,
  rot,
  img,
  size = 198,
}: {
  k: string;
  label: string;
  box: number;
  rot: number;
  img: readonly number[];
  size?: number;
}) {
  // The component is 220px; desktop instances are 198px, mobile ones 155px.
  const [dx, dy, w, h] = img.map((n) => (n * size) / 220);
  const inset = (box - size) / 2;
  return (
    <div className="relative shrink-0" style={{ width: box, height: box }}>
      <div
        className="absolute"
        style={{ left: inset, top: inset, width: size, height: size, transform: rot ? `rotate(${rot}deg)` : undefined }}
      >
        <Image
          src={`/redesign/seals/${k}.webp`}
          alt={label}
          width={Math.round(w * 2)}
          height={Math.round(h * 2)}
          className="absolute max-w-none"
          style={{ left: dx, top: dy, width: w, height: h }}
        />
      </div>
    </div>
  );
}

function LogoTile({ slug, name, tone }: { slug: string; name: string; tone: "dark" | "light" }) {
  return (
    <div className="group relative flex h-[200px] w-[322px] items-center justify-center rounded-[16px] bg-white px-[20px] pb-[16px] pt-[20px] shadow-[inset_0_0_0_1px_transparent] transition-shadow duration-300 ease-figma-out hover:shadow-[inset_0_0_0_1px_#F99621]">
      <div className={`flex h-[164px] w-[282px] items-center justify-center ${tone === "light" ? "opacity-[0.72]" : ""}`}>
        <div className="relative h-[116px] w-[220px] transition-transform duration-300 ease-figma-out group-hover:scale-[1.06]">
          <Image
            src={`/redesign/logos/${slug}-mono.webp`}
            alt={name}
            fill
            sizes="220px"
            className="object-contain mix-blend-multiply transition-opacity duration-300 ease-figma-out group-hover:opacity-0"
          />
          <Image
            src={`/redesign/logos/${slug}-color.webp`}
            alt=""
            fill
            sizes="220px"
            className="rounded-[4px] object-contain opacity-0 mix-blend-multiply transition-opacity duration-300 ease-figma-out group-hover:opacity-100"
          />
        </div>
      </div>
    </div>
  );
}

// Figma: Home · Mobile › Trusted (1025:22891). Logos in a 2-column grid; the mobile list swaps
// PuroClean for Restoration Specialist.
const MOBILE_LOGOS = [
  ["restoration-specialist", "Restoration Specialist"],
  ["property-doctors", "Property Doctors"],
  ["on-site", "On-Site"],
  ["signal", "Signal"],
  ["wonder", "Wonder"],
  ["cleanslate", "CleanSlate"],
  ["servpro", "SERVPRO"],
  ["alacrity", "Alacrity"],
] as const;

function MobileTrusted() {
  return (
    <div className="flex flex-col gap-[20px] px-[24px] py-[56px] lg:hidden">
      <p className="text-[12px] font-semibold uppercase leading-[16px] tracking-[0.48px] text-[#A65A08]">Trusted &amp; certified</p>
      <h2 className="text-[24px] font-semibold leading-[32px] tracking-[-0.24px] text-[#18181B]">
        Certified security. Trusted by growing teams across the U.S.
      </h2>
      <p className="text-[16px] leading-[24px] text-[#52525B]">
        Every All Talentz professional is vetted, background-checked and placed under ISO 27001 and SOC 2 Type 2
        controls, so your data and your customers stay protected from day one.
      </p>
      <Link
        href={ROUTES.getTalentz}
        className="flex h-[52px] items-center justify-center gap-[8px] rounded-full bg-[#F99621] text-[16px] font-medium leading-[24px] text-[#09090B]"
      >
        Hire verified talent
        <ArrowRight className="h-[18px] w-[18px]" />
      </Link>
      <Link
        href={ROUTES.contact}
        className="flex h-[54px] items-center justify-center gap-[8px] rounded-full bg-white text-[16px] font-medium leading-[24px] text-[#18181B] shadow-[inset_0_0_0_1px_#E4E4E7]"
      >
        Request security pack
        <ArrowRight className="h-[18px] w-[18px]" />
      </Link>
      <div className="grid grid-cols-[repeat(2,155px)] justify-center gap-[16px]">
        {SEALS.flat().map((s) => (
          <Seal key={s.key} k={s.key} label={s.label} box={155} rot={0} img={s.img} size={155} />
        ))}
      </div>
      <p className="text-center text-[12px] font-semibold uppercase leading-[16px] tracking-[0.48px] text-[#52525B]">
        Trusted by growing businesses across the U.S.
      </p>
      <div className="grid grid-cols-2 gap-[12px]">
        {MOBILE_LOGOS.map(([slug, name]) => (
          <div key={slug} className="flex h-[72px] items-center justify-center rounded-[16px] bg-white px-[20px]">
            <div className="relative h-[46px] w-full max-w-[125px]">
              <Image src={`/redesign/logos/${slug}-mono.webp`} alt={name} fill sizes="125px" className="object-contain mix-blend-multiply" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Trusted() {
  return (
    <section className="bg-[#FAFAFA]">
      <MobileTrusted />
    <div className="desk-zoom relative hidden overflow-hidden bg-[#FAFAFA] pb-[112px] pt-[104px] lg:block">
      <GridLines />
      <div className="relative mx-auto flex w-[1187px] gap-[120px]">
        <div className="flex w-[441px] shrink-0 flex-col gap-[28px]">
          <p className="flex items-center gap-[8px] text-[14px] font-medium leading-[20px] text-[#18181B]">
            <span className="flex gap-[4px]" aria-hidden>
              <span className="h-[8px] w-[8px] rounded-full bg-[#F99621]" />
              <span className="h-[8px] w-[8px] rounded-full bg-[#F7D90F]" />
            </span>
            Trusted &amp; certified
          </p>
          <div className="flex h-[444px] flex-col gap-[12px]">
            {SEALS.map((row, i) => (
              <div key={i} className="flex gap-[12px]">
                {row.map((s) => (
                  <Seal key={s.key} k={s.key} label={s.label} box={s.box} rot={s.rot} img={s.img} />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="flex w-[626px] flex-col gap-[23.475px] pt-[39.125px]">
          <h2 className="text-[46.95px] font-bold leading-[54.8px] tracking-[-0.47px] text-[#18181B]">
            Certified security. Trusted by growing teams across the U.S.
          </h2>
          <p className="text-[17.606px] leading-[27.4px] text-[#52525B]">
            Every All Talentz professional is vetted, background-checked and placed under ISO 27001 and SOC 2
            Type 2 controls, so your data and your customers stay protected from day one.
          </p>
          <div className="flex gap-[11.7375px]">
            <Button href={ROUTES.getTalentz}>Hire verified talent</Button>
            <Button href={ROUTES.contact} variant="outline">
              Request security pack
            </Button>
          </div>
        </div>
      </div>

      <p className="relative mt-[56px] text-center text-[12px] font-semibold uppercase leading-[16px] tracking-[0.48px] text-[#71717A]">
        Trusted by growing businesses across the U.S.
      </p>

      <div className="relative mx-auto mt-[56px] flex w-[1312px] flex-col gap-[8px]">
        {LOGO_ROWS.map((row) => (
          <div key={row.tone} className="flex gap-[8px]">
            {row.logos.map(([slug, name]) => (
              <LogoTile key={slug} slug={slug} name={name} tone={row.tone} />
            ))}
          </div>
        ))}
      </div>
    </div>
    </section>
  );
}
