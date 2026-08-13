"use client";

import { useLenis } from "lenis/react";
import { useEffect } from "react";

function isScrollAllowedTarget(target: EventTarget | null) {
  if (!(target instanceof Element)) return false;
  return Boolean(target.closest("[data-scroll-lock-allow]"));
}

/** Locks page scroll (Lenis + overflow) while `locked` is true; nested allow zones still scroll. */
export function useScrollLock(locked: boolean) {
  const lenis = useLenis();

  useEffect(() => {
    if (!locked) return;

    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    lenis?.stop();

    const blockPageScroll = (e: WheelEvent | TouchEvent) => {
      if (isScrollAllowedTarget(e.target)) return;
      e.preventDefault();
    };

    window.addEventListener("wheel", blockPageScroll, { passive: false });
    window.addEventListener("touchmove", blockPageScroll, { passive: false });

    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
      lenis?.start();
      window.removeEventListener("wheel", blockPageScroll);
      window.removeEventListener("touchmove", blockPageScroll);
    };
  }, [locked, lenis]);
}
