"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { cn } from "@/lib/cn";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type StaggerChildrenProps = {
  children: React.ReactNode;
  className?: string;
  selector?: string;
  y?: number;
};

/** Staggers direct children with scrub so the cascade reverses on scroll-up. */
export function StaggerChildren({
  children,
  className,
  selector = ":scope > *",
  y = 40,
}: StaggerChildrenProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const items = root.querySelectorAll(selector);
      if (!items.length) return;

      gsap.fromTo(
        items,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: {
            trigger: root,
            start: "top 88%",
            end: "top 45%",
            scrub: 0.7,
          },
        },
      );
    },
    { scope: ref, dependencies: [selector, y] },
  );

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
