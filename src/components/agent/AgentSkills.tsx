"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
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

function isVideo(src?: string) {
  return !!src && /\.(mp4|webm|mov)($|\?)/i.test(src);
}

function isGif(src?: string) {
  return !!src && /\.gif($|\?)/i.test(src);
}

export function AgentSkills({ agent }: { agent: Agent }) {
  const skills = agent.skills;
  const [activeId, setActiveId] = useState(skills[0]?.id ?? "");
  const active: Skill | undefined = useMemo(
    () => skills.find((s) => s.id === activeId) ?? skills[0],
    [skills, activeId],
  );
  const activeIndex = Math.max(
    0,
    skills.findIndex((s) => s.id === active?.id),
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!skills.length) return;
      const t = e.target as HTMLElement | null;
      if (t && ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName)) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        setActiveId(skills[(activeIndex + 1) % skills.length].id);
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        setActiveId(
          skills[(activeIndex - 1 + skills.length) % skills.length].id,
        );
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [skills, activeIndex]);

  if (!skills.length) return null;

  return (
    <section
      id="skills"
      className="scroll-mt-32 px-5 py-24 md:px-8"
      style={
        {
          "--agent-primary": agent.theme.primary,
          "--agent-secondary": agent.theme.secondary,
          "--agent-bg": agent.theme.background,
          "--agent-muted": agent.theme.muted,
        } as React.CSSProperties
      }
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Combat"
            title="Skill Console"
            description="Pick a module from the strip — feed and readout stay locked to one dense stage."
          />
        </ScrollReveal>

        <div
          className="relative mt-8 overflow-hidden border"
          style={{
            borderColor: `color-mix(in oklab, ${agent.theme.primary} 30%, transparent)`,
            background: `linear-gradient(160deg, color-mix(in oklab, ${agent.theme.background} 88%, black), #05070a)`,
          }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              background: `radial-gradient(ellipse at 70% 0%, color-mix(in oklab, ${agent.theme.primary} 18%, transparent), transparent 50%)`,
            }}
          />

          <nav
            className="skill-module-strip relative z-10 flex gap-2 overflow-x-auto p-3"
            style={{
              borderBottom: `1px solid color-mix(in oklab, ${agent.theme.primary} 18%, transparent)`,
            }}
            aria-label="Skill modules"
          >
            {skills.map((skill, i) => {
              const on = skill.id === active?.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setActiveId(skill.id)}
                  aria-pressed={on}
                  className={cn(
                    "shrink-0 border px-3 py-2 text-left transition",
                    on ? "bg-black/55" : "bg-black/25 hover:bg-black/40",
                  )}
                  style={{
                    borderColor: on
                      ? agent.theme.primary
                      : `color-mix(in oklab, ${agent.theme.primary} 18%, transparent)`,
                    boxShadow: on
                      ? `0 0 18px color-mix(in oklab, ${agent.theme.primary} 30%, transparent)`
                      : undefined,
                  }}
                >
                  <span
                    className="block font-[family-name:var(--font-agent)] text-[9px] uppercase tracking-[0.2em]"
                    style={{
                      color: on ? agent.theme.primary : agent.theme.muted,
                    }}
                  >
                    {String(i + 1).padStart(2, "0")} · {KIND_LABEL[skill.kind]}
                  </span>
                  <span
                    className="mt-0.5 block max-w-[10rem] truncate font-[family-name:var(--font-agent)] text-xs font-semibold uppercase tracking-wide"
                    style={{ color: agent.theme.secondary }}
                  >
                    {skill.name.replace(/^.*?[—–-]\s*/, "")}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="relative z-10 flex items-center gap-2 px-3 py-2">
            <div className="flex h-1.5 flex-1 gap-[3px]">
              {skills.map((skill, i) => {
                const on = skill.id === active?.id;
                return (
                  <button
                    key={`seg-${skill.id}`}
                    type="button"
                    aria-label={`Go to ${skill.name}`}
                    onClick={() => setActiveId(skill.id)}
                    className="h-full flex-1 transition"
                    style={{
                      backgroundColor: on
                        ? agent.theme.primary
                        : i < activeIndex
                          ? `color-mix(in oklab, ${agent.theme.primary} 40%, transparent)`
                          : `color-mix(in oklab, ${agent.theme.primary} 12%, transparent)`,
                      boxShadow: on
                        ? `0 0 8px color-mix(in oklab, ${agent.theme.primary} 50%, transparent)`
                        : "none",
                    }}
                  />
                );
              })}
            </div>
          </div>

          <div className="relative p-4 pt-2 md:p-6 md:pt-3">
            <AnimatePresence mode="wait">
              {active ? (
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="grid items-stretch gap-4 lg:grid-cols-[1.35fr_1fr] lg:gap-6"
                >
                  <div
                    className="relative aspect-[16/10] overflow-hidden border bg-black/50"
                    style={{
                      borderColor: `color-mix(in oklab, ${agent.theme.primary} 28%, transparent)`,
                    }}
                  >
                    {active.media ? (
                      isVideo(active.media) ? (
                        <video
                          key={active.media}
                          src={active.media}
                          className="absolute inset-0 h-full w-full object-cover"
                          autoPlay
                          muted
                          loop
                          playsInline
                        />
                      ) : (
                        <Image
                          src={active.media}
                          alt={active.name}
                          fill
                          unoptimized={isGif(active.media)}
                          className="object-cover"
                          sizes="(max-width: 1024px) 100vw, 55vw"
                          quality={90}
                        />
                      )
                    ) : (
                      <div className="flex h-full items-center justify-center font-[family-name:var(--font-agent)] text-xs uppercase tracking-[0.24em] text-white/30">
                        No preview feed
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between gap-3 p-3">
                      <p
                        className="font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.28em]"
                        style={{ color: agent.theme.primary }}
                      >
                        Live skill feed
                      </p>
                      <p
                        className="font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.2em]"
                        style={{ color: agent.theme.muted }}
                      >
                        {activeIndex + 1} / {skills.length}
                      </p>
                    </div>
                  </div>

                  <div
                    className="flex flex-col justify-between gap-4 border p-4 md:p-5"
                    style={{
                      borderColor: `color-mix(in oklab, ${agent.theme.primary} 22%, transparent)`,
                      backgroundColor: "rgba(0,0,0,0.28)",
                    }}
                  >
                    <div>
                      <p
                        className="font-[family-name:var(--font-agent)] text-[11px] font-semibold uppercase tracking-[0.28em]"
                        style={{ color: agent.theme.primary }}
                      >
                        {KIND_LABEL[active.kind]}
                      </p>
                      <h3
                        className="mt-2 font-[family-name:var(--font-agent)] text-2xl font-bold uppercase leading-[1.05] tracking-tight md:text-3xl"
                        style={{ color: agent.theme.secondary }}
                      >
                        {active.name}
                      </h3>
                      <div
                        className="mt-3 h-px w-16"
                        style={{ backgroundColor: agent.theme.primary }}
                      />
                      <p className="mt-4 text-sm leading-relaxed text-white/85 md:text-[15px]">
                        {active.description}
                      </p>
                    </div>

                    <div
                      className="flex items-center justify-between gap-3 border-t pt-3"
                      style={{
                        borderColor: `color-mix(in oklab, ${agent.theme.primary} 18%, transparent)`,
                      }}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setActiveId(
                            skills[
                              (activeIndex - 1 + skills.length) % skills.length
                            ].id,
                          )
                        }
                        className="font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.2em] transition hover:brightness-125"
                        style={{ color: agent.theme.primary }}
                      >
                        ← Prev
                      </button>
                      <span
                        className="font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.2em]"
                        style={{ color: agent.theme.muted }}
                      >
                        ← → keys
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveId(
                            skills[(activeIndex + 1) % skills.length].id,
                          )
                        }
                        className="font-[family-name:var(--font-agent)] text-[10px] uppercase tracking-[0.2em] transition hover:brightness-125"
                        style={{ color: agent.theme.primary }}
                      >
                        Next →
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
