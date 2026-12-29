"use client";

import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { PAGE_SIZE_OPTIONS, SORT_OPTIONS } from "@/lib/constants";

const SIZE_SELECT_OPTIONS = PAGE_SIZE_OPTIONS.map((value) => ({
  value,
  label: String(value),
}));

export function IdeasControls({
  meta,
  size,
  sort,
  isLoading,
  onSizeChange,
  onSortChange,
}) {
  const showStatusSkeleton = isLoading && !meta;
  const statusText =
    meta && meta.total > 0
      ? `Showing ${meta.from ?? 1} - ${meta.to ?? meta.total} of ${meta.total}`
      : "Showing 0 of 0";

  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      {showStatusSkeleton ? (
        <Skeleton className="h-5 w-44" />
      ) : (
        <p className="text-sm font-medium text-[#333333]" aria-live="polite">
          {statusText}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4 sm:gap-6">
        <div className="flex items-center gap-2.5 text-sm font-medium text-[#333333]">
          <span id="ideas-page-size-label" className="whitespace-nowrap">
            Show per page:
          </span>
          <Select
            id="ideas-page-size"
            labelId="ideas-page-size-label"
            value={size}
            options={SIZE_SELECT_OPTIONS}
            onValueChange={(value) => onSizeChange(Number(value))}
            wrapperClassName="w-[88px]"
          />
        </div>

        <div className="flex items-center gap-2.5 text-sm font-medium text-[#333333]">
          <span id="ideas-sort-by-label" className="whitespace-nowrap">
            Sort by:
          </span>
          <Select
            id="ideas-sort-by"
            labelId="ideas-sort-by-label"
            value={sort}
            options={SORT_OPTIONS}
            onValueChange={onSortChange}
            wrapperClassName="w-[126px]"
          />
        </div>
      </div>
    </div>
  );
}
