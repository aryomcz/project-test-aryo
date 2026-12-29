"use client";

import { useEffect, useRef, useState } from "react";
import { HEADER_HIDE_THRESHOLD, HEADER_SCROLL_DELTA } from "@/lib/constants";

export function useScrollHeader() {
  const [isVisible, setIsVisible] = useState(true);
  const [isAtTop, setIsAtTop] = useState(true);
  // Store frequent transient scroll positions in ref to avoid re-renders (rerender-use-ref-transient-values)
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentY = Math.max(window.scrollY, 0);
      const delta = currentY - lastScrollYRef.current;

      // Update state only when derived booleans actually flip (rerender-derived-state)
      const nextAtTop = currentY <= 10;
      setIsAtTop((prev) => (prev === nextAtTop ? prev : nextAtTop));

      if (currentY <= HEADER_HIDE_THRESHOLD) {
        setIsVisible((prev) => (prev ? prev : true));
      } else if (delta > HEADER_SCROLL_DELTA) {
        setIsVisible((prev) => (prev ? false : prev));
      } else if (delta < -HEADER_SCROLL_DELTA) {
        setIsVisible((prev) => (prev ? prev : true));
      }

      lastScrollYRef.current = currentY;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return { isVisible, isAtTop };
}
