import { DEFAULT_BANNER_IMAGE_PATH } from "@/lib/constants";
import { sanitizeBannerUrl } from "@/lib/sanitize";

export const DEFAULT_BANNER_CONFIG = {
  imageUrl: process.env.NEXT_PUBLIC_BANNER_IMAGE_URL || DEFAULT_BANNER_IMAGE_PATH,
  title: process.env.NEXT_PUBLIC_BANNER_TITLE || "Ideas",
  subtitle: process.env.NEXT_PUBLIC_BANNER_SUBTITLE || "Where all our great things begin",
  isOverride: false,
};

/**
 * Resolve banner configuration with optional sanitized ?bannerUrl= override.
 * @param {string | null | undefined} bannerUrlOverride
 * @returns {{ imageUrl: string, title: string, subtitle: string, isOverride: boolean }}
 */
export function resolveBannerConfig(bannerUrlOverride) {
  const safeOverride = sanitizeBannerUrl(bannerUrlOverride);

  if (!safeOverride) {
    return DEFAULT_BANNER_CONFIG;
  }

  return {
    ...DEFAULT_BANNER_CONFIG,
    imageUrl: safeOverride,
    isOverride: true,
  };
}
