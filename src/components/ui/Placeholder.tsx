"use client";

import { cn } from "@/lib/cn";

type PlaceholderProps = {
  label: string;
  className?: string;
  aspect?: "square" | "portrait" | "wide" | "hero" | "auto";
  tone?: string;
};

const aspectMap = {
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  wide: "aspect-[16/9]",
  hero: "aspect-[16/10] min-h-[70vh]",
  auto: "",
};

export function Placeholder({
  label,
  className,
  aspect = "auto",
  tone = "#1a2330",
}: PlaceholderProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden border border-white/10",
        "bg-[linear-gradient(135deg,rgba(255,255,255,0.06),rgba(255,255,255,0.01))]",
        aspectMap[aspect],
        className,
      )}
      style={{ backgroundColor: tone }}
      aria-label={`Placeholder: ${label}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
        <span className="rounded-sm border border-dashed border-white/25 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
          placeholder
        </span>
        <span className="max-w-[16rem] text-sm font-medium tracking-wide text-white/80">
          {label}
        </span>
      </div>
    </div>
  );
}
