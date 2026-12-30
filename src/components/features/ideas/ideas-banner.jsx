"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { DEFAULT_BANNER_CONFIG, resolveBannerConfig } from "@/config/banner";

// Hoisted diagonal slant SVG overlay so any rectangular CMS image gets a clean slanted edge (rendering-hoist-jsx)
const BANNER_SLANT_SVG = (
  <svg
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
    aria-hidden="true"
    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 block h-14 w-full sm:h-20 lg:h-28"
  >
    <polygon points="0,98 100,0 100,100 0,100" fill="#FFFFFF" />
  </svg>
);

function BannerFrame({ title, subtitle, imageUrl }) {
  const prefersReducedMotion = useReducedMotion();
  const [failedImageUrl, setFailedImageUrl] = useState(null);

  const effectiveImageUrl =
    failedImageUrl === imageUrl ? DEFAULT_BANNER_CONFIG.imageUrl : imageUrl;

  // Use window scrollY so parallax starts immediately at y=0 (no dead zone from the 72px fixed header)
  const { scrollY } = useScroll();

  // Parallax depth: image drifts slower with subtle zoom, text stays crisp and slides behind the z-20 slanted edge
  const imageY = useTransform(
    scrollY,
    [0, 420],
    prefersReducedMotion ? [0, 0] : [0, 110]
  );
  const imageScale = useTransform(
    scrollY,
    [0, 420],
    prefersReducedMotion ? [1, 1] : [1.06, 1.14]
  );
  const textY = useTransform(
    scrollY,
    [0, 420],
    prefersReducedMotion ? [0, 0] : [0, 240]
  );

  return (
    <section
      aria-label={`${title} banner`}
      className="relative flex h-[300px] w-full items-center justify-center overflow-hidden bg-[#3F4247] sm:h-[360px] lg:h-[420px]"
    >
      {/* Oversized parallax image layer so top/bottom never expose container gap */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-x-0 -inset-y-20 z-0 will-change-transform"
      >
        {/* Arbitrary CMS/?bannerUrl= hosts cannot be statically whitelisted for next/image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={effectiveImageUrl}
          alt=""
          aria-hidden="true"
          onError={() => {
            if (imageUrl !== DEFAULT_BANNER_CONFIG.imageUrl) {
              setFailedImageUrl(imageUrl);
            }
          }}
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Dark scrim ensures WCAG AA text contrast over arbitrary CMS images */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-black/45"
      />

      {/* Parallax text layer: stays opaque so it visibly tucks behind the slanted bottom edge */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 mx-auto max-w-2xl px-6 pb-8 text-center text-white will-change-transform sm:pb-12"
      >
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[54px]">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-2.5 text-base font-normal text-white/90 sm:text-lg lg:text-xl">
            {subtitle}
          </p>
        ) : null}
      </motion.div>

      {BANNER_SLANT_SVG}
    </section>
  );
}

function BannerWithQuery({ title, subtitle, imageUrl }) {
  const searchParams = useSearchParams();
  const resolved = resolveBannerConfig(searchParams.get("bannerUrl"));

  return (
    <BannerFrame
      title={title ?? resolved.title}
      subtitle={subtitle ?? resolved.subtitle}
      imageUrl={resolved.isOverride ? resolved.imageUrl : imageUrl ?? resolved.imageUrl}
    />
  );
}

export function IdeasBanner({
  title = DEFAULT_BANNER_CONFIG.title,
  subtitle = DEFAULT_BANNER_CONFIG.subtitle,
  imageUrl = DEFAULT_BANNER_CONFIG.imageUrl,
  allowQueryOverride = false,
}) {
  if (!allowQueryOverride) {
    return (
      <BannerFrame title={title} subtitle={subtitle} imageUrl={imageUrl} />
    );
  }

  return (
    <Suspense
      fallback={
        <BannerFrame title={title} subtitle={subtitle} imageUrl={imageUrl} />
      }
    >
      <BannerWithQuery title={title} subtitle={subtitle} imageUrl={imageUrl} />
    </Suspense>
  );
}
