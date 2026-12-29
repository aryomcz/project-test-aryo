import {
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
  DEFAULT_SORT,
  FALLBACK_THUMBNAIL_PATH,
  VALID_PAGE_SIZE_SET,
  VALID_SORT_SET,
} from "@/lib/constants";

// Hoisted module-level RegExps (js-hoist-regexp)
const IMG_SRC_REGEX = /<img[^>]+src=["']([^"']+)["']/gi;
const SAFE_SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/i;
const DATE_SPACE_REGEX = " ";

const DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

/**
 * Join truthy CSS class names.
 * @param {...(string | false | null | undefined)} classes
 * @returns {string}
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

/**
 * Normalize page number to a positive integer.
 * @param {string | number | null | undefined} raw
 * @returns {number}
 */
export function normalizePage(raw) {
  if (raw === null || raw === undefined || raw === "") {
    return DEFAULT_PAGE;
  }

  const parsed = typeof raw === "number" ? raw : Number.parseInt(raw, 10);
  if (!Number.isInteger(parsed) || parsed < 1) {
    return DEFAULT_PAGE;
  }

  return parsed;
}

/**
 * Normalize items-per-page value against allowed options [10, 20, 50].
 * @param {string | number | null | undefined} raw
 * @returns {number}
 */
export function normalizePageSize(raw) {
  if (raw === null || raw === undefined || raw === "") {
    return DEFAULT_PAGE_SIZE;
  }

  const parsed = typeof raw === "number" ? raw : Number.parseInt(raw, 10);
  if (VALID_PAGE_SIZE_SET.has(parsed)) {
    return parsed;
  }

  return DEFAULT_PAGE_SIZE;
}

/**
 * Normalize sort value against allowed options (-published_at, published_at).
 * @param {string | null | undefined} raw
 * @returns {string}
 */
export function normalizeSort(raw) {
  if (!raw) {
    return DEFAULT_SORT;
  }

  const trimmed = raw.trim();
  if (VALID_SORT_SET.has(trimmed)) {
    return trimmed;
  }

  return DEFAULT_SORT;
}

/**
 * Validate article slug format.
 * @param {string} slug
 * @returns {boolean}
 */
export function isValidSlug(slug) {
  if (!slug || slug.length > 255) {
    return false;
  }
  return SAFE_SLUG_REGEX.test(slug);
}

/**
 * Extract the first valid image URL from raw HTML content, preferring non-assets.suitdev.com hosts.
 * @param {string | null | undefined} html
 * @returns {string | null}
 */
export function extractFirstContentImageUrl(html) {
  if (!html) return null;

  IMG_SRC_REGEX.lastIndex = 0;
  let firstValidUrl = null;
  let match = null;

  while ((match = IMG_SRC_REGEX.exec(html)) !== null) {
    const candidate = match[1]?.trim();
    if (!candidate) continue;

    try {
      const parsed = new URL(candidate);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
        continue;
      }

      const normalized = parsed.toString();
      if (!firstValidUrl) {
        firstValidUrl = normalized;
      }

      // Prefer non-assets.suitdev.com URLs since assets.suitdev.com currently returns HTTP 403
      if (parsed.hostname !== "assets.suitdev.com") {
        return normalized;
      }
    } catch {
      continue;
    }
  }

  return firstValidUrl;
}

/**
 * Build deduplicated thumbnail fallback candidates for an idea card.
 * @param {{ medium_image?: Array<{ url?: string }>, small_image?: Array<{ url?: string }>, fallback_image_url?: string | null }} idea
 * @returns {string[]}
 */
export function buildIdeaImageCandidates(idea) {
  const seen = new Set();
  const candidates = [];

  const rawCandidates = [
    idea.medium_image?.[0]?.url,
    idea.small_image?.[0]?.url,
    idea.fallback_image_url,
    FALLBACK_THUMBNAIL_PATH,
  ];

  for (const url of rawCandidates) {
    const trimmed = url?.trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    candidates.push(trimmed);
  }

  return candidates;
}

/**
 * Format published_at string to uppercase "D MONTH YYYY" format.
 * @param {string} dateStr
 * @returns {string}
 */
export function formatPublishedDate(dateStr) {
  if (!dateStr) return "";

  const isoCandidate = dateStr.includes("T")
    ? dateStr
    : dateStr.replace(DATE_SPACE_REGEX, "T");
  const date = new Date(isoCandidate);

  if (Number.isNaN(date.getTime())) {
    return dateStr.toUpperCase();
  }

  const parts = DATE_FORMATTER.formatToParts(date);
  const day = parts.find((part) => part.type === "day")?.value ?? "";
  const month = parts.find((part) => part.type === "month")?.value ?? "";
  const year = parts.find((part) => part.type === "year")?.value ?? "";

  if (!day || !month || !year) {
    return DATE_FORMATTER.format(date).toUpperCase();
  }

  return `${day} ${month} ${year}`.toUpperCase();
}

/**
 * Compute contiguous pagination page numbers centered around currentPage.
 * @param {number} currentPage
 * @param {number} lastPage
 * @param {number} [maxVisible=5]
 * @returns {number[]}
 */
export function getPaginationRange(currentPage, lastPage, maxVisible = 5) {
  const safeLast = Math.max(1, lastPage);
  const safeCurrent = Math.min(Math.max(1, currentPage), safeLast);
  const windowSize = Math.min(Math.max(1, maxVisible), safeLast);

  const half = Math.floor(windowSize / 2);
  let start = safeCurrent - half;
  let end = start + windowSize - 1;

  if (start < 1) {
    start = 1;
    end = windowSize;
  } else if (end > safeLast) {
    end = safeLast;
    start = Math.max(1, end - windowSize + 1);
  }

  const pages = [];
  for (let i = start; i <= end; i += 1) {
    pages.push(i);
  }

  return pages;
}
