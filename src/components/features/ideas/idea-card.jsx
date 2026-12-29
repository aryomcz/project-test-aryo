"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Skeleton } from "@/components/ui/skeleton";
import { buildIdeaImageCandidates, cn, formatPublishedDate } from "@/lib/utils";

export function IdeaCard({ idea, index = 0 }) {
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
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.03, 0.24), ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="group flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition-shadow duration-200 hover:shadow-[0_10px_28px_rgba(0,0,0,0.12)] [contain-intrinsic-size:auto_320px] [content-visibility:auto]"
    >
      <Link
        href={`/ideas/${encodeURIComponent(idea.slug)}`}
        className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF6600]"
      >
        <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-neutral-100">
          {!isLoaded ? (
            <Skeleton className="absolute inset-0 h-full w-full rounded-none" />
          ) : null}
          {/* Arbitrary upstream/content image hosts use 4-tier fallback; native <img> supports lazy loading & onError switching */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imgRef}
            src={currentSrc}
            alt={idea.title}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoadedSrc(currentSrc)}
            onError={handleError}
            className={cn(
              "h-full w-full object-cover object-center transition-all duration-300 group-hover:scale-[1.03]",
              isLoaded ? "opacity-100" : "opacity-0"
            )}
          />
        </div>

        <div className="flex flex-1 flex-col p-5">
          <time
            dateTime={idea.published_at}
            className="text-xs font-medium uppercase tracking-wide text-[#8C8C8C]"
          >
            {formattedDate}
          </time>
          <h2 className="mt-2 line-clamp-3 text-[17px] font-semibold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#FF6600]">
            {idea.title}
          </h2>
        </div>
      </Link>
    </motion.article>
  );
}
