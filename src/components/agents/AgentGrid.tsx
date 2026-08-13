"use client";

import { useMemo, useState } from "react";
import { AgentCard } from "@/components/agents/AgentCard";
import { StaggeredGrid } from "@/components/ui/StaggeredGrid";
import type { Agent, Attribute, Specialty } from "@/types/agent";
import { cn } from "@/lib/cn";

type FilterKey = "all" | Attribute | Specialty;

export function AgentGrid({ agents }: { agents: Agent[] }) {
  const [filter, setFilter] = useState<FilterKey>("all");

  const attributes = useMemo(
    () => [...new Set(agents.map((a) => a.attribute))],
    [agents],
  );
  const specialties = useMemo(
    () => [...new Set(agents.map((a) => a.specialty))],
    [agents],
  );

  const filtered = agents.filter((agent) => {
    if (filter === "all") return true;
    return agent.attribute === filter || agent.specialty === filter;
  });

  const chips: { key: FilterKey; label: string }[] = [
    { key: "all", label: "All" },
    ...attributes.map((a) => ({ key: a as FilterKey, label: a })),
    ...specialties.map((s) => ({ key: s as FilterKey, label: s })),
  ];

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {chips.map((chip) => (
          <button
            key={chip.key}
            type="button"
            onClick={() => setFilter(chip.key)}
            className={cn(
              "border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition",
              filter === chip.key
                ? "border-white bg-white text-black"
                : "border-white/15 text-white/55 hover:border-white/40 hover:text-white",
            )}
          >
            {chip.label}
          </button>
        ))}
      </div>
      <StaggeredGrid
        columns={3}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((agent, index) => (
          <AgentCard key={agent.slug} agent={agent} index={index} />
        ))}
      </StaggeredGrid>
      {filtered.length === 0 ? (
        <p className="mt-10 text-center text-white/45">No agents match this filter.</p>
      ) : null}
    </div>
  );
}
