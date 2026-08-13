"use client";

import { StaggerText } from "@/components/ui/StaggerText";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
  /** Stagger by word (default) or letter */
  staggerBy?: "word" | "letter";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  align = "left",
  staggerBy = "word",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-10 max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--accent)]">
          <StaggerText divideBy="letter" delay={0}>
            {eyebrow}
          </StaggerText>
        </p>
      ) : null}
      <h2 className="font-[family-name:var(--font-display)] text-4xl uppercase tracking-tight text-white md:text-5xl">
        <StaggerText divideBy={staggerBy} delay={eyebrow ? 0.08 : 0}>
          {title}
        </StaggerText>
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-white/60">
          <StaggerText divideBy="word" delay={0.18}>
            {description}
          </StaggerText>
        </p>
      ) : null}
    </div>
  );
}
