"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Children,
  cloneElement,
  isValidElement,
  useRef,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/media";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type StaggeredGridProps = {
  children: ReactNode;
  className?: string;
  /**
   * Column count for center-out stagger.
   * Match the desktop `grid-cols-*` of this grid.
   */
  columns?: number;
  /** Rise distance on enter / fall on leave-back. */
  yPercent?: number;
};

type ItemProps = {
  className?: string;
  "data-col"?: number | string;
};

/**
 * Column stagger: enters from below (center-out), exits upward when leaving
 * the viewport; replays every scroll pass.
 * @see https://www.vengenceui.com/components/staggered-grid
 */
export function StaggeredGrid({
  children,
  className,
  columns = 3,
  yPercent = 90,
}: StaggeredGridProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const childCount = Children.count(children);

  const items = Children.map(children, (child, index) => {
    if (!isValidElement(child)) return child;
    const el = child as ReactElement<ItemProps>;
    const existing =
      el.props["data-col"] != null
        ? Number(el.props["data-col"])
        : index % columns;

    return cloneElement(el, {
      "data-col": Number.isFinite(existing) ? existing : index % columns,
      className: cn(
        "staggered-grid-item will-change-[transform,opacity]",
        el.props.className,
      ),
    });
  });

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      const nodes = gsap.utils.toArray<HTMLElement>(
        root.querySelectorAll(":scope > .staggered-grid-item"),
      );
      if (!nodes.length) return;

      // If motion is reduced (or flipped on after hydration), never leave cards
      // stuck at autoAlpha:0 — that blocks clicks entirely.
      if (reducedMotion) {
        gsap.set(nodes, { yPercent: 0, autoAlpha: 1, clearProps: "transform" });
        return;
      }

      const cols: HTMLElement[][] = Array.from({ length: columns }, () => []);
      nodes.forEach((node, i) => {
        const attr = node.getAttribute("data-col");
        const parsed = attr != null ? Number.parseInt(attr, 10) : i % columns;
        const safe = Number.isFinite(parsed)
          ? ((parsed % columns) + columns) % columns
          : i % columns;
        cols[safe]?.push(node);
      });

      const middleColumnIndex = Math.floor(columns / 2);
      gsap.set(nodes, { yPercent, autoAlpha: 0 });

      const enter = () => {
        cols.forEach((columnItems, columnIndex) => {
          if (!columnItems.length) return;
          const delayFactor = Math.abs(columnIndex - middleColumnIndex) * 0.08;
          gsap.to(columnItems, {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.7,
            ease: "sine.out",
            delay: delayFactor,
            overwrite: "auto",
            stagger: 0.05,
          });
        });
      };

      const exitUp = () => {
        cols.forEach((columnItems, columnIndex) => {
          if (!columnItems.length) return;
          const delayFactor = Math.abs(columnIndex - middleColumnIndex) * 0.05;
          gsap.to(columnItems, {
            yPercent: -yPercent * 0.55,
            autoAlpha: 0,
            duration: 0.45,
            ease: "sine.in",
            delay: delayFactor,
            overwrite: "auto",
            stagger: 0.03,
          });
        });
      };

      const exitDown = () => {
        cols.forEach((columnItems, columnIndex) => {
          if (!columnItems.length) return;
          const delayFactor = Math.abs(columnIndex - middleColumnIndex) * 0.05;
          gsap.to(columnItems, {
            yPercent,
            autoAlpha: 0,
            duration: 0.45,
            ease: "sine.in",
            delay: delayFactor,
            overwrite: "auto",
            stagger: 0.03,
          });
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
        gsap.killTweensOf(nodes);
      };
    },
    {
      scope: ref,
      dependencies: [columns, yPercent, reducedMotion, childCount],
    },
  );

  return (
    <div ref={ref} className={cn("staggered-grid", className)}>
      {items}
    </div>
  );
}

export default StaggeredGrid;
