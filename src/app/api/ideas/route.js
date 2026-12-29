import axios from "axios";
import { NextResponse } from "next/server";
import { getAxiosErrorMessage } from "@/lib/axios";
import { normalizePage, normalizePageSize, normalizeSort } from "@/lib/utils";
import { fetchUpstreamIdeas } from "@/services/idea.service";

export async function GET(request) {
  const searchParams = request.nextUrl.searchParams;

  // Cheap synchronous normalization before awaiting upstream call (async-cheap-condition-before-await)
  const page = normalizePage(
    searchParams.get("page") ?? searchParams.get("page[number]")
  );
  const size = normalizePageSize(
    searchParams.get("size") ?? searchParams.get("page[size]")
  );
  const sort = normalizeSort(searchParams.get("sort"));

  try {
    const result = await fetchUpstreamIdeas({ page, size, sort });

    return NextResponse.json(result, {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    });
  } catch (error) {
    const isTimeout = axios.isAxiosError(error) && error.code === "ECONNABORTED";
    const upstreamStatus = axios.isAxiosError(error) ? error.response?.status : undefined;
    const status = isTimeout
      ? 504
      : upstreamStatus && upstreamStatus >= 400 && upstreamStatus < 600
        ? upstreamStatus
        : 502;

    return NextResponse.json(
      { error: getAxiosErrorMessage(error) },
      { status }
    );
  }
}
