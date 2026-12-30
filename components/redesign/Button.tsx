import Link from "next/link";
import { ArrowRight } from "@/components/redesign/icons";

// Figma: Button (1:9770). 56px pill, Geist 500 16/24, 24px arrow, 12px gap.
type Variant = "primary" | "outline";

const styles: Record<Variant, string> = {
  primary: "bg-brand-500 text-[#09090B] hover:bg-brand-600",
  outline: "text-[#A65A08] shadow-[0_0_0_1px_#3F3F46] hover:bg-[#FFF6EB]",
};
const arrow: Record<Variant, string> = {
  primary: "text-[#09090B]",
  outline: "text-[#E07E0B]",
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex h-[56px] items-center justify-center gap-[12px] whitespace-nowrap rounded-full px-[20px] font-geist text-[16px] font-medium leading-[24px] transition-colors duration-200 ${styles[variant]} ${className}`}
    >
      {children}
      <ArrowRight
        width={24}
        height={24}
        className={`transition-transform duration-200 group-hover:translate-x-[2px] ${arrow[variant]}`}
      />
    </Link>
  );
}
