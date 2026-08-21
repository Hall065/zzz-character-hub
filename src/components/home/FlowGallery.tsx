"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef } from "react";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/media";

export type FlowGalleryCard = {
  src: string;
  alt: string;
  href?: string;
  accent?: string;
};

type FlowGalleryProps = {
  cards: FlowGalleryCard[];
  speed?: number;
  amplitude?: number;
  columns?: number;
  gap?: number;
  cardSize?: number;
  className?: string;
};

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function samplePath(
  t: number,
  keys: { t: number; x: number; y: number; z: number }[],
) {
  if (t <= keys[0].t) {
    const a = keys[0];
    const b = keys[1] ?? a;
    const dt = b.t - a.t || 1;
    const u = (t - a.t) / dt;
    return {
      x: lerp(a.x, b.x, u),
      y: lerp(a.y, b.y, u),
      z: lerp(a.z, b.z, u),
    };
  }
  const last = keys[keys.length - 1];
  const prev = keys[keys.length - 2] ?? last;
  if (t >= last.t) {
    const dt = last.t - prev.t || 1;
    const u = (t - last.t) / dt;
    return {
      x: lerp(prev.x, last.x, 1 + u),
      y: lerp(prev.y, last.y, 1 + u),
      z: lerp(prev.z, last.z, 1 + u),
    };
  }

  for (let i = 0; i < keys.length - 1; i += 1) {
    const a = keys[i];
    const b = keys[i + 1];
    if (t > b.t) continue;
    const u = smoothstep(a.t, b.t, t);
    return {
      x: lerp(a.x, b.x, u),
      y: lerp(a.y, b.y, u),
      z: lerp(a.z, b.z, u),
    };
  }
  return { x: last.x, y: last.y, z: last.z };
}

/**
 * 4-column 3D river:
 * far/top-left → center → long fall toward the camera.
 */
