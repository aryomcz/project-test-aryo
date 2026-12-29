import axios from "axios";
import { API_TIMEOUT_MS } from "@/lib/constants";

const SUITMEDIA_API_BASE_URL =
  process.env.SUITMEDIA_API_BASE_URL || "https://suitmedia-backend.suitdev.com/api";

// Server-only Axios client so upstream API base URL never enters browser bundles
export const suitmediaClient = axios.create({
  baseURL: SUITMEDIA_API_BASE_URL,
  timeout: API_TIMEOUT_MS,
  headers: {
    Accept: "application/json",
  },
});
