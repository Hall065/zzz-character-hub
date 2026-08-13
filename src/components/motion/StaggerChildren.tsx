"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/media";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type StaggerChildrenProps = {
  children: React.ReactNode;
  className?: string;
  selector?: string;
  y?: number;
  /** When set, stagger by column from center out (Vengeance Staggered Grid). */
  columns?: number;
};

/** Enter/exit child stagger on every scroll pass; optional center-out columns. */
export function StaggerChildren({
  children,
  className,
  selector = ":scope > *",
  y = 40,
  columns,
}: StaggerChildrenProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || reducedMotion) return;
      const items = Array.from(root.querySelectorAll<HTMLElement>(selector));
      if (!items.length) return;

      const yOut = typeof y === "number" ? y : 40;
      gsap.set(items, { opacity: 0, y: yOut });

      const enter = () => {
        if (columns && columns >= 2) {
          const cols: HTMLElement[][] = Array.from({ length: columns }, () => []);
          items.forEach((node, i) => {
            const attr = node.getAttribute("data-col");
            const parsed = attr != null ? Number.parseInt(attr, 10) : i % columns;
            const safe = Number.isFinite(parsed)
              ? ((parsed % columns) + columns) % columns
              : i % columns;
            cols[safe]?.push(node);
          });
          const middle = Math.floor(columns / 2);
          cols.forEach((columnItems, columnIndex) => {
            if (!columnItems.length) return;
            const delayFactor = Math.abs(columnIndex - middle) * 0.08;
            gsap.to(columnItems, {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: "sine.out",
              delay: delayFactor,
              stagger: 0.05,
              overwrite: "auto",
            });
          });
          return;
        }

        gsap.to(items, {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: "power2.out",
          stagger: 0.08,
          overwrite: "auto",
        });
      };

      const exitUp = () => {
        gsap.to(items, {
          opacity: 0,
          y: -yOut * 0.7,
          duration: 0.4,
          ease: "sine.in",
          stagger: 0.04,
          overwrite: "auto",
        });
      };

      const exitDown = () => {
        gsap.to(items, {
          opacity: 0,
          y: yOut,
          duration: 0.4,
          ease: "sine.in",
          stagger: 0.04,
          overwrite: "auto",
        });
      };

      const trigger = ScrollTrigger.create({
        trigger: root,
        start: "top 88%",
        end: "bottom 12%",
        onEnter: enter,
        onEnterBack: enter,
        onLeave: exitUp,
        onLeaveBack: exitDown,
      });

      return () => {
        trigger.kill();
        gsap.killTweensOf(items);
      };
    },
    { scope: ref, dependencies: [selector, y, columns, reducedMotion] },
  );

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
