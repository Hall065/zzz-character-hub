"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getAgentBySlug } from "@/data/agents";
import { cn } from "@/lib/cn";
import type { Agent, TeamComp } from "@/types/agent";

type Node = {
  key: string;
  name: string;
  slug?: string;
  icon?: string;
  isSelf: boolean;
  x: number;
  y: number;
};

function layoutTeam(team: TeamComp, selfName: string): Node[] {
  const members = team.members;
  const n = members.length;
  if (n === 0) return [];

  // Self near top-center; partners fan below as a synergy web
  return members.map((m, i) => {
    const isSelf =
      m.slug === undefined
        ? m.name.toLowerCase().includes(selfName.toLowerCase().slice(0, 4))
        : false;
    const t = n === 1 ? 0.5 : i / (n - 1);
    const known = m.slug ? getAgentBySlug(m.slug) : undefined;
    return {
      key: `${team.id}-${m.name}-${i}`,
      name: m.name,
      slug: m.slug,
      icon:
        m.icon ??
        known?.media?.icon ??
        known?.media?.card ??
        known?.media?.portrait,
      isSelf: Boolean(isSelf) || i === 0,
      x: 18 + t * 64,
      y: i === 0 ? 28 : 58 + (i % 2) * 12,
    };
  });
}

export function AgentTeams({ agent }: { agent: Agent }) {
  const teams = agent.teams;
  const [activeId, setActiveId] = useState(teams[0]?.id ?? "");
  const [hoverKey, setHoverKey] = useState<string | null>(null);

  const active = useMemo(
    () => teams.find((t) => t.id === activeId) ?? teams[0],
    [teams, activeId],
  );

  const nodes = useMemo(
    () => (active ? layoutTeam(active, agent.codename) : []),
    [active, agent.codename],
  );

  if (!teams.length) return null;

  return (
    <section
      id="teams"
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
            eyebrow="Teams"
            title="Synergy Network"
            description="Composition as a web — hover a node to stress the links."
          />
        </ScrollReveal>

        <div className="mt-8 flex flex-wrap gap-2">
          {teams.map((team) => {
            const on = team.id === active?.id;
            return (
              <button
                key={team.id}
                type="button"
                onClick={() => setActiveId(team.id)}
                className={cn(
                  "border px-4 py-2 font-[family-name:var(--font-agent)] text-[11px] uppercase tracking-[0.2em] transition",
                  on ? "text-black" : "text-white/60 hover:text-white",
                )}
                style={{
                  borderColor: on
                    ? agent.theme.primary
                    : `color-mix(in oklab, ${agent.theme.primary} 25%, transparent)`,
                  backgroundColor: on ? agent.theme.primary : "transparent",
                }}
              >
                {team.name}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {active ? (
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="relative mt-6 overflow-hidden border"
              style={{
                borderColor: `color-mix(in oklab, ${agent.theme.primary} 28%, transparent)`,
                background: `radial-gradient(ellipse at 50% 30%, color-mix(in oklab, ${agent.theme.primary} 12%, transparent), #07090d 60%)`,
              }}
            >
              <div className="relative h-[min(62vh,520px)] w-full">
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden
                >
                  {nodes.map((a, i) =>
                    nodes.slice(i + 1).map((b) => {
                      const lit =
                        hoverKey == null ||
                        hoverKey === a.key ||
                        hoverKey === b.key;
                      return (
                        <motion.line
                          key={`${a.key}-${b.key}`}
                          x1={`${a.x}%`}
                          y1={`${a.y}%`}
                          x2={`${b.x}%`}
                          y2={`${b.y}%`}
                          stroke={agent.theme.primary}
                          strokeWidth={lit ? 2.2 : 1}
                          initial={false}
                          animate={{
                            opacity: lit ? 0.75 : 0.15,
                          }}
                          style={{
                            filter: lit
                              ? `drop-shadow(0 0 6px ${agent.theme.primary})`
                              : undefined,
                          }}
                        />
                      );
                    }),
                  )}
                </svg>

                {nodes.map((node) => {
                  const lit = hoverKey == null || hoverKey === node.key;
                  const inner = (
                    <>
                      <div
                        className="relative mx-auto h-16 w-16 overflow-hidden border md:h-20 md:w-20"
                        style={{
                          borderColor: lit
                            ? agent.theme.primary
                            : `color-mix(in oklab, ${agent.theme.primary} 25%, transparent)`,
                          boxShadow: lit
                            ? `0 0 28px color-mix(in oklab, ${agent.theme.primary} 40%, transparent)`
                            : undefined,
                          backgroundColor: "#0a0c10",
                        }}
                      >
                        {node.icon ? (
                          <Image
                            src={node.icon}
                            alt=""
                            fill
                            className="object-contain p-1"
                            sizes="80px"
                          />
                        ) : (
                          <span className="flex h-full items-center justify-center text-[10px] text-white/40">
                            {node.name.slice(0, 2)}
                          </span>
                        )}
                      </div>
                      <p
                        className="mt-2 max-w-[7rem] text-center font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.16em]"
                        style={{
                          color: lit ? agent.theme.secondary : agent.theme.muted,
                        }}
                      >
                        {node.name}
                      </p>
                    </>
                  );

                  return (
                    <div
                      key={node.key}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${node.x}%`, top: `${node.y}%` }}
                      onMouseEnter={() => setHoverKey(node.key)}
                      onMouseLeave={() => setHoverKey(null)}
                    >
                      {node.slug ? (
                        <Link
                          href={`/agents/${node.slug}`}
                          className="block transition hover:scale-105"
                        >
                          {inner}
                        </Link>
                      ) : (
                        <div className="block">{inner}</div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div
                className="border-t px-5 py-5 md:px-8"
                style={{
                  borderColor: `color-mix(in oklab, ${agent.theme.primary} 22%, transparent)`,
                  backgroundColor: "rgba(0,0,0,0.35)",
                }}
              >
                <p
                  className="font-[family-name:var(--font-agent)] text-[11px] uppercase tracking-[0.24em]"
                  style={{ color: agent.theme.primary }}
                >
                  Why this team works
                </p>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/80 md:text-base">
                  {active.why}
                </p>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
