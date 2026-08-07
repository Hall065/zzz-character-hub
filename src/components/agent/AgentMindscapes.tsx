"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import type { Agent } from "@/types/agent";

/** Idle orbit — tighter on X so nodes sit closer horizontally. */
function orbitPosition(
  index: number,
  total: number,
  angleOffsetDeg: number,
) {
  const angle =
    (index / total) * Math.PI * 2 -
    Math.PI / 2 +
    (angleOffsetDeg * Math.PI) / 180;
  const rx = 16;
  const ry = 26;
  return {
    x: 50 + Math.cos(angle) * rx,
    y: 50 + Math.sin(angle) * ry,
  };
}

/**
 * Selected: rail beside the left side menu, CONVEX toward the outer edge.
 */
function convexLeftArc(index: number, total: number) {
  const t = total <= 1 ? 0.5 : index / (total - 1);
  const y = 18 + t * 66;
  // Sit just to the right of the side menu (~22–26rem)
  const x = 30 - Math.sin(t * Math.PI) * 5;
  return { x, y };
}

function unlockStage(level: number | null) {
  if (level == null) return 0; // Default plate
  if (level <= 3) return 1; // Partial — M1–M3
  return 2; // Full — M4–M6
}

type NodeButtonProps = {
  level: number;
  title: string;
  selected: boolean;
  orbiting?: boolean;
  primary: string;
  secondary: string;
  background: string;
  onClick: () => void;
  left?: string;
  top?: string;
};

/** HUD node matching the mock: green arcs + hatch ticks + italic numeral. */
function MindscapeNode({
  level,
  title,
  selected,
  orbiting = false,
  primary,
  background,
  onClick,
  left,
  top,
}: NodeButtonProps) {
  return (
    <motion.button
      type="button"
      layout
      onClick={onClick}
      aria-pressed={selected}
      aria-label={`Mindscape ${level}: ${title}`}
      initial={false}
      animate={{ left, top, scale: 1, opacity: 1 }}
      transition={
        orbiting
          ? { duration: 0 }
          : { type: "spring", stiffness: 240, damping: 22, mass: 0.85 }
      }
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.96 }}
      className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 group flex h-[5.25rem] w-[5.25rem] items-center justify-center md:h-[6.5rem] md:w-[6.5rem]"
    >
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
        {/* neon green arcs — top-left + bottom-right */}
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
        {/* white hatch ticks */}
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
    </motion.button>
  );
}

