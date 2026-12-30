"use client";

import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn, getPaginationRange } from "@/lib/utils";

const SKELETON_SLOTS = Array.from({ length: 7 }, (_, index) => index);

export function IdeasPagination({
  currentPage,
  lastPage,
  isLoading,
  onPageChange,
}) {
  if (isLoading && lastPage <= 1) {
    return (
      <div className="mt-12 flex flex-nowrap items-center justify-center gap-1 sm:gap-1.5">
        {SKELETON_SLOTS.map((index) => (
          <Skeleton
            key={index}
            className="h-8 w-8 shrink-0 rounded-lg sm:h-9 sm:w-9"
          />
        ))}
      </div>
    );
  }

  if (lastPage <= 1) {
    return null;
  }

  const pages = getPaginationRange(currentPage, lastPage, 5);
  const mobilePages = new Set(getPaginationRange(currentPage, lastPage, 3));
  const isFirst = currentPage <= 1;
  const isLast = currentPage >= lastPage;

  const navBtnClasses =
    "inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#222222] transition-colors hover:bg-neutral-100 hover:text-[#FF6600] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6600]/60 disabled:cursor-not-allowed disabled:text-neutral-300 disabled:hover:bg-transparent disabled:hover:text-neutral-300 sm:h-9 sm:w-9";

  return (
    <nav
      aria-label="Pagination"
      className="mt-12 flex flex-nowrap items-center justify-center gap-1 sm:gap-1.5"
    >
      <button
        type="button"
        aria-label="First page"
        disabled={isFirst || isLoading}
        onClick={() => onPageChange(1)}
        className={navBtnClasses}
      >
        <ChevronsLeft aria-hidden="true" className="h-4 w-4" />
      </button>

      <button
        type="button"
        aria-label="Previous page"
        disabled={isFirst || isLoading}
        onClick={() => onPageChange(currentPage - 1)}
        className={navBtnClasses}
      >
        <ChevronLeft aria-hidden="true" className="h-4 w-4" />
      </button>

      {pages.map((pageNumber) => {
        const isActive = pageNumber === currentPage;
        const isVisibleOnMobile = mobilePages.has(pageNumber);
        return (
          <button
            key={pageNumber}
            type="button"
            aria-label={`Page ${pageNumber}`}
            aria-current={isActive ? "page" : undefined}
            disabled={isLoading && !isActive}
            onClick={() => onPageChange(pageNumber)}
            className={cn(
              isVisibleOnMobile ? "inline-flex" : "hidden sm:inline-flex",
              "h-8 min-w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg px-2 text-sm font-medium transition-colors sm:h-9 sm:min-w-9 sm:px-2.5",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6600]/60 disabled:cursor-not-allowed",
              isActive
                ? "bg-[#FF6600] text-white shadow-sm"
                : "text-[#222222] hover:bg-neutral-100 hover:text-[#FF6600]"
            )}
          >
            {pageNumber}
          </button>
        );
      })}

      <button
        type="button"
        aria-label="Next page"
        disabled={isLast || isLoading}
        onClick={() => onPageChange(currentPage + 1)}
        className={navBtnClasses}
      >
        <ChevronRight aria-hidden="true" className="h-4 w-4" />
      </button>

      <button
        type="button"
        aria-label="Last page"
        disabled={isLast || isLoading}
        onClick={() => onPageChange(lastPage)}
        className={navBtnClasses}
      >
        <ChevronsRight aria-hidden="true" className="h-4 w-4" />
      </button>
    </nav>
  );
}
