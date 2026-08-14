"use client";

import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Placeholder } from "@/components/ui/Placeholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { useMediaQuery, usePrefersReducedMotion } from "@/lib/media";
import type { Agent, GalleryItem } from "@/types/agent";

gsap.registerPlugin(useGSAP);

type BandTile = {
  item: GalleryItem;
  /** Horizontal flex weight at rest (1 = narrow, 2 = wide). */
  flex: number;
  hero?: boolean;
};

type Band = {
  id: string;
  /** Vertical flex weight of the band at rest. */
  flex: number;
  /** Ideal band height class. */
  tall?: boolean;
  tiles: BandTile[];
};

/**
 * FutureUI Classic as flex "bands" so hover can accordion:
 * grow the hovered cell + its band, squeeze the rest.
 */
function buildBands(items: GalleryItem[]): Band[] {
  const bands: Band[] = [];
  let i = 0;
  let module = 0;

  while (i < items.length) {
    const left = items.length - i;

    // Full classic module: short / tall / short
    if (left >= 9) {
      const chunk = items.slice(i, i + 9);
      bands.push({
        id: `m${module}-a`,
        flex: 1,
        tiles: [
          { item: chunk[0], flex: 1 },
          { item: chunk[1], flex: 2 },
          { item: chunk[2], flex: 1 },
        ],
      });
      bands.push({
        id: `m${module}-b`,
        flex: 2.15,
        tall: true,
        tiles: [
          { item: chunk[3], flex: 1 },
          { item: chunk[4], flex: 2, hero: true },
          { item: chunk[5], flex: 1 },
        ],
      });
      bands.push({
        id: `m${module}-c`,
        flex: 1,
        tiles: [
          { item: chunk[6], flex: 1 },
          { item: chunk[7], flex: 2 },
          { item: chunk[8], flex: 1 },
        ],
      });
      i += 9;
      module += 1;
      continue;
    }

    // Remainder: single short bands that fill cleanly
    if (left === 4) {
      const chunk = items.slice(i, i + 4);
      bands.push({
        id: `r${module}-4`,
        flex: 1,
        tiles: chunk.map((item) => ({ item, flex: 1 })),
      });
      break;
    }
    if (left === 3) {
      const chunk = items.slice(i, i + 3);
      bands.push({
        id: `r${module}-3`,
        flex: 1,
        tiles: [
          { item: chunk[0], flex: 1 },
          { item: chunk[1], flex: 2 },
          { item: chunk[2], flex: 1 },
        ],
      });
      break;
    }
    if (left === 2) {
      const chunk = items.slice(i, i + 2);
      bands.push({
        id: `r${module}-2`,
        flex: 1,
        tiles: chunk.map((item) => ({ item, flex: 2 })),
      });
      break;
    }
    bands.push({
      id: `r${module}-1`,
      flex: 1,
      tiles: [{ item: items[i], flex: 4 }],
    });
    break;
  }

  return bands;
}

function GalleryTile({
  tile,
  agent,
  onOpen,
}: {
  tile: BandTile;
  agent: Agent;
  onOpen: () => void;
}) {
  const { item, flex, hero } = tile;

  // Prefer upper body / face for character art — cover fills the cell without
  // letterboxing, and top bias avoids the "only skirt" crop on tall PNGs.
  const objectPosition =
    item.kind === "splash" || item.kind === "animation"
      ? "center"
      : "center 18%";

  return (
    <button
      type="button"
      data-bento-tile
      data-flex={flex}
      onClick={onOpen}
      className="group relative h-full min-h-0 min-w-0 overflow-hidden rounded-xl text-left sm:rounded-2xl"
      style={{
        flexGrow: flex,
        flexShrink: 1,
        flexBasis: 0,
        backgroundColor: `color-mix(in oklab, ${agent.theme.background} 70%, black)`,
        boxShadow: `inset 0 0 0 1px color-mix(in oklab, ${agent.theme.primary} 18%, transparent)`,
      }}
      aria-label={`${item.label} · ${item.kind}`}
    >
      <div className="absolute inset-0 overflow-hidden">
        {item.src ? (
          <Image
            data-bento-media
            src={item.src}
            alt={`${agent.codename} · ${item.label}`}
            fill
            unoptimized
            className="object-cover will-change-transform"
            sizes={
              flex >= 2
                ? "(max-width: 768px) 100vw, 50vw"
                : "(max-width: 768px) 100vw, 25vw"
            }
            style={{ objectPosition }}
          />
        ) : (
          <Placeholder
            label={item.label}
            aspect="portrait"
            tone={agent.theme.background}
            className="h-full min-h-[11rem] border-0"
          />
        )}
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-90" />

      {hero ? (
        <span
          className="absolute left-3 top-3 z-[1] rounded-full px-2.5 py-1 font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.18em]"
          style={{
            color: agent.theme.background,
            backgroundColor: agent.theme.primary,
          }}
        >
          Feature
        </span>
      ) : null}

      <div className="absolute inset-x-0 bottom-0 z-[1] flex items-end justify-between gap-2 p-3 sm:p-4">
        <div className="min-w-0">
          <p
            className="font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.18em]"
            style={{ color: agent.theme.muted }}
          >
            {item.kind}
          </p>
          <p
            className={cn(
              "truncate font-[family-name:var(--font-agent)] uppercase tracking-[0.04em] text-white",
              hero ? "text-base sm:text-lg" : "text-sm",
            )}
          >
            {item.label}
          </p>
        </div>
        <span
          aria-hidden
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/20 text-white/80 opacity-0 transition group-hover:opacity-100"
        >
          ↗
        </span>
      </div>
    </button>
  );
}

