"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  y?: number;
  x?: number;
  scale?: number;
  delay?: number;
  /** scrub = scroll-linked both ways; play = one-shot on enter */
  mode?: "scrub" | "play";
};

/**
 * Bidirectional scroll reveal (scrub) or one-shot entrance (play).
 * Scrub reverses naturally when scrolling back up.
 */
export function ScrollReveal({
  children,
  className,
  y = 56,
  x = 0,
  scale = 1,
  delay = 0,
  mode = "scrub",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      if (mode === "scrub") {
        gsap.fromTo(
          el,
          { opacity: 0, y, x, scale: scale === 1 ? 0.98 : scale },
          {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            ease: "none",
            delay,
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              end: "top 55%",
              scrub: 0.65,
            },
          },
        );
      } else {
        gsap.fromTo(
          el,
          { opacity: 0, y, x },
          {
            opacity: 1,
            y: 0,
            x: 0,
            duration: 0.85,
            ease: "power3.out",
            delay,
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play reverse play reverse",
            },
          },
        );
      }
    },
    { scope: ref, dependencies: [mode, y, x, scale, delay] },
  );

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
