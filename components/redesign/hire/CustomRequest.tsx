import Image from "next/image";
import Button from "@/components/redesign/Button";
import { ROUTES } from "@/lib/redesign/routes";

// Figma: Hire Talentz › Custom request — Desktop (246:2202) 1440×940, Mobile (1030:23643) 390×1032.
// Static in the prototype; the button goes to Contact (440:6909).

// Tiles: [file, label, x, y, rotation] in the desktop frame (rotation about the top-left corner).
const TILES = [
  ["executive-assistant", "Executive Assistant", 620, 110, 0],
  ["video-editor", "Video Editor", 70, 250, 6],
  ["recruiter", "Recruiter", 1180, 250, -6],
  ["graphic-designer", "Graphic Designer", 200, 620, -5],
  ["hr-coordinator", "HR Coordinator", 650, 720, 0],
  ["sales-representative", "Sales Representative", 1050, 560, 7],
] as const;

const HEADING = (
  <>
    Don&apos;t see your role?
    <br />
    We source beyond our listed verticals.
  </>
);
const BODY =
  "Need an executive assistant, recruiter, video editor or another specialist? Tell us the role and we'll source, vet and match the right person.";

function RolePill({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex h-[38px] items-center whitespace-nowrap rounded-full bg-[#F99621] px-[16px] text-[14px] font-medium leading-[20px] text-[#09090B] shadow-[0_8px_18px_rgba(153,77,0,0.25)] ${className}`}
    >
      Executive Assistant
    </span>
  );
}

function Tile({ file, size }: { file: string; size: number }) {
  return (
    <Image
      src={`/redesign/hire/tile-${file}.webp`}
      alt=""
      width={size}
      height={size}
      sizes={`${size}px`}
      className="rounded-[16px] object-cover"
      style={{ width: size, height: size }}
    />
  );
}

function Mobile() {
  return (
    <div className="flex flex-col gap-[16px] bg-[#FFFCF8] px-[24px] py-[48px] lg:hidden">
      <p className="text-[14px] font-medium leading-[18px] text-[#A65A08]">Custom requests</p>
      <h2 className="text-center text-[37px] font-medium leading-[46px] tracking-[-0.925px] text-[#18181B]">{HEADING}</h2>
      <p className="text-center text-[18px] leading-[23px] text-[#52525B]">{BODY}</p>
      <div className="flex gap-[10px]">
        <Tile file="recruiter" size={166} />
        <Tile file="video-editor" size={166} />
      </div>
      <div className="flex gap-[10px]">
        <Tile file="executive-assistant" size={150} />
        <Tile file="sales-representative" size={150} />
      </div>
      <div className="flex gap-[10px]">
        <Tile file="graphic-designer" size={166} />
        <Tile file="hr-coordinator" size={166} />
      </div>
      <div>
        <RolePill />
      </div>
      <div>
        <Button href={ROUTES.contact}>Make a custom request</Button>
      </div>
    </div>
  );
}

function Desktop() {
  return (
    <div className="desk-zoom relative hidden lg:block">
      <div className="relative h-[940px] overflow-hidden rounded-t-[48px] bg-[#FFFCF8] shadow-[0_-24px_60px_rgba(102,51,0,0.14)]">
        <div className="absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
          <span aria-hidden className="absolute left-[-360px] top-[-420px] h-[820px] w-[820px] rounded-full bg-[#FFF6EB]" />
          <span aria-hidden className="absolute left-[1060px] top-[-380px] h-[760px] w-[760px] rounded-full bg-[#FFF6EB]" />

          <svg aria-hidden width="1020" height="273" viewBox="0 0 1020 273" fill="none" className="absolute left-[-80px] top-[40px] overflow-visible">
            <path d="M0 160C220 80 400 330 640 260C860 196 900 40 1020 0" stroke="#F99621" strokeWidth="44" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <svg aria-hidden width="1105" height="410" viewBox="0 0 1105 410" fill="none" className="absolute left-[250px] top-[600px] overflow-visible">
            <path
              d="M0 109.67C160 -10.33 330 179.67 560 129.67C760 85.67 820 -50.33 1000 19.67C1150 79.67 1110 289.67 1060 409.67"
              stroke="#F99621"
              strokeWidth="44"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {TILES.map(([file, label, x, y, rot]) => (
            <div
              key={file}
              className="absolute h-[150px] w-[150px] overflow-hidden rounded-[24px] shadow-[0_18px_36px_rgba(77,38,0,0.18)]"
              style={{ left: x, top: y, transform: rot ? `rotate(${rot}deg)` : undefined, transformOrigin: "0 0" }}
            >
              <Image src={`/redesign/hire/tile-${file}.webp`} alt={label} fill sizes="150px" className="object-cover" />
              <span aria-hidden className="absolute inset-0 rounded-[24px] shadow-[inset_0_0_0_4px_#fff]" />
            </div>
          ))}

          <RolePill className="absolute left-[730px] top-[138px]" />
          <svg aria-hidden width="16" height="23" viewBox="0 0 16 23" className="absolute left-[728px] top-[168px] overflow-visible">
            <path d="M0 0L0 20L5.5 15L9 23L12 22L8.5 14L16 14L0 0Z" fill="#18181B" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>

          <div className="absolute inset-x-0 top-[318px] flex flex-col items-center text-center">
            <p className="text-[14px] font-medium leading-[20px] text-[#A65A08]">Custom requests</p>
            <h2 className="mt-[10px] w-[875px] text-[52px] font-medium leading-[60px] tracking-[-1.3px] text-[#18181B]">{HEADING}</h2>
            <p className="mt-[20px] w-[600px] text-[18px] leading-[28px] text-[#52525B]">{BODY}</p>
            <Button href={ROUTES.contact} className="mt-[32px] w-[252px]">
              Make a custom request
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CustomRequest() {
  return (
    <section aria-label="Custom requests" className="relative z-10">
      <Mobile />
      <Desktop />
    </section>
  );
}
