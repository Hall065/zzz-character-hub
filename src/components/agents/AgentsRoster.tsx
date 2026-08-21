"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RosterCard } from "@/components/agents/RosterCard";
import { StaggeredGrid } from "@/components/ui/StaggeredGrid";
import {
  ROSTER_ATTRIBUTES,
  ROSTER_SPECIALTIES,
  type RosterAgent,
} from "@/data/roster";
import type { Attribute, Specialty } from "@/types/agent";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/media";

type Filters = {
  attributes: Attribute[];
  specialties: Specialty[];
  ranks: Array<"S" | "A">;
};

const EMPTY: Filters = { attributes: [], specialties: [], ranks: [] };

function FilterChip({
  active,
  label,
  onClick,
  color,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
  color?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition",
        active
          ? "border-white bg-white text-black"
          : "border-white/15 text-white/60 hover:border-white/40 hover:text-white",
      )}
      style={
        !active && color
          ? { borderColor: `color-mix(in oklab, ${color} 40%, transparent)` }
          : undefined
      }
    >
      {label}
    </button>
  );
}

export function AgentsRoster({ agents }: { agents: RosterAgent[] }) {
  const [open, setOpen] = useState(false);
  const [filters, setFilters] = useState<Filters>(EMPTY);
  const panelRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const activeCount =
    filters.attributes.length +
    filters.specialties.length +
    filters.ranks.length;

  const filtered = useMemo(() => {
    return agents.filter((agent) => {
      if (
        filters.attributes.length &&
        !filters.attributes.includes(agent.attribute)
      ) {
        return false;
      }
      if (
        filters.specialties.length &&
        !filters.specialties.includes(agent.specialty)
      ) {
        return false;
      }
      if (filters.ranks.length && !filters.ranks.includes(agent.rank)) {
        return false;
      }
      return true;
    });
  }, [agents, filters]);

  const featured = useMemo(() => {
    return [...filtered]
      .sort((a, b) => {
        const da = a.releaseDate ?? "";
        const db = b.releaseDate ?? "";
        if (da !== db) return db.localeCompare(da);
        return a.codename.localeCompare(b.codename);
      })
      .slice(0, 2);
  }, [filtered]);

  const featuredIds = useMemo(
    () => new Set(featured.map((a) => a.slug)),
    [featured],
  );
  const rest = filtered.filter((a) => !featuredIds.has(a.slug));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onDown = (e: MouseEvent) => {
      if (!panelRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  const toggleAttr = (value: Attribute) => {
    setFilters((prev) => ({
      ...prev,
      attributes: prev.attributes.includes(value)
        ? prev.attributes.filter((v) => v !== value)
        : [...prev.attributes, value],
    }));
  };

  const toggleSpec = (value: Specialty) => {
    setFilters((prev) => ({
      ...prev,
      specialties: prev.specialties.includes(value)
        ? prev.specialties.filter((v) => v !== value)
        : [...prev.specialties, value],
    }));
  };

  const toggleRank = (value: "S" | "A") => {
    setFilters((prev) => ({
      ...prev,
      ranks: prev.ranks.includes(value)
        ? prev.ranks.filter((v) => v !== value)
        : [...prev.ranks, value],
    }));
  };

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/45">
          {filtered.length} / {agents.length} agents
          {activeCount ? ` · ${activeCount} filters` : ""}
        </p>

        <div className="relative" ref={panelRef}>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={cn(
              "inline-flex items-center gap-2 border px-4 py-3 font-mono text-[11px] uppercase tracking-[0.2em] transition",
              open || activeCount
                ? "border-cyan-300/50 bg-cyan-300/10 text-cyan-200"
                : "border-white/20 text-white/70 hover:border-white/45 hover:text-white",
            )}
          >
            <span aria-hidden className="text-sm">
              ▦
            </span>
            Filters
            {activeCount ? (
              <span className="rounded-full bg-cyan-300 px-2 py-0.5 text-[10px] text-black">
                {activeCount}
              </span>
            ) : null}
          </button>

          <AnimatePresence>
            {open ? (
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.22 }}
                className="absolute right-0 z-40 mt-3 w-[min(92vw,420px)] border border-white/10 bg-[#0b1018]/95 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl"
              >
                <div className="mb-4 flex items-center justify-between">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/50">
                    Filter roster
                  </p>
                  <button
                    type="button"
                    onClick={() => setFilters(EMPTY)}
                    className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 hover:text-white"
                  >
                    Clear
                  </button>
                </div>

                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300/70">
                  Attribute
                </p>
                <div className="mb-5 flex flex-wrap gap-2">
                  {ROSTER_ATTRIBUTES.filter((a) =>
                    agents.some((agent) => agent.attribute === a),
                  ).map((attr) => (
                    <FilterChip
                      key={attr}
                      label={attr}
                      active={filters.attributes.includes(attr)}
                      onClick={() => toggleAttr(attr)}
                    />
                  ))}
                </div>

                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300/70">
                  Specialty
                </p>
                <div className="mb-5 flex flex-wrap gap-2">
                  {ROSTER_SPECIALTIES.map((spec) => (
                    <FilterChip
                      key={spec}
                      label={spec}
                      active={filters.specialties.includes(spec)}
                      onClick={() => toggleSpec(spec)}
                    />
                  ))}
                </div>

                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300/70">
                  Rank
                </p>
                <div className="flex flex-wrap gap-2">
                  {(["S", "A"] as const).map((rank) => (
                    <FilterChip
                      key={rank}
                      label={`${rank}-Rank`}
                      active={filters.ranks.includes(rank)}
                      onClick={() => toggleRank(rank)}
                    />
                  ))}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>

      {featured.length ? (
        <StaggeredGrid
          columns={2}
          className="mb-5 grid gap-5 md:grid-cols-2"
        >
          {featured.map((agent, index) => (
            <RosterCard key={agent.slug} agent={agent} featured index={index} />
          ))}
        </StaggeredGrid>
      ) : null}

      <StaggeredGrid
        columns={4}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {rest.map((agent, index) => (
          <RosterCard key={agent.slug} agent={agent} index={index} />
        ))}
      </StaggeredGrid>

      {filtered.length === 0 ? (
        <p className="mt-16 text-center font-mono text-[12px] uppercase tracking-[0.22em] text-white/40">
          No agents match these filters.
        </p>
      ) : null}
    </div>
  );
}
