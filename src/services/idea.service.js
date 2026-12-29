import { cache } from "react";
import axios from "axios";
import { apiClient, suitmediaClient } from "@/lib/axios";
import { sanitizeHtmlContent } from "@/lib/sanitize";
import {
  extractFirstContentImageUrl,
  normalizePage,
  normalizePageSize,
  normalizeSort,
} from "@/lib/utils";

/**
 * Convert raw upstream idea to lightweight list summary (strips heavy HTML content).
 * @param {object} raw
 * @returns {object}
 */
function toIdeaSummary(raw) {
  return {
    id: raw.id,
    slug: raw.slug,
    title: raw.title,
    published_at: raw.published_at,
    small_image: Array.isArray(raw.small_image) ? raw.small_image : [],
    medium_image: Array.isArray(raw.medium_image) ? raw.medium_image : [],
    fallback_image_url: extractFirstContentImageUrl(raw.content),
  };
}

/**
 * Convert raw upstream idea to sanitized article detail payload.
 * @param {object} raw
 * @returns {object}
 */
function toIdeaDetail(raw) {
  return {
    ...toIdeaSummary(raw),
    content: sanitizeHtmlContent(raw.content || ""),
    created_at: raw.created_at,
    updated_at: raw.updated_at,
  };
}

/**
 * Client-side: fetch paginated ideas via internal Next.js proxy.
 * @param {{ page?: number, size?: number, sort?: string }} params
 * @param {AbortSignal} [signal]
 * @returns {Promise<{ data: Array<object>, meta: object }>}
 */
export async function getIdeas(params = {}, signal) {
  const response = await apiClient.get("/ideas", {
    params: {
      page: normalizePage(params.page),
      size: normalizePageSize(params.size),
      sort: normalizeSort(params.sort),
    },
    signal,
  });

  return response.data;
}

/**
 * Client-side: fetch a single idea detail by slug via internal Next.js proxy.
 * @param {string} slug
 * @param {AbortSignal} [signal]
 * @returns {Promise<{ data: object }>}
 */
export async function getIdeaBySlug(slug, signal) {
  const response = await apiClient.get(`/ideas/${encodeURIComponent(slug)}`, {
    signal,
  });

  return response.data;
}

/**
 * Server-side: fetch ideas directly from Suitmedia backend API.
 * @param {{ page: number, size: number, sort: string }} params
 * @returns {Promise<{ data: Array<object>, meta: object }>}
 */
export async function fetchUpstreamIdeas(params) {
  const query = new URLSearchParams();
  query.set("page[number]", String(params.page));
  query.set("page[size]", String(params.size));
  query.append("append[]", "small_image");
  query.append("append[]", "medium_image");
  query.set("sort", params.sort);

  const response = await suitmediaClient.get(`/ideas?${query.toString()}`);

  const rawItems = Array.isArray(response.data?.data) ? response.data.data : [];
  const meta = response.data?.meta ?? {
    current_page: params.page,
    from: null,
    last_page: 1,
    per_page: params.size,
    to: null,
    total: 0,
  };

  return {
    data: rawItems.map(toIdeaSummary),
    meta,
  };
}

/**
 * Server-side: fetch a single idea detail by slug from Suitmedia backend API.
 * @param {string} slug
 * @returns {Promise<object | null>}
 */
export async function fetchUpstreamIdeaBySlug(slug) {
  const query = new URLSearchParams();
  query.append("append[]", "small_image");
  query.append("append[]", "medium_image");

  try {
    const response = await suitmediaClient.get(
      `/ideas/${encodeURIComponent(slug)}?${query.toString()}`
    );

    if (!response.data?.data) {
      return null;
    }

    return toIdeaDetail(response.data.data);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null;
    }
    throw error;
  }
}

// Per-request deduplication between generateMetadata and detail page (server-cache-react)
export const getCachedUpstreamIdeaBySlug = cache(fetchUpstreamIdeaBySlug);
