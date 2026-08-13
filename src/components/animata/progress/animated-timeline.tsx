"use client";

import type React from "react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export type TimelineEvent = {
  id: string;
  title: string;
  description?: string;
  date?: string;
  [key: string]: unknown;
};

type TimelineStyles = {
  lineColor: string;
  activeLineColor: string;
  dotColor: string;
  activeDotColor: string;
  activeDotForeground: string;
  dotSize: string;
  titleColor: string;
  activeTitleColor: string;
};

const DOT_DURATION = 0.12;
const LINE_DURATION = 0.15;
const STAGGER = 0.08;
const LINE_OFFSET = 0.04;

function computeDelays(
  index: number,
  active: number | null,
  prev: number | null,
): { dotDelay: number; lineDelay: number } {
  const a = active ?? -1;
  const p = prev ?? -1;

  if (a > p) {
    if (p < 0) {
      return {
        dotDelay: index * STAGGER,
        lineDelay: index * STAGGER + LINE_OFFSET,
      };
    }
    return {
      dotDelay: index > p ? (index - p) * STAGGER : 0,
      lineDelay:
        index === p ? 0 : index > p ? (index - p) * STAGGER + LINE_OFFSET : 0,
    };
  }

  if (a < p) {
    return {
      dotDelay: index <= p && index > a ? (p - index) * STAGGER : 0,
      lineDelay:
        index >= Math.max(a, 0) && index < p
          ? (p - 1 - index) * STAGGER + LINE_OFFSET
          : 0,
    };
  }

  return { dotDelay: 0, lineDelay: 0 };
}

const defaultStyles: TimelineStyles = {
  lineColor: "#d1d5db",
  activeLineColor: "#22c55e",
  dotColor: "#d1d5db",
  activeDotColor: "#22c55e",
  activeDotForeground: "#05070a",
  dotSize: "2rem",
  titleColor: "inherit",
  activeTitleColor: "#22c55e",
};

/**
 * Horizontal adaptation of Animata Animated Timeline
 * https://animata.design/docs/progress/animatedtimeline
 *
 * Progress fills left→right up to the active index with staggered
 * dot/line transitions (extend + retract cascades).
 */
export function HorizontalAnimatedTimeline({
  events,
  className,
  styles: customStyles,
  activeIndex = 0,
  onSelect,
  renderLabel,
}: {
  events: TimelineEvent[];
  className?: string;
  styles?: Partial<TimelineStyles>;
  activeIndex?: number;
  onSelect?: (event: TimelineEvent, index: number) => void;
  renderLabel?: (event: TimelineEvent, index: number) => React.ReactNode;
}) {
  const styles = { ...defaultStyles, ...customStyles };
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [prev, setPrev] = useState<number | null>(null);
  const visualRef = useRef<number | null>(activeIndex);

  const visualActive = hoverIndex ?? activeIndex;

  const commitVisual = (next: number | null) => {
    setPrev(visualRef.current);
    visualRef.current = next;
    setHoverIndex(next === activeIndex ? null : next);
  };

  // When selection changes without hover, cascade from previous selection.
  useEffect(() => {
    if (hoverIndex !== null) return;
    if (visualRef.current === activeIndex) return;
    setPrev(visualRef.current);
    visualRef.current = activeIndex;
  }, [activeIndex, hoverIndex]);

  return (
    <div
      className={cn("relative w-full py-1", className)}
      onMouseLeave={() => {
        setPrev(visualRef.current);
        visualRef.current = activeIndex;
        setHoverIndex(null);
      }}
    >
      <div className="relative flex items-start">
        {events.map((event, index) => {
          const isLast = index === events.length - 1;
          const isDotActive = visualActive !== null && index <= visualActive;
          const isLineActive = visualActive !== null && index < visualActive;
          const isCurrent = visualActive === index;
          const { dotDelay, lineDelay } = computeDelays(
            index,
            visualActive,
            prev,
          );

          const label = renderLabel
            ? renderLabel(event, index)
            : String(index + 1).padStart(2, "0");

          return (
            <div
              key={event.id}
              className="relative flex min-w-[4.5rem] flex-1 flex-col items-center"
            >
              <div className="relative flex w-full items-center justify-center">
                {!isLast ? (
                  <div
                    className="absolute left-1/2 top-1/2 z-0 h-1 w-full -translate-y-1/2"
                    style={{ backgroundColor: styles.lineColor }}
                  >
                    <div
                      className="h-full w-full origin-left"
                      style={{
                        backgroundColor: styles.activeLineColor,
                        transform: isLineActive ? "scaleX(1)" : "scaleX(0)",
                        transitionProperty: "transform",
                        transitionDuration: `${LINE_DURATION}s`,
                        transitionDelay: `${lineDelay}s`,
                        transitionTimingFunction: "ease-in-out",
                      }}
                    />
                  </div>
                ) : null}

                <button
                  type="button"
                  onMouseEnter={() => commitVisual(index)}
                  onFocus={() => commitVisual(index)}
                  onClick={() => onSelect?.(event, index)}
                  aria-pressed={activeIndex === index}
                  aria-label={`${event.title}`}
                  className="relative z-10 flex flex-col items-center gap-2"
                >
                  <span
                    className="flex items-center justify-center rounded-full border-4 font-[family-name:var(--font-agent)] text-[10px] font-semibold"
                    style={{
                      width: styles.dotSize,
                      height: styles.dotSize,
                      borderColor: isDotActive
                        ? styles.activeDotColor
                        : styles.dotColor,
                      backgroundColor: isDotActive
                        ? styles.activeDotColor
                        : "#07090d",
                      color: isDotActive
                        ? styles.activeDotForeground
                        : styles.titleColor,
                      transform: isCurrent
                        ? "scale(1.22)"
                        : isDotActive
                          ? "scale(1.08)"
                          : "scale(1)",
                      boxShadow: isCurrent
                        ? `0 0 18px color-mix(in oklab, ${styles.activeDotColor} 45%, transparent)`
                        : undefined,
                      transitionProperty:
                        "background-color, border-color, transform, color, box-shadow",
                      transitionDuration: `${DOT_DURATION}s`,
                      transitionDelay: `${dotDelay}s`,
                      transitionTimingFunction: "ease",
                    }}
                  >
                    {label}
                  </span>
                  {event.title ? (
                    <span
                      className="hidden max-w-[6rem] truncate text-center font-[family-name:var(--font-agent)] text-[9px] uppercase tracking-[0.16em] sm:block"
                      style={{
                        color: isDotActive
                          ? styles.activeTitleColor
                          : styles.titleColor,
                        transitionProperty: "color",
                        transitionDuration: `${DOT_DURATION}s`,
                        transitionDelay: `${dotDelay}s`,
                      }}
                    >
                      {event.title}
                    </span>
                  ) : null}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
