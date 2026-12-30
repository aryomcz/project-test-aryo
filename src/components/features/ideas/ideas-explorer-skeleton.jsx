import { IdeaCardSkeleton } from "@/components/features/ideas/idea-card-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

const SKELETON_CARDS = Array.from({ length: 8 }, (_, index) => index);
const SKELETON_PAGES = Array.from({ length: 7 }, (_, index) => index);

export function IdeasExplorerSkeleton() {
  return (
    <section
      aria-label="Memuat daftar artikel"
      aria-busy="true"
      className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-14"
    >
      {/* Controls bar skeleton */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Skeleton className="h-5 w-44" />
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2.5">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-24 rounded-full" />
          </div>
          <div className="flex items-center gap-2.5">
            <Skeleton className="h-4 w-14" />
            <Skeleton className="h-10 w-32 rounded-full" />
          </div>
        </div>
      </div>

      {/* Card grid skeleton */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SKELETON_CARDS.map((index) => (
          <IdeaCardSkeleton key={index} />
        ))}
      </div>

      {/* Pagination skeleton */}
      <div className="mt-12 flex flex-nowrap items-center justify-center gap-1 sm:gap-1.5">
        {SKELETON_PAGES.map((index) => (
          <Skeleton
            key={index}
            className="h-8 w-8 shrink-0 rounded-lg sm:h-9 sm:w-9"
          />
        ))}
      </div>
    </section>
  );
}
