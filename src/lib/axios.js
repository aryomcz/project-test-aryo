import axios from "axios";
import { API_TIMEOUT_MS, SUITMEDIA_API_BASE_URL } from "@/lib/constants";

export const apiClient = axios.create({
  baseURL: "/api",
  timeout: API_TIMEOUT_MS,
  headers: {
    Accept: "application/json",
  },
});

export const suitmediaClient = axios.create({
  baseURL: SUITMEDIA_API_BASE_URL,
  timeout: API_TIMEOUT_MS,
  headers: {
    Accept: "application/json",
  },
});

/**
 * Check whether an error originated from a canceled Axios request.
 * @param {unknown} error
 * @returns {boolean}
 */
export function isRequestCanceled(error) {
  if (axios.isCancel(error)) {
    return true;
  }

  return axios.isAxiosError(error) && error.code === "ERR_CANCELED";
}

/**
 * Extract a readable Indonesian error message from an unknown Axios error.
 * @param {unknown} error
 * @returns {string}
 */
export function getAxiosErrorMessage(error) {
  if (axios.isAxiosError(error)) {
    const responseData = error.response?.data;

    if (responseData?.error) {
      return responseData.error;
    }

    if (responseData?.message) {
      return responseData.message;
    }

    if (error.code === "ECONNABORTED") {
      return "Permintaan ke server melebihi batas waktu. Silakan coba lagi.";
    }

    if (!error.response) {
      return "Tidak dapat terhubung ke server. Periksa koneksi internet Anda.";
    }
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "Terjadi kesalahan saat memuat data artikel. Silakan coba lagi.";
}
