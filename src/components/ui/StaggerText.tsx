"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

const EASE = [0.22, 1, 0.36, 1] as const;

type Phase = "hidden" | "show" | "exit";

const container = (stagger: number, delay: number) => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: stagger,
      delayChildren: delay,
    },
  },
  exit: {
    transition: {
      staggerChildren: stagger * 0.55,
      staggerDirection: -1 as const,
    },
  },
});

const item = {
  hidden: { y: "110%" },
  show: {
    y: "0%",
    transition: { duration: 0.55, ease: EASE },
  },
  /** Continues upward so enter/exit feel like one flow */
  exit: {
    y: "-115%",
    transition: { duration: 0.4, ease: EASE },
  },
};

type StaggerTextProps = {
  children: ReactNode;
  delay?: number;
  divideBy?: "word" | "letter";
  className?: string;
  /** When false (default), replays every time the text re-enters the viewport */
  once?: boolean;
};

/**
 * Vengeance UI–style stagger reveal (word/letter).
 * Enters from below, exits upward; replays on each scroll pass.
 * @see https://www.vengenceui.com/components/stagger-text
 */
export function StaggerText({
  children,
  delay = 0,
  divideBy = "word",
  className,
  once = false,
}: StaggerTextProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { amount: 0.35, once, margin: "0px 0px -6% 0px" });
  const [phase, setPhase] = useState<Phase>("hidden");
  const seen = useRef(false);

  useEffect(() => {
    if (inView) {
      seen.current = true;
      setPhase("show");
      return;
    }
    if (seen.current) setPhase("exit");
  }, [inView]);

  let text: string;
  if (typeof children === "string") {
    text = children;
  } else if (typeof children === "number" || typeof children === "boolean") {
    text = String(children);
  } else {
    return <>{children}</>;
  }

  const parts = divideBy === "letter" ? text.split("") : text.split(" ");
  const stagger = divideBy === "letter" ? 0.02 : 0.05;

  return (
    <motion.span
      ref={ref}
      variants={container(stagger, delay)}
      initial="hidden"
      animate={phase}
      onAnimationComplete={(definition) => {
        if (definition === "exit" && !inView) setPhase("hidden");
      }}
      className={cn("inline-block", className)}
    >
      {parts.map((part, i) => (
        <span
          key={`${part}-${i}`}
          className="relative inline-block overflow-hidden align-top"
        >
          <motion.span
            variants={item}
            className="inline-block will-change-transform"
          >
            {divideBy === "letter"
              ? part === " "
                ? "\u00A0"
                : part
              : `${part}\u00A0`}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

export default StaggerText;
