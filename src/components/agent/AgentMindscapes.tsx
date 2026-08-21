"use client";

import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import OrbitingItems3D from "@/components/animata/list/orbiting-items-3-d";
import BoidsEcosystem from "@/components/animata/background/boids-ecosystem";
import AnimatedGradientText from "@/components/animata/text/animated-gradient-text";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { useIsMobile, usePrefersReducedMotion } from "@/lib/media";
import type { Agent } from "@/types/agent";

gsap.registerPlugin(useGSAP);

/**
 * Selected: rail beside the left side menu, CONVEX toward the outer edge.
 */
function convexLeftArc(index: number, total: number) {
  const t = total <= 1 ? 0.5 : index / (total - 1);
  const y = 18 + t * 66;
  const x = 30 - Math.sin(t * Math.PI) * 5;
  return { x, y };
}

/** Mobile selected: vertical stack on the right edge. */
function mobileRail(index: number, total: number) {
  const t = total <= 1 ? 0.5 : index / (total - 1);
  return { x: 88, y: 16 + t * 68 };
}

function unlockStage(level: number | null) {
  if (level == null) return 0;
  if (level <= 3) return 1;
  return 2;
}

/**
 * Diagonal tricut over the opaque character (plates are transparent cutouts;
 * art begins ~30% into the source ≈ ~22% of the stage with object-[58%_28%]).
 * Progressive reveal:
 *   M1: partial on LEFT
 *   M2: partial on LEFT+MID
 *   M3: partial everywhere
 *   M4: full on LEFT  (partial underneath)
 *   M5: full on LEFT+MID
 *   M6: full everywhere
 */
const PLATE_CLIP = {
  /** ~left third of the character body */
  left: "polygon(22% 0%, 52% 0%, 60% 100%, 30% 100%)",
  /** left + middle thirds */
  leftMid: "polygon(22% 0%, 78% 0%, 82% 100%, 30% 100%)",
  all: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
  none: "polygon(0% 0%, 0% 0%, 0% 0%, 0% 0%)",
} as const;

function overlayClip(level: number, kind: "partial" | "full"): string {
  if (kind === "partial") {
    if (level <= 0) return PLATE_CLIP.none;
    if (level === 1) return PLATE_CLIP.left;
    if (level === 2) return PLATE_CLIP.leftMid;
    return PLATE_CLIP.all; // 3+
  }
  // full
  if (level <= 3) return PLATE_CLIP.none;
  if (level === 4) return PLATE_CLIP.left;
  if (level === 5) return PLATE_CLIP.leftMid;
  return PLATE_CLIP.all; // 6+
}

type NodeButtonProps = {
  level: number;
  title: string;
  selected: boolean;
  primary: string;
  background: string;
  onClick: () => void;
  /** Absolute rail placement; omit when nested inside OrbitingItems3D. */
  left?: string;
  top?: string;
};

function MindscapeNodeFace({
  level,
  selected,
  primary,
  background,
}: {
  level: number;
  selected: boolean;
  primary: string;
  background: string;
}) {
  return (
    <>
      <svg
        viewBox="0 0 100 100"
        className="pointer-events-none absolute inset-0"
        aria-hidden
      >
        <circle
          cx="50"
          cy="50"
          r="46"
          fill={`color-mix(in oklab, ${background} 88%, black)`}
        />
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1.5"
        />
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="none"
          stroke={primary}
          strokeWidth={selected ? 3.2 : 2.6}
          strokeLinecap="round"
          strokeDasharray="42 248"
          strokeDashoffset="8"
          style={{
            filter: selected
              ? `drop-shadow(0 0 6px ${primary})`
              : `drop-shadow(0 0 3px ${primary})`,
          }}
        />
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="none"
          stroke={primary}
          strokeWidth={selected ? 3.2 : 2.6}
          strokeLinecap="round"
          strokeDasharray="28 248"
          strokeDashoffset="-118"
          style={{
            filter: selected
              ? `drop-shadow(0 0 6px ${primary})`
              : `drop-shadow(0 0 3px ${primary})`,
          }}
        />
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="none"
          stroke="rgba(255,255,255,0.78)"
          strokeWidth="2.2"
          strokeLinecap="butt"
          strokeDasharray="2.5 3.5 2.5 3.5 2.5 3.5 2.5 260"
          strokeDashoffset="-52"
        />
        <circle
          cx="50"
          cy="50"
          r="40"
          fill="none"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1"
        />
      </svg>
      <span
        className="relative z-10 flex h-[62%] w-[62%] items-center justify-center rounded-full font-[family-name:var(--font-agent)] text-[1.85rem] font-black italic leading-none md:text-[2.35rem]"
        style={
          selected
            ? {
                backgroundColor: primary,
                color: background,
                boxShadow: `0 0 24px color-mix(in oklab, ${primary} 55%, transparent)`,
              }
            : {
                backgroundColor: `color-mix(in oklab, ${background} 70%, black)`,
                color: "#f4f4f0",
                textShadow: `0 0 12px color-mix(in oklab, ${primary} 35%, transparent)`,
              }
        }
      >
        {level}
      </span>
    </>
  );
}

