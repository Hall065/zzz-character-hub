"use client";

import Link from "next/link";
import { MediaImage } from "@/components/ui/MediaImage";
import { cn } from "@/lib/cn";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import type { Agent } from "@/types/agent";

export function AgentCard({ agent, index = 0 }: { agent: Agent; index?: number }) {
  const cardSrc =
    agent.media?.card ??
    agent.media?.introduction ??
    agent.media?.portrait ??
    agent.media?.combat;

  return (
    <ScrollReveal y={48 + index * 4} className="h-full">
      <article>
        <Link
          href={`/agents/${agent.slug}`}
          className={cn(
            "group relative block overflow-hidden border border-white/10",
            "transition duration-500 hover:border-white/30",
          )}
          style={
            {
              "--agent-primary": agent.theme.primary,
              "--agent-bg": agent.theme.background,
            } as React.CSSProperties
          }
        >
          <div className="relative overflow-hidden">
            <MediaImage
              src={cardSrc}
              alt={agent.codename}
              label={`${agent.codename} art`}
              aspect="portrait"
              tone={agent.theme.background}
              className="border-0 transition duration-700 group-hover:scale-[1.04]"
              imgClassName="transition duration-700 group-hover:scale-[1.04]"
              objectFit={cardSrc?.includes("in-game") ? "contain" : "cover"}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-90 transition group-hover:opacity-100" />
            <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
              <p className="font-mono text-[11px] tracking-[0.25em] text-white/45">
                {agent.number}
              </p>
              <h3 className="mt-1 font-[family-name:var(--font-display)] text-3xl uppercase tracking-wide text-white md:text-4xl">
                {agent.codename}
              </h3>
              <p className="mt-2 max-w-[18rem] translate-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50 opacity-0 transition duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                {agent.faction}
              </p>
              <div className="mt-3 flex gap-2 opacity-0 transition duration-400 group-hover:opacity-100">
                <span
                  className="border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em]"
                  style={{
                    borderColor:
                      "color-mix(in oklab, var(--agent-primary) 50%, transparent)",
                    color: "var(--agent-primary)",
                  }}
                >
                  {agent.attribute}
                </span>
                <span className="border border-white/20 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/70">
                  {agent.specialty}
                </span>
                <span className="border border-white/20 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/70">
                  Rank {agent.rank}
                </span>
              </div>
            </div>
          </div>
        </Link>
      </article>
    </ScrollReveal>
  );
}
