"use client";

import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import type { Agent, Skill, SkillKind } from "@/types/agent";

const KIND_LABEL: Record<SkillKind, string> = {
  normal: "Basic",
  special: "Special",
  ex: "EX Special",
  chain: "Chain",
  ultimate: "Ultimate",
  core: "Core Passive",
  assist: "Assist",
  dodge: "Dodge",
  additional: "Additional",
};

const COPIES = 5;
const GAP = 28;

function isVideo(src?: string) {
  return !!src && /\.(mp4|webm|mov)($|\?)/i.test(src);
}

function shortName(name: string) {
  return name.replace(/^.*?[—–-]\s*/, "");
}

function cardSize(vw: number, vh: number) {
  const w = Math.min(
    620,
    Math.max(300, Math.round(Math.min(vw * 0.58, vh * 0.55))),
  );
  return { w, h: Math.round(w * 1.18) };
}

function wrapIndex(i: number, n: number) {
  return ((i % n) + n) % n;
}

function SkillMedia({
  skill,
  className,
  priority,
}: {
  skill: Skill;
  className?: string;
  priority?: boolean;
}) {
  if (!skill.media) {
    return (
      <div className="flex h-full items-center justify-center font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.2em] text-white/25">
        No feed
      </div>
    );
  }
  if (isVideo(skill.media)) {
    return (
      <video
        src={skill.media}
        className={cn(
          "pointer-events-none absolute inset-0 h-full w-full object-cover",
          className,
        )}
        autoPlay
        muted
        loop
        playsInline
        draggable={false}
      />
    );
  }
  return (
    <Image
      src={skill.media}
      alt={skill.name}
      fill
      unoptimized
      priority={priority}
      draggable={false}
      className={cn("pointer-events-none object-cover", className)}
      sizes="640px"
    />
  );
}

