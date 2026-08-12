"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Placeholder } from "@/components/ui/Placeholder";
import { cn } from "@/lib/cn";
import type { Agent, GalleryItem } from "@/types/agent";

function isGif(src?: string) {
  return !!src && /\.gif($|\?)/i.test(src);
}

function tileClass(item: GalleryItem, index: number) {
  const wide =
    item.kind === "splash" ||
    item.kind === "animation" ||
    item.kind === "city";
  if (wide) return "sm:col-span-2 sm:row-span-1 min-h-[14rem]";
  if (index % 5 === 0) return "sm:row-span-2 min-h-[22rem]";
  return "min-h-[16rem]";
}

function GalleryTile({
  item,
  index,
  agent,
  onOpen,
}: {
  item: GalleryItem;
  index: number;
  agent: Agent;
  onOpen: () => void;
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setOffset({
          x: (e.clientX - r.left) / r.width - 0.5,
          y: (e.clientY - r.top) / r.height - 0.5,
        });
      }}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      className={cn(
        "group relative overflow-hidden border text-left",
        tileClass(item, index),
      )}
      style={{
        borderColor: `color-mix(in oklab, ${agent.theme.primary} 22%, transparent)`,
      }}
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
    >
      {item.src ? (
        <div
          className="absolute inset-[-6%] h-[112%] w-[112%] will-change-transform transition-transform duration-300 ease-out"
          style={{
            transform: `translate(${offset.x * 14}px, ${offset.y * 12}px)`,
          }}
        >
          <Image
            src={item.src}
            alt={`${agent.codename} · ${item.label}`}
            fill
            unoptimized={isGif(item.src)}
            className={cn(
              "object-cover transition duration-500 group-hover:brightness-110",
              item.kind === "combat" || item.kind === "city"
                ? "object-contain bg-black/40"
                : "object-cover",
            )}
            sizes="(max-width: 768px) 100vw, 25vw"
            quality={88}
          />
        </div>
      ) : (
        <Placeholder
          label={item.label}
          aspect="portrait"
          tone={agent.theme.background}
          className="h-full min-h-[16rem] border-0"
        />
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3">
        <span
          className="font-[family-name:var(--font-agent)] text-[11px] uppercase tracking-[0.18em]"
          style={{ color: agent.theme.secondary }}
        >
          {item.label}
        </span>
        <span
          className="font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.16em]"
          style={{ color: agent.theme.muted }}
        >
          {item.kind}
        </span>
      </div>
    </motion.button>
  );
}

export function AgentGallery({ agent }: { agent: Agent }) {
  const items = agent.gallery;
  const [viewer, setViewer] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!viewer) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setViewer(null);
      if (!items.length || !viewer) return;
      const idx = items.findIndex((i) => i.id === viewer.id);
      if (e.key === "ArrowRight") {
        setViewer(items[(idx + 1) % items.length]);
      }
      if (e.key === "ArrowLeft") {
        setViewer(items[(idx - 1 + items.length) % items.length]);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [viewer, items]);

  if (!items.length) return null;

  return (
    <section
      id="gallery"
      className="scroll-mt-32 px-5 py-24 md:px-8"
      style={
        {
          "--agent-primary": agent.theme.primary,
          "--agent-secondary": agent.theme.secondary,
          "--agent-muted": agent.theme.muted,
        } as React.CSSProperties
      }
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Gallery"
            title="Visual Playground"
            description={
              agent.media?.wikiMediaUrl
                ? "Hover for depth — click to enter fullscreen cinema."
                : "Drop real assets here later — portrait, splash, combat, promo."
            }
          />
        </ScrollReveal>

        <div className="mt-10 grid auto-rows-fr gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item, index) => (
            <GalleryTile
              key={item.id}
              item={item}
              index={index}
              agent={agent}
              onOpen={() => setViewer(item)}
            />
          ))}
        </div>

        {agent.media?.wikiMediaUrl ? (
          <p
            className="mt-8 font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.18em]"
            style={{ color: agent.theme.muted }}
          >
            Source:{" "}
            <a
              href={agent.media.wikiMediaUrl}
              target="_blank"
              rel="noreferrer"
              className="transition hover:brightness-125"
              style={{ color: agent.theme.primary }}
            >
              {agent.media.wikiMediaUrl.replace("https://", "")}
            </a>
          </p>
        ) : null}
      </div>

      <AnimatePresence>
        {viewer ? (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal
            aria-label={viewer.label}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            onClick={() => setViewer(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="relative h-[min(82vh,900px)] w-full max-w-5xl overflow-hidden border"
              style={{ borderColor: agent.theme.primary }}
              onClick={(e) => e.stopPropagation()}
            >
              {viewer.src ? (
                <Image
                  src={viewer.src}
                  alt={viewer.label}
                  fill
                  unoptimized={isGif(viewer.src)}
                  className="object-contain bg-black"
                  sizes="100vw"
                  quality={95}
                  priority
                />
              ) : null}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-black via-black/70 to-transparent p-4">
                <div>
                  <p
                    className="font-[family-name:var(--font-agent)] text-[11px] uppercase tracking-[0.22em]"
                    style={{ color: agent.theme.primary }}
                  >
                    {viewer.kind}
                  </p>
                  <p
                    className="font-[family-name:var(--font-agent)] text-lg uppercase"
                    style={{ color: agent.theme.secondary }}
                  >
                    {viewer.label}
                  </p>
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    className="font-[family-name:var(--font-agent)] text-[11px] uppercase tracking-[0.2em] text-white/70 hover:text-white"
                    onClick={() => {
                      const idx = items.findIndex((i) => i.id === viewer.id);
                      setViewer(
                        items[(idx - 1 + items.length) % items.length],
                      );
                    }}
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    className="font-[family-name:var(--font-agent)] text-[11px] uppercase tracking-[0.2em] text-white/70 hover:text-white"
                    onClick={() => setViewer(null)}
                  >
                    Close Esc
                  </button>
                  <button
                    type="button"
                    className="font-[family-name:var(--font-agent)] text-[11px] uppercase tracking-[0.2em] text-white/70 hover:text-white"
                    onClick={() => {
                      const idx = items.findIndex((i) => i.id === viewer.id);
                      setViewer(items[(idx + 1) % items.length]);
                    }}
                  >
                    Next →
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
