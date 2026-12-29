import { cn } from "@/lib/utils";

const VARIANT_CLASSES = {
  primary:
    "bg-[#FF6600] text-white hover:bg-[#E65C00] active:bg-[#CC5200] shadow-sm",
  outline:
    "border border-[#D9D9D9] bg-white text-[#1A1A1A] hover:border-[#FF6600] hover:text-[#FF6600]",
  ghost:
    "bg-transparent text-[#1A1A1A] hover:bg-neutral-100 hover:text-[#FF6600]",
};

const SIZE_CLASSES = {
  sm: "h-9 px-3.5 text-sm rounded-lg",
  md: "h-10 px-5 text-sm rounded-full",
  icon: "h-9 w-9 p-0 rounded-lg",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 font-medium transition-colors duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6600]/60 focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-45",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    />
  );
}