export function AgentSkills({ agent }: { agent: Agent }) {
  const skills = agent.skills;
  const n = skills.length;
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const x = useRef(0);
  const vel = useRef(0);
  const raf = useRef<number | null>(null);
  const tween = useRef<gsap.core.Tween | null>(null);
  const dragging = useRef(false);
  const pending = useRef(false);
  const moved = useRef(false);
  const activeRef = useRef(0);
  const sizeRef = useRef({ w: 520, h: 614 });
  const pointer = useRef({
    id: -1,
    startX: 0,
    startY: 0,
    originX: 0,
    lastX: 0,
    lastT: 0,
    pressedLogical: -1,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [expanded, setExpanded] = useState<Skill | null>(null);
  const [grabbing, setGrabbing] = useState(false);
  // Same default on server + first client paint (avoid hydration mismatch).
  // Real viewport size is applied in useLayoutEffect below.
  const [size, setSize] = useState({ w: 520, h: 614 });

  sizeRef.current = size;

  const loop = useMemo(() => {
    const items: { skill: Skill; key: string; logical: number }[] = [];
    for (let c = 0; c < COPIES; c++) {
      skills.forEach((skill, i) => {
        items.push({ skill, key: `${c}-${skill.id}`, logical: i });
      });
    }
    return items;
  }, [skills]);

  const midCopy = Math.floor(COPIES / 2);

  const expandedIndex = useMemo(() => {
    if (!expanded) return -1;
    return skills.findIndex((s) => s.id === expanded.id);
  }, [expanded, skills]);

  const stopAnim = useCallback(() => {
    if (raf.current != null) {
      cancelAnimationFrame(raf.current);
      raf.current = null;
    }
    tween.current?.kill();
    tween.current = null;
  }, []);

  const metrics = useCallback(() => {
    const { w } = sizeRef.current;
    const stride = w + GAP;
    const stageW = stageRef.current?.clientWidth ?? 0;
    return {
      w,
      stride,
      loopWidth: n * stride,
      center: stageW / 2,
      total: loop.length,
    };
  }, [n, loop.length]);

  /** Silent wrap: same visuals, keep playhead inside the middle copy band. */
  const recenterSilent = useCallback(
    (fromX: number) => {
      const { loopWidth } = metrics();
      if (!n || !loopWidth) return fromX;
      let v = fromX;
      const min = -loopWidth * (midCopy + 0.5);
      const max = -loopWidth * (midCopy - 0.5);
      while (v < min) v += loopWidth;
      while (v > max) v -= loopWidth;
      return v;
    },
    [metrics, midCopy, n],
  );

  const xForAbs = useCallback(
    (abs: number) => {
      const { w, stride, center } = metrics();
      return center - (abs * stride + w / 2);
    },
    [metrics],
  );

  const nearestAbs = useCallback(
    (fromX: number) => {
      const { w, stride, center, total } = metrics();
      let best = 0;
      let bestDist = Infinity;
      let bestX = fromX;
      for (let i = 0; i < total; i++) {
        const tx = center - (i * stride + w / 2);
        const d = Math.abs(fromX - tx);
        if (d < bestDist) {
          bestDist = d;
          best = i;
          bestX = tx;
        }
      }
      return {
        abs: best,
        logical: loop[best]?.logical ?? 0,
        x: bestX,
      };
    },
    [loop, metrics],
  );

  const applyX = useCallback(
    (raw: number) => {
      const track = trackRef.current;
      if (!track || !n) return;

      const { w, stride, center } = metrics();
      x.current = raw;
      track.style.transform = `translate3d(${raw}px,0,0)`;

      let best = 0;
      let bestDist = Infinity;

      for (let i = 0; i < loop.length; i++) {
        const el = cardRefs.current[i];
        const cardCenter = i * stride + w / 2;
        const dSigned = raw + cardCenter - center;
        const d = Math.abs(dSigned);
        const t = Math.min(1, d / (stride * 1.15));
        const scale = 1 - t * 0.2;
        const opacity = Math.max(0.28, 1 - t * 0.55);
        const rotateY = Math.max(-16, Math.min(16, -dSigned / 30));
        if (el) {
          el.style.transform = `translateZ(0) scale(${scale}) rotateY(${rotateY}deg)`;
          el.style.opacity = String(opacity);
          const on = d < stride * 0.35;
          el.style.borderColor = on
            ? agent.theme.primary
            : `color-mix(in oklab, ${agent.theme.primary} 14%, transparent)`;
          el.style.boxShadow = on
            ? `0 0 56px color-mix(in oklab, ${agent.theme.primary} 42%, transparent), 0 28px 70px rgba(0,0,0,0.6)`
            : "0 18px 50px rgba(0,0,0,0.45)";
        }
        if (d < bestDist) {
          bestDist = d;
          best = loop[i].logical;
        }
      }

      if (best !== activeRef.current) {
        activeRef.current = best;
        setActiveIndex(best);
      }
    },
    [agent.theme.primary, loop, metrics, n],
  );

  const animateToX = useCallback(
    (targetX: number, onDone?: () => void) => {
      stopAnim();
      const proxy = { v: x.current };
      tween.current = gsap.to(proxy, {
        v: targetX,
        duration: 0.5,
        ease: "power3.out",
        onUpdate: () => applyX(proxy.v),
        onComplete: () => {
          // Land, then silently re-seat in the middle band (no visual change).
          applyX(recenterSilent(targetX));
          onDone?.();
        },
      });
    },
    [applyX, recenterSilent, stopAnim],
  );

  /** Snap to nearest absolute card — never jumps to another copy of the same skill. */
  const snapNearest = useCallback(() => {
    const { x: targetX } = nearestAbs(x.current);
    animateToX(targetX);
  }, [animateToX, nearestAbs]);

  /**
   * Step ±1 in the infinite strip (direction preserved).
   * Recenters first so we always have room both ways.
   */
  const stepBy = useCallback(
    (delta: number) => {
      applyX(recenterSilent(x.current));
      const { abs } = nearestAbs(x.current);
      const nextAbs = abs + delta;
      // Stay inside rendered copies; silent wrap keeps us in mid band after.
      const { total } = metrics();
      const clamped = Math.max(0, Math.min(total - 1, nextAbs));
      animateToX(xForAbs(clamped));
    },
    [animateToX, applyX, metrics, nearestAbs, recenterSilent, xForAbs],
  );

  /** Jump to a logical skill via the shortest absolute step from current seat. */
  const snapToLogical = useCallback(
    (logical: number, immediate = false) => {
      applyX(recenterSilent(x.current));
      const { abs } = nearestAbs(x.current);
      const currentLogical = wrapIndex(abs, n);
      let diff = wrapIndex(logical, n) - currentLogical;
      if (diff > n / 2) diff -= n;
      if (diff < -n / 2) diff += n;
      const targetAbs = abs + diff;
      const targetX = xForAbs(targetAbs);
      if (immediate) {
        applyX(recenterSilent(targetX));
        return;
      }
      animateToX(targetX);
    },
    [animateToX, applyX, n, nearestAbs, recenterSilent, xForAbs],
  );

  const runInertia = useCallback(() => {
    stopAnim();
    const tick = () => {
      if (Math.abs(vel.current) < 0.45) {
        raf.current = null;
        snapNearest();
        return;
      }
      // Advance, then silent wrap so inertia never hits a hard edge.
      applyX(recenterSilent(x.current + vel.current));
      vel.current *= 0.945;
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, [applyX, recenterSilent, snapNearest, stopAnim]);

  useLayoutEffect(() => {
    const onResize = () =>
      setSize(cardSize(window.innerWidth, window.innerHeight));
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useLayoutEffect(() => {
    if (!n) return;
    const abs = midCopy * n + wrapIndex(activeRef.current, n);
    applyX(xForAbs(abs));
  }, [n, size.w, applyX, midCopy, xForAbs]);

  useEffect(() => () => stopAnim(), [stopAnim]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!n) return;
      const t = e.target as HTMLElement | null;
      if (t && ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName)) return;

      if (expanded) {
        if (e.key === "Escape") {
          e.preventDefault();
          setExpanded(null);
          return;
        }
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          setExpanded(skills[(expandedIndex + 1) % n]);
          return;
        }
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          setExpanded(skills[(expandedIndex - 1 + n) % n]);
          return;
        }
        return;
      }

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        stepBy(1);
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        stepBy(-1);
      }
      if (e.key === "Enter" && skills[activeIndex]) {
        e.preventDefault();
        setExpanded(skills[activeIndex]);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [n, skills, activeIndex, expanded, expandedIndex, stepBy]);

  useEffect(() => {
    if (!expanded) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [expanded]);

  const DRAG_THRESHOLD = 8;

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 || !n) return;
    // Ignore chrome controls outside cards (shouldn't happen on stage).
    const card = (e.target as HTMLElement | null)?.closest?.(
      "[data-skill-logical]",
    ) as HTMLElement | null;
    const pressedLogical = card ? Number(card.dataset.skillLogical) : -1;

    stopAnim();
    applyX(recenterSilent(x.current));

    pending.current = true;
    dragging.current = false;
    moved.current = false;
    pointer.current = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: x.current,
      lastX: e.clientX,
      lastT: performance.now(),
      pressedLogical: Number.isFinite(pressedLogical) ? pressedLogical : -1,
    };
    vel.current = 0;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (pointer.current.id !== e.pointerId) return;
    if (!pending.current && !dragging.current) return;

    const dx = e.clientX - pointer.current.startX;
    const dy = e.clientY - pointer.current.startY;

    if (!dragging.current) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
      // Promote to real drag only after intentional movement.
      dragging.current = true;
      moved.current = true;
      pending.current = false;
      stageRef.current?.setPointerCapture(e.pointerId);
      setGrabbing(true);
      pointer.current.originX = x.current;
      pointer.current.startX = e.clientX;
      pointer.current.lastX = e.clientX;
      pointer.current.lastT = performance.now();
    }

    const dragDx = e.clientX - pointer.current.startX;
    let next = pointer.current.originX + dragDx;
    const wrapped = recenterSilent(next);
    if (wrapped !== next) {
      pointer.current.originX += wrapped - next;
      next = wrapped;
    }
    applyX(next);

    const now = performance.now();
    const dt = Math.max(8, now - pointer.current.lastT);
    vel.current = ((e.clientX - pointer.current.lastX) / dt) * 16;
    pointer.current.lastX = e.clientX;
    pointer.current.lastT = now;
  };

  const endDrag = (e: React.PointerEvent) => {
    if (pointer.current.id !== e.pointerId) return;

    const wasDragging = dragging.current;
    const logical = pointer.current.pressedLogical;

    pending.current = false;
    dragging.current = false;
    pointer.current.id = -1;
    setGrabbing(false);
    try {
      stageRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      /* ok */
    }

    if (!wasDragging) {
      // Pure click — open the pressed card.
      if (logical >= 0 && logical < n && skills[logical]) {
        snapToLogical(logical);
        setExpanded(skills[logical]);
      }
      moved.current = false;
      return;
    }

    if (Math.abs(vel.current) > 0.8) runInertia();
    else snapNearest();
    moved.current = false;
  };

  if (!n) return null;

  const pageBg = "#07090d";

  return (
    <section
      id="skills"
      className="relative scroll-mt-32 overflow-x-clip py-24"
      style={
        {
          "--agent-primary": agent.theme.primary,
          "--agent-secondary": agent.theme.secondary,
          "--agent-bg": agent.theme.background,
          "--agent-muted": agent.theme.muted,
        } as React.CSSProperties
      }
    >
      {/* Soft page vignette — no box, carousel feels native to the page */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 70% 65% at 50% 48%, color-mix(in oklab, ${agent.theme.primary} 10%, transparent), transparent 68%),
            radial-gradient(ellipse 95% 80% at 50% 50%, transparent 42%, ${pageBg} 92%)
          `,
        }}
      />

      <div className="relative mx-auto max-w-[1500px] px-5 md:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Combat"
            title="Skill Console"
            description="Infinite drag — snap a module, click to expand the full readout."
          />
        </ScrollReveal>
      </div>

      <div className="relative mt-10">
        <div className="relative">
          <button
            type="button"
            aria-label="Previous skill"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => stepBy(-1)}
            className="group absolute left-0 top-1/2 z-30 flex w-14 -translate-y-1/2 items-center justify-center md:w-16"
            style={{ height: size.h }}
          >
            <span
              className="font-[family-name:var(--font-agent)] text-2xl leading-none opacity-35 transition duration-300 group-hover:translate-x-[-2px] group-hover:opacity-90 md:text-3xl"
              style={{ color: agent.theme.primary }}
            >
              ‹
            </span>
          </button>
          <button
            type="button"
            aria-label="Next skill"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => stepBy(1)}
            className="group absolute right-0 top-1/2 z-30 flex w-14 -translate-y-1/2 items-center justify-center md:w-16"
            style={{ height: size.h }}
          >
            <span
              className="font-[family-name:var(--font-agent)] text-2xl leading-none opacity-35 transition duration-300 group-hover:translate-x-[2px] group-hover:opacity-90 md:text-3xl"
              style={{ color: agent.theme.primary }}
            >
              ›
            </span>
          </button>

          <div
            ref={stageRef}
            className={cn(
              "relative select-none [perspective:1400px]",
              grabbing ? "cursor-grabbing" : "cursor-grab",
            )}
            style={{ height: size.h + 72, touchAction: "none" }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            {/* Edge fades into page */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[18%] md:w-[22%]"
              style={{
                background: `linear-gradient(to right, ${pageBg} 0%, color-mix(in oklab, ${pageBg} 75%, transparent) 45%, transparent 100%)`,
              }}
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 z-20 w-[18%] md:w-[22%]"
              style={{
                background: `linear-gradient(to left, ${pageBg} 0%, color-mix(in oklab, ${pageBg} 75%, transparent) 45%, transparent 100%)`,
              }}
            />
            <div
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-16"
              style={{
                background: `linear-gradient(to bottom, ${pageBg}, transparent)`,
              }}
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20"
              style={{
                background: `linear-gradient(to top, ${pageBg}, transparent)`,
              }}
            />

            <div
              ref={trackRef}
              className="absolute top-1/2 left-0 flex will-change-transform"
              style={{
                gap: GAP,
                marginTop: -size.h / 2,
                transformStyle: "preserve-3d",
              }}
            >
              {loop.map((item, i) => (
                <button
                  key={item.key}
                  type="button"
                  data-skill-logical={item.logical}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  onClick={(e) => {
                    // Stage pointer handler owns click-vs-drag; avoid double-open.
                    e.preventDefault();
                  }}
                  className="relative shrink-0 overflow-hidden border text-left"
                  style={{
                    width: size.w,
                    height: size.h,
                    borderRadius: 28,
                    borderColor: `color-mix(in oklab, ${agent.theme.primary} 14%, transparent)`,
                    boxShadow: "0 18px 50px rgba(0,0,0,0.45)",
                    transform: "translateZ(0) scale(0.86)",
                    opacity: 0.45,
                  }}
                  aria-label={`${KIND_LABEL[item.skill.kind]}: ${shortName(item.skill.name)}`}
                >
                  <SkillMedia
                    skill={item.skill}
                    priority={
                      item.logical < 3 &&
                      i >= midCopy * n &&
                      i < midCopy * n + 3
                    }
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/15" />
                  <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                    <p
                      className="font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.24em] md:text-[11px]"
                      style={{ color: agent.theme.primary }}
                    >
                      {String(item.logical + 1).padStart(2, "0")} ·{" "}
                      {KIND_LABEL[item.skill.kind]}
                    </p>
                    <p className="mt-1.5 font-[family-name:var(--font-agent)] text-lg font-semibold uppercase leading-tight tracking-wide text-white md:text-xl">
                      {shortName(item.skill.name)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-3 flex items-center justify-center gap-1.5 px-5">
          {skills.map((skill, i) => (
            <button
              key={`dot-${skill.id}`}
              type="button"
              aria-label={`Go to ${shortName(skill.name)}`}
              onClick={() => snapToLogical(i)}
              className="h-1.5 rounded-full transition-all"
              style={{
                width: i === activeIndex ? 22 : 6,
                backgroundColor:
                  i === activeIndex
                    ? agent.theme.primary
                    : `color-mix(in oklab, ${agent.theme.primary} 28%, transparent)`,
              }}
            />
          ))}
        </div>

        <p
          className="mt-4 text-center font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.2em]"
          style={{ color: agent.theme.muted }}
        >
          Infinite drag · snap · click to expand · {activeIndex + 1} / {n}
        </p>
      </div>

      <AnimatePresence>
        {expanded ? (
          <motion.div
            key="skill-expand"
            role="dialog"
            aria-modal
            aria-label={expanded.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
            onClick={() => setExpanded(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative grid max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-2xl border bg-[#07090d] md:grid-cols-[1.15fr_1fr]"
              style={{ borderColor: agent.theme.primary }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative min-h-[16rem] bg-black md:min-h-[28rem]">
                <SkillMedia skill={expanded} priority />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
              </div>

              <div className="flex flex-col justify-between gap-6 overflow-y-auto p-5 md:p-8">
                <div>
                  <p
                    className="font-[family-name:var(--font-agent)] text-[11px] font-semibold uppercase tracking-[0.28em]"
                    style={{ color: agent.theme.primary }}
                  >
                    {KIND_LABEL[expanded.kind]} ·{" "}
                    {String(expandedIndex + 1).padStart(2, "0")} /{" "}
                    {String(n).padStart(2, "0")}
                  </p>
                  <h3
                    className="mt-3 font-[family-name:var(--font-agent)] text-3xl font-bold uppercase leading-[1.02] tracking-tight md:text-4xl"
                    style={{ color: agent.theme.secondary }}
                  >
                    {expanded.name}
                  </h3>
                  <div
                    className="mt-4 h-px w-20"
                    style={{ backgroundColor: agent.theme.primary }}
                  />
                  <p className="mt-5 text-sm leading-relaxed text-white/88 md:text-base">
                    {expanded.description}
                  </p>
                  {expanded.stats ? (
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {expanded.stats.dmg ? (
                        <li
                          className="border px-2.5 py-1 font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.16em]"
                          style={{
                            borderColor: `color-mix(in oklab, ${agent.theme.primary} 35%, transparent)`,
                            color: agent.theme.secondary,
                          }}
                        >
                          DMG {expanded.stats.dmg}
                        </li>
                      ) : null}
                      {expanded.stats.daze ? (
                        <li
                          className="border px-2.5 py-1 font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.16em]"
                          style={{
                            borderColor: `color-mix(in oklab, ${agent.theme.primary} 35%, transparent)`,
                            color: agent.theme.secondary,
                          }}
                        >
                          Daze {expanded.stats.daze}
                        </li>
                      ) : null}
                      {expanded.stats.energy ? (
                        <li
                          className="border px-2.5 py-1 font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.16em]"
                          style={{
                            borderColor: `color-mix(in oklab, ${agent.theme.primary} 35%, transparent)`,
                            color: agent.theme.secondary,
                          }}
                        >
                          Energy {expanded.stats.energy}
                        </li>
                      ) : null}
                    </ul>
                  ) : null}
                </div>

                <div
                  className="flex items-center justify-between gap-3 border-t pt-4"
                  style={{
                    borderColor: `color-mix(in oklab, ${agent.theme.primary} 20%, transparent)`,
                  }}
                >
                  <button
                    type="button"
                    className="font-[family-name:var(--font-agent)] text-[11px] uppercase tracking-[0.2em] text-white/70 hover:text-white"
                    onClick={() => {
                      const next = skills[(expandedIndex - 1 + n) % n];
                      setExpanded(next);
                      snapToLogical((expandedIndex - 1 + n) % n);
                    }}
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    className="font-[family-name:var(--font-agent)] text-[11px] uppercase tracking-[0.2em] text-white/70 hover:text-white"
                    onClick={() => setExpanded(null)}
                  >
                    Close Esc
                  </button>
                  <button
                    type="button"
                    className="font-[family-name:var(--font-agent)] text-[11px] uppercase tracking-[0.2em] text-white/70 hover:text-white"
                    onClick={() => {
                      const next = skills[(expandedIndex + 1) % n];
                      setExpanded(next);
                      snapToLogical((expandedIndex + 1) % n);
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