export function FlowGallery({
  cards,
  speed = 2,
  amplitude: _amplitude = 600,
  columns = 4,
  gap = 38,
  cardSize = 210,
  className,
}: FlowGalleryProps) {
  const reducedMotion = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const draggingRef = useRef(false);
  const lastPtrRef = useRef({ x: 0, y: 0 });
  const dragDistRef = useRef(0);
  const cardElsRef = useRef<HTMLElement[]>([]);
  const sizeRef = useRef({ w: 1200, h: 800 });

  const copies = 2;

  const padded = useMemo(() => {
    if (!cards.length) return [];
    const minCount = columns * 12;
    const next = [...cards];
    let i = 0;
    while (next.length < minCount) {
      next.push(cards[i % cards.length]);
      i += 1;
    }
    while (next.length % columns !== 0) {
      next.push(cards[next.length % cards.length]);
    }
    return next;
  }, [cards, columns]);

  const looped = useMemo(() => {
    if (!padded.length) return [];
    return Array.from({ length: copies }, (_, copy) =>
      padded.map((card, i) => ({
        ...card,
        key: `${copy}-${i}-${card.src}`,
      })),
    ).flat();
  }, [padded]);

  const cell = cardSize + gap;
  const rowsPerSet = Math.max(1, padded.length / columns);
  const setHeight = rowsPerSet * cell;

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !looped.length) return;

    cardElsRef.current = Array.from(
      root.querySelectorAll<HTMLElement>("[data-flow-card]"),
    );

    const measure = () => {
      sizeRef.current = {
        w: root.clientWidth || window.innerWidth,
        h: root.clientHeight || window.innerHeight,
      };
    };
    measure();

    const auto = reducedMotion ? speed * 0.12 : speed * 0.48;
    let raf = 0;

    const layout = () => {
      const { w: vw, h: vh } = sizeRef.current;
      const wrapped =
        ((offsetRef.current % setHeight) + setHeight) % setHeight;
      const mid = (columns - 1) / 2;

      const keys = [
        { t: 0, x: vw * 0.12, y: vh * 0.38, z: 520 },
        { t: 0.24, x: vw * 0.07, y: vh * 0.04, z: 40 },
        { t: 0.48, x: vw * 0.02, y: -vh * 0.2, z: -720 },
        { t: 0.7, x: -vw * 0.05, y: -vh * 0.38, z: -1480 },
        { t: 0.84, x: -vw * 0.3, y: -vh * 0.52, z: -2360 },
        { t: 1, x: -vw * 0.52, y: -vh * 0.26, z: -3600 },
      ];

      cardElsRef.current.forEach((el, i) => {
        const col = i % columns;
        const row = Math.floor(i / columns);
        const localRow = row % rowsPerSet;
        const copy = Math.floor(row / rowsPerSet);
        const along = copy * setHeight + localRow * cell - wrapped;
        const t = along / setHeight;

        const path = samplePath(t, keys);
        const tc = Math.max(0, Math.min(1, t));
        const spread = lerp(1.42, 0.26, tc);
        const x = path.x + (col - mid) * cell * spread;
        const y = path.y;
        const z = path.z + (col - mid) * 18;

        const rx = lerp(10, 56, tc);
        const ry = lerp(6, -26, smoothstep(0.58, 1, tc));
        const rz = lerp(-2, -10, tc);
        const sc = lerp(1.52, 0.48, tc);

        const fade =
          smoothstep(-0.08, 0.02, t) * (1 - smoothstep(0.96, 1.08, t));

        el.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`;
        el.style.opacity = String(fade);
        el.style.zIndex = String(Math.round((1 - tc) * 120));
        el.style.pointerEvents = fade < 0.25 ? "none" : "auto";
      });
    };

    const tick = () => {
      if (!draggingRef.current) {
        offsetRef.current += auto + velocityRef.current;
        velocityRef.current *= 0.935;
        if (Math.abs(velocityRef.current) < 0.02) velocityRef.current = 0;
      }
      layout();
      raf = requestAnimationFrame(tick);
    };
    layout();
    raf = requestAnimationFrame(tick);

    const alongRibbon = (dx: number, dy: number) => dy * 0.9 + dx * 0.28;

    const onDown = (e: PointerEvent) => {
      draggingRef.current = true;
      dragDistRef.current = 0;
      velocityRef.current = 0;
      lastPtrRef.current = { x: e.clientX, y: e.clientY };
      root.setPointerCapture(e.pointerId);
    };

    const onMove = (e: PointerEvent) => {
      if (!draggingRef.current) return;
      const dx = e.clientX - lastPtrRef.current.x;
      const dy = e.clientY - lastPtrRef.current.y;
      lastPtrRef.current = { x: e.clientX, y: e.clientY };
      const d = alongRibbon(dx, dy);
      dragDistRef.current += Math.abs(d);
      offsetRef.current += d;
      velocityRef.current = d;
    };

    const onUp = (e: PointerEvent) => {
      draggingRef.current = false;
      if (root.hasPointerCapture(e.pointerId)) {
        root.releasePointerCapture(e.pointerId);
      }
    };

    const onWheel = (e: WheelEvent) => {
      offsetRef.current += e.deltaY * 0.32;
      velocityRef.current += e.deltaY * 0.035;
    };

    const onClickCapture = (e: MouseEvent) => {
      if (dragDistRef.current > 8) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    root.addEventListener("pointerdown", onDown);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerup", onUp);
    root.addEventListener("pointercancel", onUp);
    root.addEventListener("wheel", onWheel, { passive: true });
    root.addEventListener("click", onClickCapture, true);
    window.addEventListener("resize", measure);

    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointercancel", onUp);
      root.removeEventListener("wheel", onWheel);
      root.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("resize", measure);
    };
  }, [
    cell,
    columns,
    looped.length,
    reducedMotion,
    rowsPerSet,
    setHeight,
    speed,
  ]);

  return (
    <div
      ref={rootRef}
      data-lenis-prevent
      className={cn(
        "absolute inset-0 cursor-grab overflow-hidden active:cursor-grabbing",
        className,
      )}
    >
      <div
        className="absolute inset-0"
        style={{ perspective: "1100px", perspectiveOrigin: "42% 36%" }}
      >
        <div
          className="absolute left-1/2 top-1/2 touch-none"
          style={{
            width: 0,
            height: 0,
            transformStyle: "preserve-3d",
          }}
        >
          {looped.map((card) => {
            const inner = (
              <span className="relative block h-full w-full overflow-hidden rounded-[28px] bg-[#111] shadow-[0_28px_56px_rgba(0,0,0,0.58)]">
                {/* native img: Next/Image fill was stacking untransformed copies at the origin */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.src}
                  alt={card.alt}
                  draggable={false}
                  className="pointer-events-none h-full w-full object-cover"
                />
              </span>
            );

            return (
              <div
                key={card.key}
                data-flow-card
                className="absolute will-change-transform"
                style={{
                  width: cardSize,
                  height: cardSize,
                  left: -cardSize / 2,
                  top: -cardSize / 2,
                  opacity: 0,
                  transform: "translate3d(0px, -1800px, -4000px)",
                  transformStyle: "preserve-3d",
                }}
              >
                {card.href ? (
                  <Link
                    href={card.href}
                    aria-label={card.alt}
                    className="block h-full w-full"
                    draggable={false}
                  >
                    {inner}
                  </Link>
                ) : (
                  inner
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
