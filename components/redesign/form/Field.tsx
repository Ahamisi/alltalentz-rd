// Form fields shared by Contact and Get Talentz (the two Figma forms use the same 48px / 68px boxes).

export const BOX =
  "w-full rounded-[10px] bg-white px-[21px] text-[16px] leading-[20px] text-[#18181B] shadow-[inset_0_0_0_1px_#E4E4E7] outline-none transition-shadow duration-200 placeholder:text-[14px] placeholder:text-[#71717A] hover:shadow-[inset_0_0_0_1px_#A1A1AA] focus:shadow-[inset_0_0_0_1.5px_#A65A08] aria-[invalid=true]:shadow-[inset_0_0_0_1.5px_#DC2626] lg:px-[15px] lg:text-[14px]";
const LABEL = "block text-[14px] font-medium leading-[18px] text-[#18181B] lg:leading-[20px]";

export function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-[12px] lg:gap-[8px]">
      <label id={`${id}-label`} htmlFor={id} className={LABEL}>
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-[12px] leading-[16px] text-[#DC2626]">
          {error}
        </p>
      )}
    </div>
  );
}
