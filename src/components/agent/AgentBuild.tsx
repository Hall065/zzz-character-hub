"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { MediaImage } from "@/components/ui/MediaImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggeredGrid } from "@/components/ui/StaggeredGrid";
import { cn } from "@/lib/cn";
import { useScrollLock } from "@/lib/useScrollLock";
import type { Agent, BuildGuide, DriveDiscSet, WEngineRec } from "@/types/agent";

type BuildPanelId = "w-engines" | "drive-discs" | "stats" | "skills-endgame";

type BuildPanel = {
  id: BuildPanelId;
  eyebrow: string;
  title: string;
  blurb: string;
  /** Bento span hints */
  className?: string;
};

const PANELS: BuildPanel[] = [
  {
    id: "w-engines",
    eyebrow: "01 · Ranking",
    title: "W-Engines",
    blurb: "Tier list and relative Daze / DMG scores.",
    className: "md:col-span-2 lg:col-span-2 lg:row-span-2",
  },
  {
    id: "drive-discs",
    eyebrow: "02 · Sets",
    title: "Drive Discs",
    blurb: "4pc / 2pc options ranked for this agent.",
    className: "md:col-span-2 lg:col-span-2",
  },
  {
    id: "stats",
    eyebrow: "03 · Priority",
    title: "Stats",
    blurb: "Main stats, substats, and build priority.",
    className: "md:col-span-1 lg:col-span-1",
  },
  {
    id: "skills-endgame",
    eyebrow: "04 · Endgame",
    title: "Skills & Targets",
    blurb: "Skill order and endgame stat checkpoints.",
    className: "md:col-span-1 lg:col-span-1",
  },
];

function signatureEngine(build: BuildGuide): WEngineRec | undefined {
  return (
    build.wEngines.find((e) => e.tier === "signature") ?? build.wEngines[0]
  );
}

function bestFourPc(build: BuildGuide): DriveDiscSet | undefined {
  const fours = build.driveDiscs.filter((d) => d.pieces === 4);
  return fours.find((d) => d.rank === 1) ?? fours[0];
}

function bestTwoPc(build: BuildGuide): DriveDiscSet | undefined {
  return build.driveDiscs.find((d) => d.pieces === 2);
}

function CoverFade({ primary }: { primary: string }) {
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-t from-[#07090d] via-[#07090d]/50 to-[#07090d]/15" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#07090d]/92 via-[#07090d]/45 to-transparent" />
      <div
        className="absolute inset-0 opacity-45"
        style={{
          background: `radial-gradient(circle at 72% 48%, color-mix(in oklab, ${primary} 16%, transparent), transparent 58%)`,
        }}
      />
    </>
  );
}

function WEngineCover({
  engine,
  primary,
}: {
  engine?: WEngineRec;
  primary: string;
}) {
  if (!engine?.image) return null;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Right-anchored orb ~80% card height — clipped by overflow */}
      <div className="absolute top-1/2 right-[-6%] aspect-square h-[80%] max-h-none w-auto -translate-y-1/2 md:right-[-4%]">
        <Image
          src={engine.image}
          alt=""
          fill
          unoptimized
          className="object-contain opacity-80 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-90"
          sizes="(max-width: 768px) 55vw, 420px"
        />
      </div>
      <CoverFade primary={primary} />
    </div>
  );
}

function DriveDiscCover({
  four,
  two,
  primary,
}: {
  four?: DriveDiscSet;
  two?: DriveDiscSet;
  primary: string;
}) {
  if (!four?.image && !two?.image) return null;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Figma stack: 4pc large in front-left, 2pc smaller behind-right, centers aligned */}
      <div className="absolute right-[2%] top-[54%] h-[70%] w-[58%] max-w-[300px] -translate-y-1/2 md:right-[4%] md:w-[52%]">
        {two?.image ? (
          <div className="absolute right-0 top-1/2 z-0 aspect-square w-[62%] -translate-y-1/2 opacity-70 transition duration-500 group-hover:opacity-85">
            <Image
              src={two.image}
              alt=""
              fill
              unoptimized
              className="object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.5)]"
              sizes="180px"
            />
          </div>
        ) : null}
        {four?.image ? (
          <div className="absolute left-0 top-1/2 z-10 aspect-square w-[78%] -translate-y-1/2 transition duration-500 group-hover:scale-[1.03]">
            <Image
              src={four.image}
              alt=""
              fill
              unoptimized
              className="object-contain opacity-95 drop-shadow-[0_14px_32px_rgba(0,0,0,0.55)]"
              sizes="220px"
            />
          </div>
        ) : null}
      </div>
      <CoverFade primary={primary} />
    </div>
  );
}

