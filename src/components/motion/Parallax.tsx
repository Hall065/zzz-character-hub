"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /** Pixel travel across the trigger range (positive = moves down while scrolling down) */
  speed?: number;
  start?: string;
  end?: string;
};

/** Scroll-linked parallax — reverses on scroll-up via scrub. */
export function Parallax({
  children,
  className,
  speed = 80,
  start = "top bottom",
  end = "bottom top",
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      gsap.fromTo(
        el,
        { y: -speed },
        {
          y: speed,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start,
            end,
            scrub: true,
          },
        },
      );
    },
    { scope: ref, dependencies: [speed, start, end] },
  );

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
