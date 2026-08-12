"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getAgentBySlug } from "@/data/agents";
import { useIsMobile, usePrefersReducedMotion } from "@/lib/media";
import type { Agent } from "@/types/agent";

type OrbitNode = {
  key: string;
  name: string;
  label: string;
  note: string;
  slug?: string;
  icon?: string;
  angle: number;
  radius: number;
  weight: number;
};

function weightFromLabel(label: string) {
  const l = label.toLowerCase();
  if (l.includes("family") || l.includes("partner") || l.includes("bond"))
    return 1;
  if (l.includes("rival") || l.includes("faction")) return 0.75;
  return 0.55;
}

export function AgentRelationships({ agent }: { agent: Agent }) {
  const rels = agent.relationships;
  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();
  const [spin, setSpin] = useState(0);
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const nodes: OrbitNode[] = useMemo(() => {
    const n = rels.length || 1;
    return rels.map((rel, i) => {
      const other = rel.agentSlug ? getAgentBySlug(rel.agentSlug) : undefined;
      const weight = weightFromLabel(rel.label);
      return {
        key: `${rel.name}-${i}`,
        name: rel.name,
        label: rel.label,
        note: rel.note,
        slug: rel.agentSlug,
        icon:
          rel.icon ??
          other?.media?.icon ??
          other?.media?.card ??
          other?.media?.portrait,
        angle: (i / n) * Math.PI * 2 - Math.PI / 2,
        radius: isMobile ? 34 : 38 - weight * 6,
        weight,
      };
    });
  }, [rels, isMobile]);

  const active = nodes.find((n) => n.key === activeKey) ?? null;

  useEffect(() => {
    if (reducedMotion || isMobile || activeKey) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      setSpin(((now - start) / 48000) * 360);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reducedMotion, isMobile, activeKey]);

  if (!rels.length) return null;

  const selfIcon =
    agent.media?.icon ?? agent.media?.circleIcon ?? agent.media?.portrait;

  return (
    <section
      id="relationships"
      className="scroll-mt-32 border-y border-white/5 px-5 py-24 md:px-8"
      style={
        {
          background: `linear-gradient(180deg, #080b11, color-mix(in oklab, ${agent.theme.background} 55%, #080b11))`,
          "--agent-primary": agent.theme.primary,
          "--agent-secondary": agent.theme.secondary,
          "--agent-muted": agent.theme.muted,
        } as React.CSSProperties
      }
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Relationships"
            title="Connection Graph"
            description="You at the hub — others orbit by bond weight. Select a link to read the note."
          />
        </ScrollReveal>

        <div className="relative mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div
            className="relative mx-auto aspect-square w-full max-w-xl overflow-hidden border"
            style={{
              borderColor: `color-mix(in oklab, ${agent.theme.primary} 28%, transparent)`,
              background:
                "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.04), transparent 55%)",
            }}
          >
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden
            >
              {nodes.map((node) => {
                const a = node.angle + (spin * Math.PI) / 180;
                const x = 50 + Math.cos(a) * node.radius;
                const y = 50 + Math.sin(a) * node.radius;
                const lit = !activeKey || activeKey === node.key;
                return (
                  <line
                    key={`line-${node.key}`}
                    x1="50%"
                    y1="50%"
                    x2={`${x}%`}
                    y2={`${y}%`}
                    stroke={agent.theme.primary}
                    strokeWidth={1 + node.weight * 2}
                    opacity={lit ? 0.55 : 0.12}
                  />
                );
              })}
            </svg>

            {/* Center self */}
            <div className="absolute left-1/2 top-1/2 z-10 h-24 w-24 -translate-x-1/2 -translate-y-1/2 md:h-28 md:w-28">
              <div
                className="relative h-full w-full overflow-hidden rounded-full border-2"
                style={{
                  borderColor: agent.theme.primary,
                  boxShadow: `0 0 40px color-mix(in oklab, ${agent.theme.primary} 45%, transparent)`,
                }}
              >
                {selfIcon ? (
                  <Image
                    src={selfIcon}
                    alt={agent.codename}
                    fill
                    className="object-cover"
                    sizes="112px"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-black text-xs text-white/50">
                    {agent.codename}
                  </div>
                )}
              </div>
              <p
                className="mt-2 text-center font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.2em]"
                style={{ color: agent.theme.primary }}
              >
                {agent.codename}
              </p>
            </div>

            {nodes.map((node) => {
              const a = node.angle + (spin * Math.PI) / 180;
              const x = 50 + Math.cos(a) * node.radius;
              const y = 50 + Math.sin(a) * node.radius;
              const size = 48 + node.weight * 28;
              const on = activeKey === node.key;

              return (
                <button
                  key={node.key}
                  type="button"
                  onClick={() =>
                    setActiveKey((cur) => (cur === node.key ? null : node.key))
                  }
                  className="absolute z-20 -translate-x-1/2 -translate-y-1/2 transition"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    width: size,
                    height: size,
                  }}
                  aria-pressed={on}
                  aria-label={`${node.name}: ${node.label}`}
                >
                  <span
                    className="relative block h-full w-full overflow-hidden rounded-full border bg-black/70"
                    style={{
                      borderColor: on
                        ? agent.theme.primary
                        : `color-mix(in oklab, ${agent.theme.primary} 35%, transparent)`,
                      boxShadow: on
                        ? `0 0 24px color-mix(in oklab, ${agent.theme.primary} 50%, transparent)`
                        : undefined,
                      transform: on ? "scale(1.08)" : "scale(1)",
                    }}
                  >
                    {node.icon ? (
                      <Image
                        src={node.icon}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    ) : (
                      <span className="flex h-full items-center justify-center text-[10px] text-white/50">
                        {node.name.slice(0, 2)}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex min-h-[16rem] flex-col justify-center">
            <AnimatePresence mode="wait">
              {active ? (
                <motion.article
                  key={active.key}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.3 }}
                  className="border p-6"
                  style={{
                    borderColor: `color-mix(in oklab, ${agent.theme.primary} 35%, transparent)`,
                    backgroundColor: "rgba(0,0,0,0.35)",
                  }}
                >
                  <p
                    className="font-[family-name:var(--font-agent)] text-[11px] uppercase tracking-[0.24em]"
                    style={{ color: agent.theme.primary }}
                  >
                    {active.label}
                  </p>
                  <h3
                    className="mt-2 font-[family-name:var(--font-agent)] text-3xl font-bold uppercase"
                    style={{ color: agent.theme.secondary }}
                  >
                    {active.name}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-white/80">
                    {active.note}
                  </p>
                  {active.slug ? (
                    <Link
                      href={`/agents/${active.slug}`}
                      className="mt-6 inline-block font-[family-name:var(--font-agent)] text-[11px] uppercase tracking-[0.22em] transition hover:brightness-125"
                      style={{ color: agent.theme.primary }}
                    >
                      Open dossier ↗
                    </Link>
                  ) : null}
                </motion.article>
              ) : (
                <motion.p
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="font-[family-name:var(--font-agent)] text-sm uppercase tracking-[0.2em]"
                  style={{ color: agent.theme.muted }}
                >
                  Select an orbiting agent to inspect the bond.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