function panelFooter(
  id: BuildPanelId,
  build: BuildGuide,
) {
  if (id === "w-engines" || id === "drive-discs") {
    return null;
  }
  if (id === "stats") {
    return (
      <p className="line-clamp-3 font-[family-name:var(--font-agent)] text-sm uppercase leading-relaxed tracking-wide text-white/55">
        {build.priority}
      </p>
    );
  }
  return (
    <ol className="flex flex-wrap gap-1.5">
      {(build.skillPriority ?? []).slice(0, 4).map((skill, i) => (
        <li
          key={skill}
          className="border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white/60"
          style={{
            borderColor:
              "color-mix(in oklab, var(--agent-primary) 25%, transparent)",
          }}
        >
          {i + 1}. {skill}
        </li>
      ))}
    </ol>
  );
}

function PanelDetail({
  id,
  agent,
}: {
  id: BuildPanelId;
  agent: Agent;
}) {
  const { build, theme } = agent;

  if (id === "w-engines") {
    return (
      <ul className="space-y-3">
        {build.wEngines.map((engine, i) => (
          <li
            key={`${engine.tier}-${engine.name}`}
            className="flex gap-4 border border-white/10 p-4"
          >
            <div className="flex flex-col items-center gap-2">
              <span
                className="font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.2em]"
                style={{ color: theme.primary }}
              >
                #{String(i + 1).padStart(2, "0")}
              </span>
              <MediaImage
                src={engine.image}
                alt={engine.name}
                label="W-Engine"
                aspect="square"
                tone={theme.background}
                className="h-20 w-20 shrink-0 border-white/10"
                objectFit="contain"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-300/80">
                {engine.tier} · {"★".repeat(engine.rarity)}
                {engine.dazeScore ? ` · Daze ${engine.dazeScore}` : ""}
                {engine.dmgScore ? ` · DMG ${engine.dmgScore}` : ""}
              </p>
              <p className="mt-1 text-lg text-white">{engine.name}</p>
              <p className="mt-1 text-sm text-white/55">{engine.note}</p>
            </div>
          </li>
        ))}
      </ul>
    );
  }

  if (id === "drive-discs") {
    return (
      <ul className="space-y-3">
        {build.driveDiscs.map((disc) => (
          <li
            key={`${disc.rank ?? ""}-${disc.pieces}-${disc.name}`}
            className="flex gap-4 border border-white/10 p-4"
          >
            <MediaImage
              src={disc.image}
              alt={disc.name}
              label="Disc"
              aspect="square"
              tone={theme.background}
              className="h-20 w-20 shrink-0 border-white/10"
              objectFit="contain"
            />
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                {disc.rank ? `#${disc.rank} · ` : ""}
                {disc.pieces}pc
              </p>
              <p className="mt-2 text-lg text-white">{disc.name}</p>
              <p className="mt-1 text-sm text-white/55">{disc.note}</p>
            </div>
          </li>
        ))}
      </ul>
    );
  }

  if (id === "stats") {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="border border-white/10 p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
            Main Stats
          </p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            {build.mainStats.map((stat) => (
              <li key={stat}>{stat}</li>
            ))}
          </ul>
        </div>
        <div className="border border-white/10 p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
            Substats
          </p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            {build.substats.map((stat) => (
              <li key={stat}>{stat}</li>
            ))}
          </ul>
        </div>
        <div className="border border-dashed border-white/15 p-5 sm:col-span-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
            Priority
          </p>
          <p
            className="mt-2 font-[family-name:var(--font-display)] text-2xl uppercase"
            style={{ color: theme.secondary }}
          >
            {build.priority}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {build.skillPriority?.length ? (
        <div className="border border-white/10 p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
            Skill Priority
          </p>
          <ol className="mt-4 space-y-2">
            {build.skillPriority.map((skill, i) => (
              <li
                key={skill}
                className="flex items-baseline gap-3 border-b border-white/5 pb-2 text-sm text-white/75 last:border-0"
              >
                <span
                  className="font-[family-name:var(--font-agent)] text-[11px] uppercase tracking-[0.18em]"
                  style={{ color: theme.primary }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                {skill}
              </li>
            ))}
          </ol>
        </div>
      ) : null}
      {build.endgameStats?.length ? (
        <div className="border border-white/10 p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
            Endgame Stat Targets
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {build.endgameStats.map((stat) => (
              <li key={stat}>{stat}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

export function AgentBuild({ agent }: { agent: Agent }) {
  const { build, theme } = agent;
  const [open, setOpen] = useState<BuildPanelId | null>(null);
  const active = PANELS.find((p) => p.id === open) ?? null;

  const sigEngine = useMemo(() => signatureEngine(build), [build]);
  const topFour = useMemo(() => bestFourPc(build), [build]);
  const topTwo = useMemo(() => bestTwoPc(build), [build]);

  useScrollLock(open != null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section
      id="build"
      className="relative scroll-mt-32 overflow-x-clip px-5 py-24 md:px-8"
      style={
        {
          "--agent-primary": theme.primary,
          "--agent-secondary": theme.secondary,
        } as React.CSSProperties
      }
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background: `radial-gradient(ellipse 70% 55% at 50% 30%, color-mix(in oklab, ${theme.primary} 12%, transparent), transparent 65%)`,
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Build"
            title="Loadout"
            description="Open a module for the full ranking — W-Engines, discs, stats, and endgame targets."
          />
        </ScrollReveal>

        {/* FutureUI-style bento + Vengeance column stagger */}
        <StaggeredGrid
          columns={2}
          yPercent={90}
          className="mt-10 grid auto-rows-[minmax(220px,auto)] gap-3 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2"
        >
          {PANELS.map((panel, index) => {
            const footer = panelFooter(panel.id, build);
            return (
              <div
                key={panel.id}
                data-col={index === 0 ? 0 : 1}
                className={cn("min-h-[220px]", panel.className)}
              >
                <button
                  type="button"
                  onClick={() => setOpen(panel.id)}
                  className={cn(
                    "group relative flex h-full min-h-[220px] w-full flex-col overflow-hidden border p-5 text-left transition duration-300 md:p-6",
                    "hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
                  )}
                  style={{
                    borderColor: `color-mix(in oklab, ${theme.primary} 22%, transparent)`,
                    background: `linear-gradient(160deg, color-mix(in oklab, ${theme.background} 55%, #07090d), #07090d)`,
                    boxShadow: "0 18px 50px rgba(0,0,0,0.28)",
                  }}
                >
                  {panel.id === "w-engines" ? (
                    <WEngineCover engine={sigEngine} primary={theme.primary} />
                  ) : null}
                  {panel.id === "drive-discs" ? (
                    <DriveDiscCover
                      four={topFour}
                      two={topTwo}
                      primary={theme.primary}
                    />
                  ) : null}

                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(circle at 30% 20%, color-mix(in oklab, ${theme.primary} 16%, transparent), transparent 55%)`,
                    }}
                  />

                  <div className="relative flex items-start justify-between gap-3">
                    <p
                      className="font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.24em]"
                      style={{ color: theme.primary }}
                    >
                      {panel.eyebrow}
                    </p>
                    <span className="font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.2em] text-white/35 transition group-hover:text-white/70">
                      Open →
                    </span>
                  </div>

                  <h3
                    className="relative mt-3 font-[family-name:var(--font-agent)] text-2xl font-semibold uppercase tracking-tight md:text-3xl"
                    style={{ color: theme.secondary }}
                  >
                    {panel.title}
                  </h3>
                  <p className="relative mt-2 max-w-md text-sm text-white/50">
                    {panel.blurb}
                  </p>

                  {panel.id === "w-engines" && sigEngine ? (
                    <p className="relative mt-auto pt-10 font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.2em] text-white/40">
                      Signature · {sigEngine.name}
                    </p>
                  ) : null}
                  {panel.id === "drive-discs" && topFour ? (
                    <p className="relative mt-auto pt-10 font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.2em] text-white/40">
                      Best 4pc · {topFour.name}
                      {topTwo ? ` · + ${topTwo.name} 2pc` : ""}
                    </p>
                  ) : null}
                  {footer ? (
                    <div className="relative mt-auto flex flex-wrap items-end gap-2 pt-8">
                      {footer}
                    </div>
                  ) : null}
                </button>
              </div>
            );
          })}
        </StaggeredGrid>
      </div>

      <AnimatePresence>
        {open && active ? (
          <motion.div
            key={open}
            role="dialog"
            aria-modal
            aria-label={active.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-end justify-center bg-black/90 p-3 backdrop-blur-md sm:items-center sm:p-6"
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border bg-[#07090d]"
              style={
                {
                  borderColor: theme.primary,
                  "--scrollbar-thumb": theme.primary,
                } as React.CSSProperties
              }
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
            >
              <div
                className="flex shrink-0 items-start justify-between gap-4 border-b px-5 py-4 md:px-7"
                style={{
                  borderColor: `color-mix(in oklab, ${theme.primary} 22%, transparent)`,
                }}
              >
                <div>
                  <p
                    className="font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.24em]"
                    style={{ color: theme.primary }}
                  >
                    {active.eyebrow}
                  </p>
                  <h3
                    className="mt-1 font-[family-name:var(--font-agent)] text-2xl font-semibold uppercase tracking-tight md:text-3xl"
                    style={{ color: theme.secondary }}
                  >
                    {active.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(null)}
                  className="font-[family-name:var(--font-agent)] text-[11px] uppercase tracking-[0.2em] text-white/55 transition hover:text-white"
                >
                  Close Esc
                </button>
              </div>

              <div
                className="modal-scroll min-h-0 flex-1 px-5 py-5 md:px-7 md:py-6"
                data-scroll-lock-allow
              >
                {/* Detail layouts are temporary — refine per-card design next */}
                <PanelDetail id={open} agent={agent} />
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
