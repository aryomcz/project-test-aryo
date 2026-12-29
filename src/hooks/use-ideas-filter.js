"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { getAxiosErrorMessage, isRequestCanceled } from "@/lib/axios";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE, DEFAULT_SORT } from "@/lib/constants";
import { normalizePage, normalizePageSize, normalizeSort } from "@/lib/utils";
import { getIdeas } from "@/services/idea.service";

export function useIdeasFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Derive primitive query params so effect dependencies stay stable (rerender-dependencies)
  const page = normalizePage(searchParams.get("page"));
  const size = normalizePageSize(searchParams.get("size"));
  const sort = normalizeSort(searchParams.get("sort"));

  const [ideas, setIdeas] = useState([]);
  const [meta, setMeta] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryTick, setRetryTick] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadIdeas() {
      setIsLoading(true);
      setError(null);

      try {
        const result = await getIdeas({ page, size, sort }, controller.signal);
        if (!controller.signal.aborted) {
          setIdeas(result.data);
          setMeta(result.meta);
        }
      } catch (err) {
        if (controller.signal.aborted || isRequestCanceled(err)) {
          return;
        }
        setError(getAxiosErrorMessage(err));
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadIdeas();

    return () => {
      controller.abort();
    };
  }, [page, size, sort, retryTick]);

  const updateUrlParams = useCallback(
    (updates) => {
      // Clone current params so unrelated keys (e.g. ?bannerUrl=...) stay intact
      const nextParams = new URLSearchParams(searchParams.toString());
      const nextPage = updates.page ?? page;
      const nextSize = updates.size ?? size;
      const nextSort = updates.sort ?? sort;

      nextParams.set("page", String(nextPage));
      nextParams.set("size", String(nextSize));
      nextParams.set("sort", nextSort);

      const queryString = nextParams.toString();
      const targetUrl = queryString ? `${pathname}?${queryString}` : pathname;
      router.push(targetUrl, { scroll: false });
    },
    [page, pathname, router, searchParams, size, sort]
  );

  const setPage = useCallback(
    (nextPage) => {
      const normalized = normalizePage(nextPage);
      if (normalized === page) return;
      updateUrlParams({ page: normalized });
    },
    [page, updateUrlParams]
  );

  const setSize = useCallback(
    (nextSize) => {
      const normalized = normalizePageSize(nextSize);
      if (normalized === size && page === DEFAULT_PAGE) return;
      updateUrlParams({ size: normalized, page: DEFAULT_PAGE });
    },
    [page, size, updateUrlParams]
  );

  const setSort = useCallback(
    (nextSort) => {
      const normalized = normalizeSort(nextSort);
      if (normalized === sort && page === DEFAULT_PAGE) return;
      updateUrlParams({ sort: normalized, page: DEFAULT_PAGE });
    },
    [page, sort, updateUrlParams]
  );

  const resetFilters = useCallback(() => {
    updateUrlParams({
      page: DEFAULT_PAGE,
      size: DEFAULT_PAGE_SIZE,
      sort: DEFAULT_SORT,
    });
  }, [updateUrlParams]);

  const retry = useCallback(() => {
    setRetryTick((prev) => prev + 1);
  }, []);

  return {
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
  };
}
