import { cn } from "@/lib/utils";

export function Skeleton({ className }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-md bg-neutral-200/80 motion-reduce:animate-none",
        className
      )}
    />
  );
}
