"use client";

import Image from "next/image";
import { Placeholder } from "@/components/ui/Placeholder";
import { cn } from "@/lib/cn";

type Aspect = "square" | "portrait" | "wide" | "hero" | "auto";

const aspectMap: Record<Aspect, string> = {
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  wide: "aspect-[16/9]",
  hero: "aspect-[16/10] min-h-[70vh]",
  auto: "",
};

type MediaImageProps = {
  src?: string;
  alt: string;
  label?: string;
  className?: string;
  imgClassName?: string;
  aspect?: Aspect;
  tone?: string;
  priority?: boolean;
  objectFit?: "cover" | "contain";
};

export function MediaImage({
  src,
  alt,
  label,
  className,
  imgClassName,
  aspect = "auto",
  tone = "#1a2330",
  priority = false,
  objectFit = "cover",
}: MediaImageProps) {
  if (!src) {
    return (
      <Placeholder
        label={label ?? alt}
        aspect={aspect}
        tone={tone}
        className={className}
      />
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden border border-white/10",
        aspectMap[aspect],
        className,
      )}
      style={{ backgroundColor: tone }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        loading={priority ? undefined : "lazy"}
        unoptimized={src.endsWith(".gif")}
        className={cn(
          objectFit === "contain" ? "object-contain" : "object-cover",
          imgClassName,
        )}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 800px"
      />
    </div>
  );
}
