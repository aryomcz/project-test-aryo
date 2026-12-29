import axios from "axios";
import { NextResponse } from "next/server";
import { getAxiosErrorMessage } from "@/lib/axios";
import { isValidSlug } from "@/lib/utils";
import { fetchUpstreamIdeaBySlug } from "@/services/idea.service";

export async function GET(_request, { params }) {
  const { slug } = await params;

  // Validate slug cheaply before hitting upstream API (async-cheap-condition-before-await)
  if (!isValidSlug(slug)) {
    return NextResponse.json({ error: "Invalid article slug" }, { status: 400 });
  }

  try {
    const detail = await fetchUpstreamIdeaBySlug(slug);

    if (!detail) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }

    return NextResponse.json(
      { data: detail },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=120, stale-while-revalidate=600",
        },
      }
    );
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
