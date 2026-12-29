"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { buildIdeaImageCandidates, cn, formatPublishedDate } from "@/lib/utils";

export function IdeaDetailView({ idea }) {
  const candidates = useMemo(() => buildIdeaImageCandidates(idea), [idea]);
  const [candidateIndex, setCandidateIndex] = useState(0);
  const [loadedSrc, setLoadedSrc] = useState(null);
  const imgRef = useRef(null);

  const currentSrc = candidates[candidateIndex] ?? candidates[candidates.length - 1];
  const isLoaded = loadedSrc === currentSrc;
  const formattedDate = formatPublishedDate(idea.published_at);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoadedSrc(currentSrc);
    }
  }, [currentSrc]);

  const handleError = () => {
    if (candidateIndex < candidates.length - 1) {
      setCandidateIndex((prev) => prev + 1);
      return;
    }
    setLoadedSrc(currentSrc);
  };

  return (
    <article className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <Link
        href="/ideas"
        className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-[#666666] transition-colors hover:text-[#FF6600] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6600]/60"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        Kembali ke Ideas
      </Link>

      <header className="mt-8">
        <time
          dateTime={idea.published_at}
          className="text-xs font-semibold uppercase tracking-wider text-[#8C8C8C]"
        >
          {formattedDate}
        </time>
        <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#1A1A1A] sm:text-4xl">
          {idea.title}
        </h1>
      </header>

      <figure className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-neutral-100 shadow-[0_6px_24px_rgba(0,0,0,0.08)]">
        {!isLoaded ? (
          <Skeleton className="absolute inset-0 h-full w-full rounded-none" />
        ) : null}
        {/* Arbitrary upstream/content image hosts use 4-tier fallback */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src={currentSrc}
          alt={idea.title}
          onLoad={() => setLoadedSrc(currentSrc)}
          onError={handleError}
          className={cn(
            "h-full w-full object-cover object-center transition-opacity duration-300",
            isLoaded ? "opacity-100" : "opacity-0"
          )}
        />
      </figure>

      {/* Content HTML is sanitized server-side in idea.service.js */}
      <div
        className="idea-prose mt-10"
        dangerouslySetInnerHTML={{ __html: idea.content }}
      />
    </article>
  );
}
