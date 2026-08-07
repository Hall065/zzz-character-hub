"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { cn } from "@/lib/cn";
import type { Agent } from "@/types/agent";

export function AgentLore({ agent }: { agent: Agent }) {
  const [openId, setOpenId] = useState(agent.lore[0]?.id);

  const active = agent.lore.find((event) => event.id === openId) ?? agent.lore[0];

  return (
    <section id="lore" className="scroll-mt-32 px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Lore"
            title="Timeline"
            description="Interactive beats instead of a wall of text — expand each node."
          />
        </ScrollReveal>
        <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
          <ScrollReveal x={-24} y={0}>
            <ol className="relative space-y-0 border-l border-white/15 pl-6">
              {agent.lore.map((event) => (
                <li key={event.id} className="relative pb-8 last:pb-0">
                  <button
                    type="button"
                    onClick={() => setOpenId(event.id)}
                    className={cn(
                      "absolute -left-[31px] flex h-7 w-7 items-center justify-center border font-mono text-[10px] transition",
                      openId === event.id
                        ? "border-white bg-white text-black"
                        : "border-white/30 bg-[#07090d] text-white/60 hover:border-white/60",
                    )}
                  >
                    {String(event.order).padStart(2, "0")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenId(event.id)}
                    className="text-left"
                  >
                    <p
                      className={cn(
                        "font-[family-name:var(--font-display)] text-xl uppercase tracking-wide",
                        openId === event.id ? "text-white" : "text-white/45",
                      )}
                    >
                      {event.title}
                    </p>
                    <p className="mt-1 text-sm text-white/40">{event.summary}</p>
                  </button>
                </li>
              ))}
            </ol>
          </ScrollReveal>

          {active ? (
            <ScrollReveal x={24} y={0} key={active.id}>
              <article className="border border-white/10 bg-white/[0.02] p-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/40">
                  Event {String(active.order).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-4xl uppercase text-white">
                  {active.title}
                </h3>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/60">
                  {active.body}
                </p>
              </article>
            </ScrollReveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
