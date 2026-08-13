"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface OrbitingItems3DProps {
  /**
   * The radius of the ellipse on X-axis in percentage, relative to the container.
   */
  radiusX?: number;

  /**
   * The radius of the ellipse on Y-axis in percentage, relative to the container.
   */
  radiusY?: number;

  /**
   * The angle at which ellipse is tilted to x-axis.
   */
  tiltAngle?: number;

  /**
   * Ms per 1° of revolution (Animata API). Higher = slower.
   */
  duration?: number;

  /**
   * Orbit speed multiplier while hovering the stage (default ~0.42 = slower).
   */
  hoverSpeed?: number;

  /**
   * Center scale while hovering (default 0.9).
   */
  hoverCenterScale?: number;

  /**
   * Node scale multiplier while hovering (default 1.12).
   */
  hoverNodeScale?: number;

  /**
   * Center element (agent icon / focus art).
   */
  center?: ReactNode;

  /**
   * The items to orbit around the center of the parent element.
   */
  items: ReactNode[];

  /**
   * Class name for the background element.
   */
  backgroundClassName?: string;

  /**
   * Class name for the container element.
   */
  containerClassName?: string;

  /**
   * Additional classes for the item container.
   */
  className?: string;
}

export default function OrbitingItems3D({
  radiusX = 50,
  radiusY = 24,
  tiltAngle = 360 - 30,
  duration = 25,
  hoverSpeed = 0.42,
  hoverCenterScale = 0.9,
  hoverNodeScale = 1.12,
  center,
  items,
  backgroundClassName,
  containerClassName,
  className,
}: OrbitingItems3DProps) {
  const [baseAngle, setBaseAngle] = useState(0);
  const [hovered, setHovered] = useState(false);
  const hoveredRef = useRef(false);
  const durationRef = useRef(duration);
  const hoverSpeedRef = useRef(hoverSpeed);

  durationRef.current = duration;
  hoverSpeedRef.current = hoverSpeed;

  // Single shared clock — equal spacing, no per-node drift / gap.
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let angle = 0;

    const tick = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;
      const msPerDeg = Math.max(8, durationRef.current);
      const speed = hoveredRef.current ? hoverSpeedRef.current : 1;
      angle = (angle + (dt / msPerDeg) * speed) % 360;
      setBaseAngle(angle);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const n = items.length || 1;
  const step = 360 / n;
  const nodeBoost = hovered ? hoverNodeScale : 1;

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 z-10 flex items-center justify-center",
        containerClassName,
      )}
    >
      {backgroundClassName ? (
        <div
          className={cn(
            "absolute inset-0 -z-10 h-full w-full",
            backgroundClassName,
          )}
        />
      ) : null}
      <div
        className={cn(
          "relative flex h-80 w-80 items-center justify-center pointer-events-auto md:h-[28rem] md:w-[28rem]",
          className,
        )}
        onPointerEnter={() => {
          hoveredRef.current = true;
          setHovered(true);
        }}
        onPointerLeave={() => {
          hoveredRef.current = false;
          setHovered(false);
        }}
      >
        {center ? (
          <div
            className="relative origin-center pointer-events-none will-change-transform"
            style={{
              // Mid-stack: nodes with front < ~0.5 pass behind; front nodes stay above.
              zIndex: 10,
              transform: `scale(${hovered ? hoverCenterScale : 1})`,
              transition: "transform 380ms ease-out",
            }}
          >
            {center}
          </div>
        ) : null}
        {items.map((item, index) => {
          const angle = (baseAngle + index * step) % 360;
          const radians = (angle * Math.PI) / 180;
          const x = radiusX * Math.cos(radians);
          const y = radiusY * Math.sin(radians);
          const tiltRadians = (tiltAngle * Math.PI) / 180;
          const xTilted = x * Math.cos(tiltRadians) - y * Math.sin(tiltRadians);
          const yTilted = x * Math.sin(tiltRadians) + y * Math.cos(tiltRadians);

          // Animata hemisphere: 0–180 = frente, 180–360 = fundo (passa atrás do centro).
          // Smooth ramp near the 180° / 0° seams — no hard pop.
          const a = angle;
          let frontness: number;
          if (a < 155) frontness = 1;
          else if (a < 205) frontness = 1 - (a - 155) / 50;
          else if (a < 335) frontness = 0;
          else frontness = (a - 335) / 25;

          const depthScale = 0.94 + frontness * 0.18;
          // Center sits at z=10; back nodes 0–8, front nodes 12–20.
          const zIndex =
            frontness < 0.5
              ? Math.round(frontness * 16)
              : Math.round(12 + (frontness - 0.5) * 16);
          const behindLift = (1 - frontness) * 5;
          const opacity = 0.62 + frontness * 0.38;

          return (
            <div
              key={index}
              className="absolute flex items-center justify-center"
              style={{
                left: `${50 + xTilted}%`,
                top: `${50 + yTilted - behindLift}%`,
                transform: `translate(-50%, -50%) scale(${depthScale})`,
                zIndex,
                opacity,
              }}
            >
              <div
                className="pointer-events-auto will-change-transform"
                style={{
                  transform: `scale(${nodeBoost})`,
                  transition: "transform 320ms ease-out",
                }}
              >
                {item}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
