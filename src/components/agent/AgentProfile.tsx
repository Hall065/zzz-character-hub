"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import type { Agent } from "@/types/agent";

export function AgentProfile({ agent }: { agent: Agent }) {
  const fields = [
    ["Codename", agent.codename],
    ["Faction", agent.faction],
    ["Attribute", agent.attribute],
    ["Specialty", agent.specialty],
    ["Rank", agent.rank],
    ["Role", agent.review?.roleLabel ?? agent.specialty],
  ] as const;

  return (
    <section
      id="profile"
      className="relative scroll-mt-32 overflow-hidden px-5 pb-24 pt-10 md:px-8 md:pt-14"
      style={
        {
          "--agent-primary": agent.theme.primary,
          "--agent-secondary": agent.theme.secondary,
          "--agent-bg": agent.theme.background,
          "--agent-muted": agent.theme.muted,
        } as React.CSSProperties
      }
    >
      {/* Continuity from Hero handoff */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40"
        style={{
          background: `linear-gradient(180deg, color-mix(in oklab, ${agent.theme.background} 92%, black), transparent)`,
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full opacity-30 blur-3xl"
        style={{
          background: `radial-gradient(circle, color-mix(in oklab, ${agent.theme.primary} 40%, transparent), transparent 70%)`,
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="mb-3 flex items-center gap-3">
            <span
              className="h-px w-10"
              style={{ backgroundColor: agent.theme.primary }}
            />
            <p
              className="font-[family-name:var(--font-agent)] text-[11px] font-semibold uppercase tracking-[0.28em]"
              style={{ color: agent.theme.primary }}
            >
              Dossier unlocked
            </p>
          </div>
          <SectionHeading
            eyebrow="Profile"
            title={agent.fullName}
            description={agent.summary}
          />
        </ScrollReveal>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {fields.map(([label, value], i) => (
            <ScrollReveal key={label} y={28} delay={i * 0.04}>
              <div
                className="group relative overflow-hidden border bg-black/25 p-5 backdrop-blur-sm transition hover:bg-black/40"
                style={{
                  borderColor: `color-mix(in oklab, ${agent.theme.primary} 28%, transparent)`,
                }}
              >
                <div
                  className="absolute inset-y-0 left-0 w-[3px] transition group-hover:shadow-[0_0_18px_var(--agent-primary)]"
                  style={{ backgroundColor: agent.theme.primary }}
                />
                <p
                  className="pl-2 font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.22em]"
                  style={{ color: agent.theme.muted }}
                >
                  {label}
                </p>
                <p
                  className="mt-3 pl-2 font-[family-name:var(--font-agent)] text-lg font-semibold uppercase tracking-wide"
                  style={{ color: agent.theme.secondary }}
                >
                  {value}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {agent.sources ? (
          <ScrollReveal className="mt-8" y={24}>
            <div className="flex flex-wrap gap-3 font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.18em]">
              {agent.sources.prydwen ? (
                <a
                  href={agent.sources.prydwen}
                  target="_blank"
                  rel="noreferrer"
                  className="border px-3 py-2 transition hover:brightness-125"
                  style={{
                    borderColor: `color-mix(in oklab, ${agent.theme.primary} 35%, transparent)`,
                    color: `color-mix(in oklab, ${agent.theme.primary} 80%, white)`,
                  }}
                >
                  Prydwen guide ↗
                </a>
              ) : null}
              {agent.sources.wikiLore ? (
                <a
                  href={agent.sources.wikiLore}
                  target="_blank"
                  rel="noreferrer"
                  className="border px-3 py-2 transition hover:brightness-125"
                  style={{
                    borderColor: `color-mix(in oklab, ${agent.theme.primary} 35%, transparent)`,
                    color: `color-mix(in oklab, ${agent.theme.primary} 80%, white)`,
                  }}
                >
                  Wiki lore ↗
                </a>
              ) : null}
              {agent.sources.wikiMedia ? (
                <a
                  href={agent.sources.wikiMedia}
                  target="_blank"
                  rel="noreferrer"
                  className="border px-3 py-2 transition hover:brightness-125"
                  style={{
                    borderColor: `color-mix(in oklab, ${agent.theme.primary} 35%, transparent)`,
                    color: `color-mix(in oklab, ${agent.theme.primary} 80%, white)`,
                  }}
                >
                  Wiki media ↗
                </a>
              ) : null}
            </div>
          </ScrollReveal>
        ) : null}
      </div>
    </section>
  );
}
