"use client";

import { IdeaCard } from "@/components/features/ideas/idea-card";
import { IdeaCardSkeleton } from "@/components/features/ideas/idea-card-skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";

export function IdeaGrid({
  ideas,
  size,
  isLoading,
  error,
  onRetry,
  onResetFilters,
}) {
  if (error) {
    return <ErrorState message={error} onRetry={onRetry} />;
  }

  if (isLoading) {
    const skeletonCount = Math.min(Math.max(size, 4), 12);
    return (
      <div
        aria-label="Memuat kartu artikel"
        aria-busy="true"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {Array.from({ length: skeletonCount }, (_, index) => (
          <IdeaCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (ideas.length === 0) {
    return <EmptyState onAction={onResetFilters} />;
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {ideas.map((idea, index) => (
        <IdeaCard key={idea.id} idea={idea} index={index} />
      ))}
    </div>
  );
}
