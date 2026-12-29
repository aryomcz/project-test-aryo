"use client";

import { useCallback, useRef } from "react";
import { IdeaGrid } from "@/components/features/ideas/idea-grid";
import { IdeasControls } from "@/components/features/ideas/ideas-controls";
import { IdeasPagination } from "@/components/features/ideas/ideas-pagination";
import { useIdeasFilter } from "@/hooks/use-ideas-filter";

export function IdeasExplorer() {
  const sectionRef = useRef(null);
  const {
    page,
    size,
    sort,
    ideas,
    meta,
    isLoading,
    error,
    setPage,
    setSize,
    setSort,
    resetFilters,
    retry,
  } = useIdeasFilter();

  const handlePageChange = useCallback(
    (nextPage) => {
      setPage(nextPage);
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [setPage]
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Daftar artikel Ideas"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-12 sm:px-8 sm:py-14"
    >
      <IdeasControls
        meta={meta}
        size={size}
        sort={sort}
        isLoading={isLoading}
        onSizeChange={setSize}
        onSortChange={setSort}
      />

      <IdeaGrid
        ideas={ideas}
        size={size}
        isLoading={isLoading}
        error={error}
        onRetry={retry}
        onResetFilters={resetFilters}
      />

      {!error ? (
        <IdeasPagination
          currentPage={page}
          lastPage={meta?.last_page ?? 1}
          isLoading={isLoading}
          onPageChange={handlePageChange}
        />
      ) : null}
    </section>
  );
}