export function AgentGallery({ agent }: { agent: Agent }) {
  const items = agent.gallery;
  const bands = useMemo(() => buildBands(items), [items]);
  const [viewer, setViewer] = useState<GalleryItem | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const finePointer = useMediaQuery("(pointer: fine)", true);

  useGSAP(
    () => {
      const root = gridRef.current;
      // Hover accordion is the gallery's main interaction — keep it on desktop
      // even when Windows "Animation effects" maps to prefers-reduced-motion
      // (common on lab PCs). Skip only on coarse pointers (touch).
      if (!root || !finePointer) return;

      const bandEls = Array.from(
        root.querySelectorAll<HTMLElement>("[data-bento-band]"),
      );
      const tiles = Array.from(
        root.querySelectorAll<HTMLElement>("[data-bento-tile]"),
      );
      if (!tiles.length) return;

      const mediaOf = (tile: HTMLElement) =>
        tile.querySelector<HTMLElement>("[data-bento-media], img");

      const baseTileFlex = (tile: HTMLElement) =>
        Number(tile.dataset.flex || 1);
      const baseBandFlex = (band: HTMLElement) =>
        Number(band.dataset.flex || 1);

      gsap.set(bandEls, { flexGrow: (i, el) => baseBandFlex(el as HTMLElement) });
      gsap.set(tiles, {
        flexGrow: (i, el) => baseTileFlex(el as HTMLElement),
        filter: "brightness(1)",
      });
      tiles.forEach((tile) => {
        const media = mediaOf(tile);
        if (media) gsap.set(media, { scale: 1, transformOrigin: "50% 50%" });
      });

      const ease = "power3.out";
      const dur = reducedMotion ? 0.22 : 0.6;

      const clear = () => {
        bandEls.forEach((band) => {
          gsap.to(band, {
            flexGrow: baseBandFlex(band),
            duration: dur,
            ease,
            overwrite: "auto",
          });
        });
        tiles.forEach((tile) => {
          gsap.to(tile, {
            flexGrow: baseTileFlex(tile),
            filter: "brightness(1)",
            duration: dur,
            ease,
            overwrite: "auto",
          });
          const media = mediaOf(tile);
          if (media) {
            gsap.to(media, {
              scale: 1,
              duration: reducedMotion ? 0.22 : 0.75,
              ease,
              overwrite: "auto",
            });
          }
        });
      };

      const onEnter = (active: HTMLElement) => {
        const activeBand = active.closest<HTMLElement>("[data-bento-band]");
        if (!activeBand) return;

        bandEls.forEach((band) => {
          const isActiveBand = band === activeBand;
          gsap.to(band, {
            // Gentle vertical accordion — keep neighbors readable
            flexGrow: isActiveBand
              ? baseBandFlex(band) * 1.28
              : Math.max(baseBandFlex(band) * 0.82, 0.7),
            duration: dur,
            ease,
            overwrite: "auto",
          });
        });

        tiles.forEach((tile) => {
          const inActiveBand = activeBand.contains(tile);
          const isActive = tile === active;
          const media = mediaOf(tile);
          const base = baseTileFlex(tile);

          let flex: number;
          if (isActive) flex = base * 1.38;
          else if (inActiveBand) flex = Math.max(base * 0.82, 0.7);
          else flex = base;

          gsap.to(tile, {
            flexGrow: flex,
            filter: isActive
              ? "brightness(1.05)"
              : inActiveBand
                ? "brightness(0.82)"
                : "brightness(0.75)",
            duration: dur,
            ease,
            overwrite: "auto",
          });

          if (media) {
            gsap.to(media, {
              scale: isActive ? 1.06 : 1,
              duration: reducedMotion ? 0.22 : 0.75,
              ease,
              overwrite: "auto",
            });
          }
        });
      };

      const handlers = tiles.map((tile) => {
        const enter = () => onEnter(tile);
        tile.addEventListener("pointerenter", enter);
        tile.addEventListener("pointerleave", clear);
        tile.addEventListener("focus", enter);
        tile.addEventListener("blur", clear);
        return { tile, enter };
      });

      return () => {
        handlers.forEach(({ tile, enter }) => {
          tile.removeEventListener("pointerenter", enter);
          tile.removeEventListener("pointerleave", clear);
          tile.removeEventListener("focus", enter);
          tile.removeEventListener("blur", clear);
        });
        gsap.killTweensOf([...bandEls, ...tiles]);
        tiles.forEach((tile) => {
          const media = mediaOf(tile);
          if (media) gsap.killTweensOf(media);
        });
      };
    },
    { dependencies: [bands.length, reducedMotion, finePointer], scope: gridRef },
  );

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
                ? "Bento cinema — hover to accordion a plate, click for fullscreen."
                : "Drop real assets here later — portrait, splash, combat, promo."
            }
          />
        </ScrollReveal>

        <div
          ref={gridRef}
          className="mt-10 flex h-[min(82vh,920px)] flex-col gap-3"
        >
          {bands.map((band) => (
            <div
              key={band.id}
              data-bento-band
              data-flex={band.flex}
              className="flex min-h-0 flex-col gap-3 sm:flex-row"
              style={{
                flexGrow: band.flex,
                flexShrink: 1,
                flexBasis: 0,
              }}
            >
              {band.tiles.map((tile) => (
                <GalleryTile
                  key={tile.item.id}
                  tile={tile}
                  agent={agent}
                  onOpen={() => setViewer(tile.item)}
                />
              ))}
            </div>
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
              className="relative h-[min(82vh,900px)] w-full max-w-5xl overflow-hidden rounded-2xl border"
              style={{ borderColor: agent.theme.primary }}
              onClick={(e) => e.stopPropagation()}
            >
              {viewer.src ? (
                <Image
                  src={viewer.src}
                  alt={viewer.label}
                  fill
                  unoptimized
                  className="object-contain bg-black"
                  sizes="100vw"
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
