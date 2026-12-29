import { apiClient } from "@/lib/axios";
import { normalizePage, normalizePageSize, normalizeSort } from "@/lib/utils";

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