/** Plain button for Animata orbit — no Framer (avoids fighting left/top). */
function MindscapeOrbitNode({
  level,
  title,
  primary,
  background,
  onClick,
}: Omit<NodeButtonProps, "selected" | "left" | "top">) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Mindscape ${level}: ${title}`}
      className="group relative flex h-[4.5rem] w-[4.5rem] items-center justify-center md:h-[5.25rem] md:w-[5.25rem]"
    >
      <MindscapeNodeFace
        level={level}
        selected={false}
        primary={primary}
        background={background}
      />
    </button>
  );
}

function MindscapeNode({
  level,
  title,
  selected,
  primary,
  background,
  onClick,
  left,
  top,
}: NodeButtonProps) {
  const anchored = left != null && top != null;

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      aria-label={`Mindscape ${level}: ${title}`}
      initial={false}
      animate={
        anchored
          ? {
              left,
              top,
              scale: selected ? 1.12 : 1,
              opacity: 1,
            }
          : {
              scale: selected ? 1.12 : 1,
              opacity: 1,
            }
      }
      transition={
        anchored
          ? { type: "spring", stiffness: 240, damping: 22, mass: 0.85 }
          : { duration: 0.2 }
      }
      whileHover={{ scale: selected ? 1.14 : 1.08 }}
      whileTap={{ scale: 0.96 }}
      className={cn(
        "group relative flex h-[5.25rem] w-[5.25rem] items-center justify-center md:h-[6.5rem] md:w-[6.5rem]",
        anchored &&
          "pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2",
      )}
    >
      <MindscapeNodeFace
        level={level}
        selected={selected}
        primary={primary}
        background={background}
      />
    </motion.button>
  );
}

export function AgentMindscapes({ agent }: { agent: Agent }) {
  const mindscapes = useMemo(() => agent.mindscapes ?? [], [agent.mindscapes]);
  const [activeLevel, setActiveLevel] = useState<number | null>(null);
  const [plateStage, setPlateStage] = useState(0);
  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();

  const cinemaFlashRef = useRef<HTMLDivElement | null>(null);
  const cinemaArtRef = useRef<HTMLDivElement | null>(null);
  const cinemaCopyRef = useRef<HTMLDivElement | null>(null);

  const active = useMemo(
    () => mindscapes.find((m) => m.level === activeLevel) ?? null,
    [mindscapes, activeLevel],
  );

  /** Keep last opened mindscape so cinema can slide out after close. */
  const lastActiveRef = useRef(active);
  if (active) lastActiveRef.current = active;
  const cinema = active ?? lastActiveRef.current;

  const plates = useMemo(() => {
    const slugBase = `/agents/${agent.slug}/mindscape`;
    const defaults = {
      default: agent.media?.mindscapeDisc ?? `${slugBase}/default.png`,
      partial: `${slugBase}/partial.png`,
      full: `${slugBase}/full.png`,
    };
    for (const m of mindscapes) {
      const src = m.background ?? m.image;
      if (!src) continue;
      if (src.includes("default")) defaults.default = src;
      if (src.includes("partial")) defaults.partial = src;
      if (src.includes("full")) defaults.full = src;
    }
    return defaults;
  }, [mindscapes, agent.slug, agent.media?.mindscapeDisc]);

  const selected = activeLevel != null;
  /** Progressive tricut driven by selected mindscape (0 on orbit). */
  const revealLevel = selected && activeLevel != null ? activeLevel : 0;
  /** Footer bars: Default / Partial (M1–3) / Full (M4–6). */
  const visibleStage =
    revealLevel === 0 ? 0 : revealLevel <= 3 ? 1 : 2;
  const plateLabels = ["Default", "Partial", "Full"] as const;

  const plateSrc = {
    default: plates.default,
    partial: plates.partial,
    full: plates.full,
  };

  /** Shared cinema ↔ orbit timing (open exit = close duration). */
  const slideEase = [0.22, 1, 0.36, 1] as const;
  const slideDur = reducedMotion ? 0.4 : 1.85;
  const nodeExitBase = reducedMotion ? 0.05 : 0.13;
  const nodeExitStagger = reducedMotion ? 0.04 : 0.16;
  const nodeExitDur = reducedMotion ? 0.35 : 1.55;
  /** Close: wait until last info node finishes exiting, then orbit enters. */
  const orbitEnterDelay = selected
    ? 0
    : nodeExitBase +
      nodeExitStagger * Math.max(0, mindscapes.length - 1) +
      nodeExitDur;

  const lastName =
    agent.fullName.split(" ").slice(1).join(" ").toUpperCase() ||
    agent.codename.toUpperCase();
  const firstName = agent.codename.toUpperCase();

  const neonGlowStyle = useMemo(() => {
    const base = agent.theme.primary;
    return {
      WebkitTextStroke: `1px color-mix(in oklab, ${base} 22%, transparent)`,
      filter: `
        drop-shadow(0 0 10px color-mix(in oklab, ${base} 28%, transparent))
        drop-shadow(0 0 22px color-mix(in oklab, ${base} 14%, transparent))
      `,
    } as React.CSSProperties;
  }, [agent.theme.primary]);

  /** Full agent theme palette for Animata custom colors */
  const nameGradientColors = useMemo(() => {
    const { primary, secondary, accent, muted } = agent.theme;
    return [muted, primary, accent, secondary, primary, muted];
  }, [agent.theme]);

  const boidPalette = useMemo(
    () => [
      agent.theme.primary,
      agent.theme.secondary,
      agent.theme.muted,
      "#e8ece6",
      agent.theme.primary,
    ],
    [agent.theme.muted, agent.theme.primary, agent.theme.secondary],
  );

  const boidCount = reducedMotion ? 140 : 380;



  const coreSrc =
    agent.media?.agentFocus ??
    agent.media?.mindscapeDisc ??
    agent.media?.circleIcon ??
    agent.media?.icon;

  const selectLevel = useCallback(
    (level: number | null) => {
      if (level != null) {
        setPlateStage(unlockStage(level));
      } else {
        setPlateStage(0);
      }
      setActiveLevel(level);
    },
    [],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!mindscapes.length) return;
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
        return;

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        const current = activeLevel;
        const next =
          current == null
            ? mindscapes[0].level
            : mindscapes[
                (mindscapes.findIndex((m) => m.level === current) + 1) %
                  mindscapes.length
              ].level;
        selectLevel(next);
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        const current = activeLevel;
        const next =
          current == null
            ? mindscapes[mindscapes.length - 1].level
            : mindscapes[
                (mindscapes.findIndex((m) => m.level === current) -
                  1 +
                  mindscapes.length) %
                  mindscapes.length
              ].level;
        selectLevel(next);
      }
      if (e.key === "Escape") selectLevel(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mindscapes, activeLevel, selectLevel]);

  const prevLevelRef = useRef<number | null>(null);

  // Full cinematic open only from idle; node→node stays soft & continuous
  useGSAP(
    () => {
      if (!active || reducedMotion) return;
      const flash = cinemaFlashRef.current;
      const copy = cinemaCopyRef.current;
      if (!flash || !copy) return;

      const isSwap =
        prevLevelRef.current != null && prevLevelRef.current !== active.level;
      prevLevelRef.current = active.level;

      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

      if (isSwap) {
        tl.fromTo(
          copy,
          { opacity: 0.4, y: 8 },
          { opacity: 1, y: 0, duration: 0.28 },
          0,
        );
      } else {
        tl.fromTo(
          flash,
          { opacity: 0.7, scale: 0.45 },
          { opacity: 0, scale: 1.6, duration: 0.55 },
          0,
        );
        tl.fromTo(
          copy,
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.4 },
          0.12,
        );
      }

      return () => {
        tl.kill();
      };
    },
    { dependencies: [activeLevel, reducedMotion], revertOnUpdate: false },
  );

  useEffect(() => {
    if (activeLevel == null) prevLevelRef.current = null;
  }, [activeLevel]);

  const orbitItems = useMemo(
    () =>
      mindscapes.map((m) => (
        <MindscapeOrbitNode
          key={m.level}
          level={m.level}
          title={m.title}
          primary={agent.theme.primary}
          background={agent.theme.background}
          onClick={() => selectLevel(m.level)}
        />
      )),
    [mindscapes, agent.theme.primary, agent.theme.background, selectLevel],
  );

  if (!mindscapes.length) return null;

  return (
    <section id="mindscapes" className="relative scroll-mt-32 py-20 md:py-28">
      <div className="page-gutter">
        <div className="page-shell">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Cinema"
              title="Mindscape"
              description="Orbit the core, then awaken a node — cinema plates unlock as you climb."
            />
          </ScrollReveal>
        </div>
      </div>

      <div className="relative mt-8 h-[90vh] min-h-[640px] w-full overflow-hidden bg-black">
        {/* Launch-shift style ambient flock over the black field */}
        <div className="pointer-events-none absolute inset-0 z-[3] opacity-[0.55] mix-blend-screen">
          <BoidsEcosystem
            count={boidCount}
            background="transparent"
            palette={boidPalette}
            agentShape="dot"
            cursorRadius={110}
            className="h-full w-full rounded-none bg-transparent"
          />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[4]"
          style={{
            background: `radial-gradient(ellipse 70% 60% at 55% 42%, rgba(0,0,0,0.25) 0%, transparent 55%, rgba(0,0,0,0.45) 100%)`,
          }}
        />

        <div className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
          <motion.div
            animate={{ opacity: selected ? 0.55 : 0.38, y: selected ? -8 : 0 }}
            transition={{ duration: 1.1 }}
            className="absolute -bottom-[6%] left-0 right-0 text-center"
            style={neonGlowStyle}
          >
            <AnimatedGradientText
              colors={nameGradientColors}
              className="font-[family-name:var(--font-cinema)] text-[22vw] font-black uppercase leading-none tracking-[-0.04em] md:text-[18vw]"
            >
              {lastName || firstName}
            </AnimatedGradientText>
          </motion.div>
        </div>

        {/* Codename: idle top-left → cinema top-right of info panel */}
        <motion.div
          initial={false}
          animate={
            selected
              ? {
                  top: isMobile ? "50%" : "5.5%",
                  left: isMobile ? "94%" : "24rem",
                  x: "-100%",
                  opacity: 0.28,
                  scale: 0.48,
                }
              : {
                  top: "10%",
                  left: "2.5rem",
                  x: "0%",
                  opacity: 0.2,
                  scale: 1,
                }
          }
          transition={{
            duration: slideDur,
            ease: slideEase,
            delay: selected ? 0.12 : orbitEnterDelay * 0.35,
          }}
          className="pointer-events-none absolute z-[35] origin-top-right pr-3 md:pr-5"
          style={neonGlowStyle}
        >
          <AnimatedGradientText
            colors={nameGradientColors}
            className="font-[family-name:var(--font-cinema)] text-[12vw] font-black uppercase leading-none tracking-[-0.05em] md:text-[9vw]"
          >
            {firstName}
          </AnimatedGradientText>
        </motion.div>

        <div className="absolute inset-0 z-[2]">
          {/*
            Progressive tricut over character art:
            default base → partial expands L→R on M1–M3 → full expands L→R on M4–M6.
            Clips sit on the opaque cutout (not the empty left of the PNG).
          */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={plateSrc.default}
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-[58%_28%]"
            decoding="async"
            loading="eager"
          />
          {(
            [
              ["partial", overlayClip(revealLevel, "partial")] as const,
              ["full", overlayClip(revealLevel, "full")] as const,
            ]
          ).map(([layer, clip]) => (
            <div
              key={layer}
              className="absolute inset-0 transition-[clip-path,opacity] duration-700 ease-out"
              style={{
                clipPath: clip,
                WebkitClipPath: clip,
                opacity: clip === PLATE_CLIP.none ? 0 : 1,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={plateSrc[layer]}
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-[58%_28%]"
                decoding="async"
                loading="lazy"
              />
            </div>
          ))}

          <div
            className={cn(
              "pointer-events-none absolute inset-0 transition-colors duration-700",
              selected
                ? "bg-gradient-to-r from-black/85 via-black/20 to-black/35"
                : "bg-gradient-to-r from-black/45 via-transparent to-black/35",
            )}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20" />
        </div>

        {/* Selection flash */}
        <div
          ref={cinemaFlashRef}
          className="pointer-events-none absolute left-1/2 top-1/2 z-[25] h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
          style={{
            background: `radial-gradient(circle, ${agent.theme.primary}, transparent 70%)`,
            boxShadow: `0 0 80px ${agent.theme.primary}`,
          }}
          aria-hidden
        />

        {/*
          Slack-intro style directions:
          open  → orbit exits RIGHT, cinema enters from LEFT (staggered nodes)
          close → cinema exits LEFT, orbit returns from RIGHT
        */}
        <motion.div
          data-mindscape-stage="orbit"
          className="absolute inset-0 z-10"
          initial={false}
          animate={{
            opacity: selected ? 0 : 1,
            x: selected ? "100%" : "0%",
          }}
          transition={{
            // Exit to the right is slower; return from the right keeps the ideal close tempo.
            duration: reducedMotion ? 0.4 : selected ? 3.0 : slideDur,
            ease: slideEase,
            delay: orbitEnterDelay,
          }}
          style={{ pointerEvents: selected ? "none" : "auto" }}
          aria-hidden={selected}
        >
          {coreSrc ? (
            <OrbitingItems3D
              radiusX={isMobile ? 46 : 50}
              radiusY={isMobile ? 26 : 24}
              tiltAngle={330}
              duration={25}
              center={
                <div className="relative h-[min(28vh,200px)] w-[min(28vh,200px)] animate-float md:h-[min(32vh,240px)] md:w-[min(32vh,240px)]">
                  <div
                    className="pointer-events-none absolute -inset-6 rounded-full opacity-70 blur-2xl"
                    style={{
                      background: `radial-gradient(circle, color-mix(in oklab, ${agent.theme.primary} 35%, transparent), transparent 70%)`,
                    }}
                  />
                  <div className="relative h-full w-full">
                    <Image
                      src={coreSrc}
                      alt={`${agent.fullName} Agent Focus`}
                      fill
                      className="object-contain drop-shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
                      sizes="240px"
                      quality={100}
                      priority
                    />
                  </div>
                </div>
              }
              items={orbitItems}
            />
          ) : null}
        </motion.div>

        <div
          data-mindscape-stage="cinema"
          className="absolute inset-0 z-20"
          style={{ pointerEvents: selected ? "auto" : "none" }}
          aria-hidden={!selected}
        >
          {cinema ? (
            <>
              {/* Artwork — from left, slightly after panel */}
              <motion.div
                key={`art-wrap-${cinema.level}`}
                ref={cinemaArtRef}
                className="pointer-events-none absolute inset-y-[12%] right-[4%] z-[12] hidden w-[min(38%,420px)] md:block"
                initial={false}
                animate={
                  selected
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: "-40%" }
                }
                transition={{
                  duration: reducedMotion ? 0.35 : selected ? 1.15 : slideDur,
                  ease: slideEase,
                  delay: selected ? 0.35 : 0,
                }}
              >
                {cinema.image ? (
                  <div className="relative h-full w-full">
                    <Image
                      src={cinema.image}
                      alt=""
                      fill
                      className="object-contain object-right drop-shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
                      sizes="420px"
                      quality={95}
                    />
                  </div>
                ) : null}
              </motion.div>

              {/* Rail nodes — staggered like Slack intro lines */}
              <div className="pointer-events-none absolute inset-0 z-20">
                {mindscapes.map((m, index) => {
                  const pos = isMobile
                    ? mobileRail(index, mindscapes.length)
                    : convexLeftArc(index, mindscapes.length);

                  return (
                    <motion.div
                      key={m.level}
                      className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                      initial={false}
                      animate={
                        selected
                          ? { opacity: 1, x: 0 }
                          : { opacity: 0, x: isMobile ? 64 : -140 }
                      }
                      transition={{
                        duration: selected ? 0.95 : nodeExitDur,
                        ease: slideEase,
                        delay: selected
                          ? 0.2 + index * 0.16
                          : nodeExitBase +
                            nodeExitStagger *
                              (mindscapes.length - 1 - index),
                      }}
                    >
                      <MindscapeNode
                        level={m.level}
                        title={m.title}
                        selected={activeLevel === m.level}
                        primary={agent.theme.primary}
                        background={agent.theme.background}
                        onClick={() =>
                          selectLevel(
                            activeLevel === m.level ? null : m.level,
                          )
                        }
                      />
                    </motion.div>
                  );
                })}
              </div>

              <motion.aside
                role="dialog"
                aria-label={`Mindscape ${cinema.level}: ${cinema.title}`}
                initial={false}
                animate={
                  selected
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: isMobile ? 0 : "-110%", y: isMobile ? "40%" : 0 }
                }
                transition={{
                  duration: reducedMotion ? 0.35 : selected ? 1.15 : slideDur,
                  ease: slideEase,
                  delay: selected ? 0.1 : 0,
                }}
                className={cn(
                  "absolute z-30 flex flex-col border",
                  isMobile
                    ? "inset-x-0 bottom-0 max-h-[52%] rounded-t-none border-x-0 border-b-0"
                    : "inset-y-0 left-0 w-[min(100%,20.5rem)] border-y-0 border-l-0 sm:w-[min(100%,22.5rem)] md:w-[min(42vw,26rem)]",
                )}
                style={{
                  borderColor: `color-mix(in oklab, ${agent.theme.primary} 45%, transparent)`,
                  backgroundColor: `color-mix(in oklab, ${agent.theme.background} 92%, black)`,
                  boxShadow: isMobile
                    ? `0 -24px 80px rgba(0,0,0,0.55), inset 0 3px 0 color-mix(in oklab, ${agent.theme.primary} 55%, transparent)`
                    : `24px 0 80px rgba(0,0,0,0.55), inset -3px 0 0 color-mix(in oklab, ${agent.theme.primary} 55%, transparent)`,
                }}
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-40"
                  style={{
                    background: `linear-gradient(195deg, color-mix(in oklab, ${agent.theme.primary} 16%, transparent), transparent 42%)`,
                  }}
                />

                <div
                  ref={cinemaCopyRef}
                  className="relative flex min-h-0 flex-1 flex-col"
                >
                  <div
                    className="relative flex items-start justify-between gap-3 border-b px-5 py-4 md:px-6 md:py-5"
                    style={{
                      borderColor: `color-mix(in oklab, ${agent.theme.primary} 22%, transparent)`,
                    }}
                  >
                    <div>
                      <p
                        className="font-[family-name:var(--font-agent)] text-[11px] font-semibold uppercase tracking-[0.28em]"
                        style={{ color: agent.theme.primary }}
                      >
                        Mindscape Cinema
                      </p>
                      <p
                        className="mt-1 font-[family-name:var(--font-agent)] text-xs uppercase tracking-[0.2em]"
                        style={{ color: agent.theme.muted }}
                      >
                        Awakening {String(cinema.level).padStart(2, "0")} /{" "}
                        {String(mindscapes.length).padStart(2, "0")}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => selectLevel(null)}
                      className="font-[family-name:var(--font-agent)] text-[11px] uppercase tracking-[0.2em] text-white/50 transition hover:text-white"
                    >
                      Close
                    </button>
                  </div>

                  <div className="relative flex flex-1 flex-col justify-center overflow-y-auto px-5 py-6 md:px-6 md:py-8">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.div
                        key={cinema.level}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{
                          duration: 0.28,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <p
                          className="font-[family-name:var(--font-agent)] text-[11px] font-semibold uppercase tracking-[0.26em]"
                          style={{ color: agent.theme.primary }}
                        >
                          M{cinema.level}
                        </p>
                        <h3
                          className="mt-2 font-[family-name:var(--font-agent)] text-2xl font-bold uppercase leading-[1.05] tracking-tight md:text-3xl"
                          style={{ color: agent.theme.secondary }}
                        >
                          {cinema.title}
                        </h3>
                        <div
                          className="mt-4 h-px w-16"
                          style={{ backgroundColor: agent.theme.primary }}
                        />
                        <p className="mt-5 text-[15px] leading-relaxed text-white/90 md:text-base">
                          {cinema.effect}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div
                    className="relative flex items-center justify-between gap-3 border-t px-5 py-3.5 font-[family-name:var(--font-agent)] text-[11px] uppercase tracking-[0.2em] md:px-6"
                    style={{
                      borderColor: `color-mix(in oklab, ${agent.theme.primary} 22%, transparent)`,
                      color: agent.theme.muted,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        const idx = mindscapes.findIndex(
                          (m) => m.level === cinema.level,
                        );
                        selectLevel(
                          mindscapes[
                            (idx - 1 + mindscapes.length) % mindscapes.length
                          ].level,
                        );
                      }}
                      style={{ color: agent.theme.primary }}
                    >
                      ← Prev
                    </button>
                    <span>
                      {cinema.level} / {mindscapes.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const idx = mindscapes.findIndex(
                          (m) => m.level === cinema.level,
                        );
                        selectLevel(
                          mindscapes[(idx + 1) % mindscapes.length].level,
                        );
                      }}
                      style={{ color: agent.theme.primary }}
                    >
                      Next →
                    </button>
                  </div>
                </div>
              </motion.aside>
            </>
          ) : null}
        </div>

        <div className="absolute bottom-0 left-0 right-0 z-20 page-gutter pb-7">
          <div className="page-shell flex flex-wrap items-end justify-between gap-4">
            <p
              className="font-[family-name:var(--font-agent)] text-[11px] uppercase tracking-[0.24em]"
              style={{
                color: selected ? agent.theme.primary : agent.theme.muted,
              }}
            >
              {`Cinema · ${plateLabels[visibleStage]}${
                selected ? "" : " · awaken a node · Esc clear"
              }`}
            </p>
            <div
              className="flex gap-2"
              role="group"
              aria-label="Cinema plate stage"
            >
              {plateLabels.map((label, s) => {
                const barActive = visibleStage === s;
                const reached = visibleStage >= s;
                return (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={barActive}
                    aria-label={`Show ${label} plate`}
                    title={label}
                    disabled={!selected}
                    onClick={() => {
                      if (!selected) return;
                      if (s === 0) selectLevel(null);
                      else if (s === 1) selectLevel(3);
                      else selectLevel(6);
                    }}
                    className="h-1.5 w-10 transition hover:brightness-125 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-default disabled:hover:brightness-100"
                    style={{
                      backgroundColor: reached
                        ? agent.theme.primary
                        : `color-mix(in oklab, ${agent.theme.primary} 18%, transparent)`,
                      boxShadow: barActive
                        ? `0 0 14px color-mix(in oklab, ${agent.theme.primary} 55%, transparent)`
                        : reached
                          ? `0 0 10px color-mix(in oklab, ${agent.theme.primary} 35%, transparent)`
                          : "none",
                      outlineColor: agent.theme.primary,
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
