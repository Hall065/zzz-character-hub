"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import type { Agent } from "@/types/agent";

export function AgentLore({ agent }: { agent: Agent }) {
  const lore = agent.lore;
  const [openId, setOpenId] = useState(lore[0]?.id);
  const active = useMemo(
    () => lore.find((event) => event.id === openId) ?? lore[0],
    [lore, openId],
  );
  const activeIndex = Math.max(
    0,
    lore.findIndex((e) => e.id === active?.id),
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!lore.length) return;
      const t = e.target as HTMLElement | null;
      if (t && ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName)) return;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        const next = lore[(activeIndex + 1) % lore.length];
        setOpenId(next.id);
      }
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        const next = lore[(activeIndex - 1 + lore.length) % lore.length];
        setOpenId(next.id);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lore, activeIndex]);

  if (!lore.length) return null;

  return (
    <section
      id="lore"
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
            eyebrow="Lore"
            title="Cinematic Timeline"
            description="Beats take the stage — not a wall of text. Step through the dossier chronologically."
          />
        </ScrollReveal>

        <div
          className="relative mt-10 overflow-hidden border"
          style={{
            borderColor: `color-mix(in oklab, ${agent.theme.primary} 28%, transparent)`,
            background: `linear-gradient(135deg, color-mix(in oklab, ${agent.theme.background} 70%, #05070a), #05070a)`,
          }}
        >
          {/* Progress rail */}
          <div className="relative border-b px-4 py-4 md:px-8"
            style={{
              borderColor: `color-mix(in oklab, ${agent.theme.primary} 20%, transparent)`,
            }}
          >
            <div className="relative flex items-center gap-0 overflow-x-auto pb-1">
              <div
                className="pointer-events-none absolute left-0 right-0 top-1/2 h-px -translate-y-1/2"
                style={{
                  background: `linear-gradient(90deg, transparent, color-mix(in oklab, ${agent.theme.primary} 45%, transparent), transparent)`,
                }}
              />
              {lore.map((event, i) => {
                const on = event.id === active?.id;
                const reached = i <= activeIndex;
                return (
                  <button
                    key={event.id}
                    type="button"
                    onClick={() => setOpenId(event.id)}
                    className="relative z-10 flex min-w-[4.5rem] flex-1 flex-col items-center gap-2 px-1"
                    aria-pressed={on}
                  >
                    <span
                      className={cn(
                        "flex h-8 w-8 items-center justify-center border font-[family-name:var(--font-agent)] text-[10px] font-semibold transition",
                        on ? "text-black" : "text-white/70",
                      )}
                      style={{
                        borderColor: reached
                          ? agent.theme.primary
                          : `color-mix(in oklab, ${agent.theme.primary} 25%, transparent)`,
                        backgroundColor: on
                          ? agent.theme.primary
                          : reached
                            ? `color-mix(in oklab, ${agent.theme.primary} 22%, black)`
                            : "#07090d",
                        boxShadow: on
                          ? `0 0 20px color-mix(in oklab, ${agent.theme.primary} 45%, transparent)`
                          : undefined,
                      }}
                    >
                      {String(event.order).padStart(2, "0")}
                    </span>
                    <span
                      className="hidden max-w-[6rem] truncate text-center font-[family-name:var(--font-agent)] text-[9px] uppercase tracking-[0.16em] sm:block"
                      style={{
                        color: on ? agent.theme.secondary : agent.theme.muted,
                      }}
                    >
                      {event.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stage */}
          <div className="relative min-h-[22rem] px-5 py-10 md:px-10 md:py-14">
            <p
              className="pointer-events-none absolute -right-2 top-6 font-[family-name:var(--font-cinema)] text-[18vw] font-black uppercase leading-none opacity-[0.07] md:text-[9rem]"
              style={{ color: agent.theme.primary }}
            >
              {String(active?.order ?? 0).padStart(2, "0")}
            </p>

            <AnimatePresence mode="wait">
              {active ? (
                <motion.article
                  key={active.id}
                  initial={{ opacity: 0, y: 24, clipPath: "inset(0 0 100% 0)" }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    clipPath: "inset(0 0 0% 0)",
                  }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative max-w-3xl"
                >
                  <p
                    className="font-[family-name:var(--font-agent)] text-[11px] font-semibold uppercase tracking-[0.28em]"
                    style={{ color: agent.theme.primary }}
                  >
                    Event {String(active.order).padStart(2, "0")} ·{" "}
                    {active.summary}
                  </p>
                  <h3
                    className="mt-3 font-[family-name:var(--font-agent)] text-4xl font-bold uppercase leading-[0.95] tracking-tight md:text-5xl"
                    style={{ color: agent.theme.secondary }}
                  >
                    {active.title}
                  </h3>
                  <div
                    className="mt-5 h-px w-24"
                    style={{ backgroundColor: agent.theme.primary }}
                  />
                  <p className="mt-6 text-base leading-relaxed text-white/85 md:text-lg">
                    {active.body}
                  </p>

                  <div className="mt-10 flex gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenId(
                          lore[(activeIndex - 1 + lore.length) % lore.length]
                            .id,
                        )
                      }
                      className="font-[family-name:var(--font-agent)] text-[11px] uppercase tracking-[0.22em] transition hover:brightness-125"
                      style={{ color: agent.theme.primary }}
                    >
                      ← Prev beat
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenId(lore[(activeIndex + 1) % lore.length].id)
                      }
                      className="font-[family-name:var(--font-agent)] text-[11px] uppercase tracking-[0.22em] transition hover:brightness-125"
                      style={{ color: agent.theme.primary }}
                    >
                      Next beat →
                    </button>
                  </div>
                </motion.article>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
