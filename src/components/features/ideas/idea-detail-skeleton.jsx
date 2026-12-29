import { Skeleton } from "@/components/ui/skeleton";

const PARAGRAPH_WIDTHS = [
  "w-full",
  "w-11/12",
  "w-full",
  "w-10/12",
  "w-full",
  "w-3/4",
];

export function IdeaDetailSkeleton() {
  return (
    <article
      aria-label="Memuat detail artikel"
      aria-busy="true"
      className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14"
    >
      <Skeleton className="h-5 w-36" />
      <Skeleton className="mt-8 h-3.5 w-32" />
      <Skeleton className="mt-3 h-9 w-full" />
      <Skeleton className="mt-2 h-9 w-4/5" />
      <Skeleton className="mt-8 aspect-[16/9] w-full rounded-2xl" />
      <div className="mt-10 space-y-4">
        {PARAGRAPH_WIDTHS.map((widthClass, index) => (
          <Skeleton key={index} className={`h-4 ${widthClass}`} />
        ))}
      </div>
    </article>
  );
}