export function AgentMindscapes({ agent }: { agent: Agent }) {
  const mindscapes = agent.mindscapes ?? [];
  const [activeLevel, setActiveLevel] = useState<number | null>(null);
  const [orbitAngle, setOrbitAngle] = useState(0);
  /** Cinema plate: 0 Default · 1 Partial · 2 Full (bars + mindscape sync). */
  const [plateStage, setPlateStage] = useState(0);
  /** False while springing to/from the rail so return-to-center animates. */
  const [orbitLive, setOrbitLive] = useState(true);
  const angleRef = useRef(0);

  const active = useMemo(
    () => mindscapes.find((m) => m.level === activeLevel) ?? null,
    [mindscapes, activeLevel],
  );

  const plates = useMemo(() => {
    const defaults = {
      default: "/agents/anby/mindscape/default.png",
      partial: "/agents/anby/mindscape/partial.png",
      full: "/agents/anby/mindscape/full.png",
    };
    for (const m of mindscapes) {
      const src = m.background ?? m.image;
      if (!src) continue;
      if (src.includes("default")) defaults.default = src;
      if (src.includes("partial")) defaults.partial = src;
      if (src.includes("full")) defaults.full = src;
    }
    return defaults;
  }, [mindscapes]);

  const stage = plateStage;
  const selected = activeLevel != null;

  const plateLabels = ["Default", "Partial", "Full"] as const;

  // Selecting a mindscape syncs the cinema plate to its unlock tier
  useEffect(() => {
    if (activeLevel != null) setPlateStage(unlockStage(activeLevel));
  }, [activeLevel]);

  const lastName =
    agent.fullName.split(" ").slice(1).join(" ").toUpperCase() ||
    agent.codename.toUpperCase();
  const firstName = agent.codename.toUpperCase();

  /** Agent Focus device from wiki; fall back to disc / circle icon. */
  const coreSrc =
    agent.media?.agentFocus ??
    agent.media?.mindscapeDisc ??
    agent.media?.circleIcon ??
    agent.media?.icon;

  // Pause orbit on select; on clear, spring back then resume spinning
  const wasSelectedRef = useRef(false);
  useEffect(() => {
    if (selected) {
      wasSelectedRef.current = true;
      setOrbitLive(false);
      return;
    }
    if (wasSelectedRef.current) {
      wasSelectedRef.current = false;
      setOrbitLive(false);
      const t = window.setTimeout(() => setOrbitLive(true), 780);
      return () => window.clearTimeout(t);
    }
    setOrbitLive(true);
  }, [selected]);

  useEffect(() => {
    if (!orbitLive || selected) return;
    let raf = 0;
    const start = performance.now();
    const base = angleRef.current;
    const periodMs = 42000;
    const tick = (now: number) => {
      const next = (base + ((now - start) / periodMs) * 360) % 360;
      angleRef.current = next;
      setOrbitAngle(next);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [orbitLive, selected]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!mindscapes.length) return;
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
        return;

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        setActiveLevel((current) => {
          if (current == null) return mindscapes[0].level;
          const idx = mindscapes.findIndex((m) => m.level === current);
          return mindscapes[(idx + 1) % mindscapes.length].level;
        });
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        setActiveLevel((current) => {
          if (current == null) return mindscapes[mindscapes.length - 1].level;
          const idx = mindscapes.findIndex((m) => m.level === current);
          return mindscapes[(idx - 1 + mindscapes.length) % mindscapes.length]
            .level;
        });
      }
      if (e.key === "Escape") setActiveLevel(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mindscapes]);

  if (!mindscapes.length) return null;

  const nodesOrbiting = orbitLive && !selected;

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
        <div className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
          <motion.p
            animate={{ opacity: selected ? 0.55 : 0.35, y: selected ? -8 : 0 }}
            className="absolute -bottom-[6%] left-0 right-0 text-center font-[family-name:var(--font-cinema)] text-[22vw] font-black uppercase leading-none tracking-[-0.04em] md:text-[18vw]"
            style={{
              color: agent.theme.primary,
              textShadow: `0 0 60px color-mix(in oklab, ${agent.theme.primary} 35%, transparent)`,
            }}
          >
            {lastName || firstName}
          </motion.p>
          <motion.p
            animate={{ opacity: selected ? 0.08 : 0.14, x: selected ? 8 : 0 }}
            className="absolute top-[10%] left-0 page-gutter font-[family-name:var(--font-cinema)] text-[12vw] font-black uppercase leading-none tracking-[-0.05em] text-white/90 md:text-[9vw]"
          >
            {firstName}
          </motion.p>
        </div>

        <div className="absolute inset-0 z-[1]">
          {/* Default always underlays; Partial M1–M3; Full M4–M6 */}
          <div className="absolute inset-0">
            <Image
              src={plates.default}
              alt=""
              fill
              className="object-cover object-[58%_28%]"
              sizes="100vw"
              quality={92}
              priority
            />
          </div>
          <motion.div
            className="absolute inset-0"
            animate={{ opacity: stage >= 1 ? 1 : 0 }}
            transition={{ duration: 0.55 }}
          >
            <Image
              src={plates.partial}
              alt=""
              fill
              className="object-cover object-[58%_28%]"
              sizes="100vw"
              quality={92}
            />
          </motion.div>
          <motion.div
            className="absolute inset-0"
            animate={{ opacity: stage >= 2 ? 1 : 0 }}
            transition={{ duration: 0.55 }}
          >
            <Image
              src={plates.full}
              alt=""
              fill
              className="object-cover object-[58%_28%]"
              sizes="100vw"
              quality={92}
            />
          </motion.div>
          <div
            className={cn(
              "pointer-events-none absolute inset-0",
              selected
                ? "bg-gradient-to-r from-black/85 via-black/20 to-black/35"
                : "bg-gradient-to-r from-black/45 via-transparent to-black/35",
            )}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20" />
        </div>

        {/* Center Agent Focus device — idle only */}
        <AnimatePresence>
          {!selected && coreSrc ? (
            <motion.div
              key="core"
              initial={{ opacity: 0, scale: 0.86, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 8 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.45 }}
              className="absolute left-1/2 top-1/2 z-10 h-[min(38vh,300px)] w-[min(38vh,300px)] -translate-x-1/2 -translate-y-1/2 md:h-[min(42vh,340px)] md:w-[min(42vh,340px)]"
            >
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
                  sizes="340px"
                  quality={100}
                  priority
                />
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0 z-20">
          {mindscapes.map((m, index) => {
            const pos = selected
              ? convexLeftArc(index, mindscapes.length)
              : orbitPosition(index, mindscapes.length, orbitAngle);

            return (
              <MindscapeNode
                key={m.level}
                level={m.level}
                title={m.title}
                selected={activeLevel === m.level}
                orbiting={nodesOrbiting}
                primary={agent.theme.primary}
                secondary={agent.theme.secondary}
                background={agent.theme.background}
                onClick={() =>
                  setActiveLevel((cur) => (cur === m.level ? null : m.level))
                }
                left={`${pos.x}%`}
                top={`${pos.y}%`}
              />
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {active ? (
            <motion.aside
              key="cinema-side"
              role="dialog"
              aria-label={`Mindscape ${active.level}: ${active.title}`}
              initial={{ opacity: 0, x: -48 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -36 }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              className="absolute inset-y-0 left-0 z-30 flex w-[min(100%,20.5rem)] flex-col border-r sm:w-[min(100%,22.5rem)] md:w-[min(42vw,26rem)]"
              style={{
                borderColor: `color-mix(in oklab, ${agent.theme.primary} 45%, transparent)`,
                backgroundColor: `color-mix(in oklab, ${agent.theme.background} 92%, black)`,
                boxShadow: `24px 0 80px rgba(0,0,0,0.55), inset -3px 0 0 color-mix(in oklab, ${agent.theme.primary} 55%, transparent)`,
              }}
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  background: `linear-gradient(195deg, color-mix(in oklab, ${agent.theme.primary} 16%, transparent), transparent 42%)`,
                }}
              />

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
                    Awakening {String(active.level).padStart(2, "0")} /{" "}
                    {String(mindscapes.length).padStart(2, "0")}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveLevel(null)}
                  className="font-[family-name:var(--font-agent)] text-[11px] uppercase tracking-[0.2em] text-white/50 transition hover:text-white"
                >
                  Close
                </button>
              </div>

              <div className="relative flex flex-1 flex-col justify-center overflow-y-auto px-5 py-6 md:px-6 md:py-8">
                <p
                  className="font-[family-name:var(--font-agent)] text-[11px] font-semibold uppercase tracking-[0.26em]"
                  style={{ color: agent.theme.primary }}
                >
                  M{active.level}
                </p>
                <h3
                  className="mt-2 font-[family-name:var(--font-agent)] text-2xl font-bold uppercase leading-[1.05] tracking-tight md:text-3xl"
                  style={{ color: agent.theme.secondary }}
                >
                  {active.title}
                </h3>
                <div
                  className="mt-4 h-px w-16"
                  style={{ backgroundColor: agent.theme.primary }}
                />
                <p className="mt-5 text-[15px] leading-relaxed text-white/90 md:text-base">
                  {active.effect}
                </p>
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
                      (m) => m.level === active.level,
                    );
                    setActiveLevel(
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
                  {active.level} / {mindscapes.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const idx = mindscapes.findIndex(
                      (m) => m.level === active.level,
                    );
                    setActiveLevel(
                      mindscapes[(idx + 1) % mindscapes.length].level,
                    );
                  }}
                  style={{ color: agent.theme.primary }}
                >
                  Next →
                </button>
              </div>
            </motion.aside>
          ) : null}
        </AnimatePresence>

        <div className="absolute bottom-0 left-0 right-0 z-20 page-gutter pb-7">
          <div className="page-shell flex flex-wrap items-end justify-between gap-4">
            <p
              className="font-[family-name:var(--font-agent)] text-[11px] uppercase tracking-[0.24em]"
              style={{
                color: selected ? agent.theme.primary : agent.theme.muted,
              }}
            >
              {`Cinema · ${plateLabels[stage]}${
                selected ? "" : " · bars switch plate · Esc clear"
              }`}
            </p>
            <div className="flex gap-2" role="group" aria-label="Cinema plate stage">
              {plateLabels.map((label, s) => {
                const active = stage === s;
                const reached = stage >= s;
                return (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={active}
                    aria-label={`Show ${label} plate`}
                    title={label}
                    onClick={() => setPlateStage(s)}
                    className="h-1.5 w-10 transition hover:brightness-125 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{
                      backgroundColor: reached
                        ? agent.theme.primary
                        : `color-mix(in oklab, ${agent.theme.primary} 18%, transparent)`,
                      boxShadow: active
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
