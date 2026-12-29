export const SUITMEDIA_API_BASE_URL = "https://suitmedia-backend.suitdev.com/api";
export const API_TIMEOUT_MS = 15_000;

export const DEFAULT_PAGE = 1;
export const DEFAULT_PAGE_SIZE = 10;
export const DEFAULT_SORT = "-published_at";

export const PAGE_SIZE_OPTIONS = [10, 20, 50];
export const VALID_PAGE_SIZE_SET = new Set(PAGE_SIZE_OPTIONS);

export const SORT_OPTIONS = [
  { value: "-published_at", label: "Newest" },
  { value: "published_at", label: "Oldest" },
];
export const VALID_SORT_SET = new Set(["-published_at", "published_at"]);

export const HEADER_HIDE_THRESHOLD = 80;
export const HEADER_SCROLL_DELTA = 6;

export const DEFAULT_BANNER_IMAGE_PATH = "/images/ideas-banner-default.svg";
export const FALLBACK_THUMBNAIL_PATH = "/images/idea-placeholder.svg";
