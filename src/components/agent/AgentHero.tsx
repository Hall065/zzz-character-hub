"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { Placeholder } from "@/components/ui/Placeholder";
import { Parallax } from "@/components/motion/Parallax";
import type { Agent } from "@/types/agent";

function isGif(src: string) {
  return /\.gif($|\?)/i.test(src);
}

export function AgentHero({ agent }: { agent: Agent }) {
  const media = agent.media;
  const characterSrc =
    media?.heroCharacter ??
    media?.portrait ??
    media?.introduction ??
    media?.combat ??
    media?.card;
  const bgVideo = media?.heroBackgroundVideo;
  const bgSrc = media?.heroBackground ?? media?.city;
  const bgIsGif = bgSrc ? isGif(bgSrc) : false;

  const sectionRef = useRef<HTMLElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const charX = useTransform(sx, [-0.5, 0.5], [-28, 28]);
  const charY = useTransform(sy, [-0.5, 0.5], [-16, 16]);
  const bgX = useTransform(sx, [-0.5, 0.5], [18, -18]);
  const bgY = useTransform(sy, [-0.5, 0.5], [12, -12]);

  function onMove(e: React.MouseEvent<HTMLElement>) {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  const stats = [
    { label: "Attribute", value: agent.attribute },
    { label: "Specialty", value: agent.specialty },
    { label: "Rank", value: agent.rank },
    { label: "Code", value: agent.number },
  ];

  return (
    <section
      ref={sectionRef}
      onMouseMove={onMove}
      className="relative min-h-[100svh] overflow-hidden pt-16"
      style={
        {
          "--agent-primary": agent.theme.primary,
          "--agent-secondary": agent.theme.secondary,
          "--agent-bg": agent.theme.background,
          "--agent-accent": agent.theme.accent,
          "--agent-muted": agent.theme.muted,
        } as React.CSSProperties
      }
    >
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 70% 30%, color-mix(in oklab, ${agent.theme.primary} 22%, transparent), transparent 50%), ${agent.theme.background}`,
        }}
      />

      <div className="absolute inset-0">
        {bgVideo || bgSrc ? (
          <Parallax speed={70} className="absolute inset-0 h-full w-full">
            <motion.div
              style={{ x: bgX, y: bgY }}
              className="absolute inset-[-8%] h-[116%] w-[116%]"
            >
              {bgVideo ? (
                <video
                  className="absolute inset-0 h-full w-full object-cover opacity-60"
                  src={bgVideo}
                  poster={bgSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-hidden
                />
              ) : bgSrc ? (
                <Image
                  src={bgSrc}
                  alt=""
                  fill
                  priority
                  unoptimized={bgIsGif}
                  className={
                    bgIsGif
                      ? "object-cover scale-110 opacity-50"
                      : "object-cover opacity-45"
                  }
                  sizes="100vw"
                  quality={90}
                />
              ) : null}

              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/25" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--agent-bg,#070e08)] via-transparent to-black/40" />
            </motion.div>
          </Parallax>
        ) : (
          <Placeholder
            label="L1 · Background"
            aspect="hero"
            tone={agent.theme.background}
            className="h-full min-h-[100svh] border-0"
          />
        )}

        <Parallax
          speed={130}
          className="absolute bottom-0 right-0 h-[72%] w-full md:h-[90%] md:w-[58%]"
        >
          <motion.div
            style={{ x: charX, y: charY }}
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.12 }}
            className="relative h-full w-full"
          >
            {characterSrc ? (
              <Image
                src={characterSrc}
                alt={agent.fullName}
                fill
                priority
                quality={95}
                className="object-contain object-bottom drop-shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
                sizes="(max-width: 768px) 100vw, 58vw"
              />
            ) : (
              <Placeholder
                label="L3 · Character"
                aspect="portrait"
                tone="#121c2b"
                className="min-h-[55vh] w-full border-0 bg-transparent md:min-h-[80vh]"
              />
            )}
          </motion.div>
        </Parallax>
      </div>

      {/* Identity HUD — inset with invisible gutter */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl items-end page-gutter pb-16 md:pb-20">
        <div className="w-full max-w-xl md:max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex gap-4 md:gap-5"
          >
            {/* Voltage rail */}
            <div className="relative mt-2 hidden w-1.5 shrink-0 self-stretch sm:block">
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(180deg, ${agent.theme.primary}, transparent 85%)`,
                  boxShadow: `0 0 18px ${agent.theme.primary}`,
                }}
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="inline-flex items-center gap-2 border px-3 py-1.5 font-[family-name:var(--font-agent)] text-[11px] font-semibold uppercase tracking-[0.22em]"
                  style={{
                    color: agent.theme.background,
                    backgroundColor: agent.theme.primary,
                    borderColor: agent.theme.primary,
                    boxShadow: `0 0 24px color-mix(in oklab, ${agent.theme.primary} 45%, transparent)`,
                  }}
                >
                  <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-[1px] bg-black/70" />
                  {agent.faction}
                </span>
                <span
                  className="font-[family-name:var(--font-agent)] text-[11px] font-semibold uppercase tracking-[0.28em]"
                  style={{ color: agent.theme.secondary }}
                >
                  Live feed
                </span>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 28, clipPath: "inset(0 0 100% 0)" }}
                animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
                transition={{ duration: 0.85, delay: 0.2 }}
                className="relative mt-3 w-full"
              >
                {media?.agentId ? (
                  <span
                    className="relative mt-1 block h-[5.25rem] w-[min(100%,22rem)] overflow-hidden sm:h-[6rem] sm:w-[min(100%,26rem)] md:h-[7.25rem] md:w-[min(100%,30rem)] lg:h-[8.25rem] lg:w-[min(100%,34rem)]"
                    style={{
                      filter: `drop-shadow(0 0 22px color-mix(in oklab, ${agent.theme.primary} 32%, transparent))`,
                    }}
                  >
                    <Image
                      src={media.agentId}
                      alt={agent.codename}
                      width={1353}
                      height={623}
                      className="h-full w-auto max-w-none origin-left translate-y-[12%] scale-[1.32] object-contain object-left"
                      sizes="(max-width: 768px) 70vw, 544px"
                      quality={95}
                      priority
                    />
                  </span>
                ) : (
                  <span
                    className="block font-[family-name:var(--font-agent)] text-6xl font-bold uppercase leading-[0.88] tracking-[-0.03em] md:text-8xl lg:text-[7.5rem]"
                    style={{
                      color: agent.theme.secondary,
                      textShadow: `
                        0 0 40px color-mix(in oklab, ${agent.theme.primary} 35%, transparent),
                        3px 0 0 color-mix(in oklab, ${agent.theme.primary} 40%, transparent)
                      `,
                    }}
                  >
                    {agent.codename}
                  </span>
                )}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="mt-2 font-[family-name:var(--font-agent)] text-sm uppercase tracking-[0.28em] md:mt-2.5 md:text-base"
                style={{ color: agent.theme.muted }}
              >
                {agent.fullName}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42 }}
                className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4"
              >
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="relative overflow-hidden border bg-black/35 px-3 py-3 backdrop-blur-sm"
                    style={{
                      borderColor: `color-mix(in oklab, ${agent.theme.primary} 35%, transparent)`,
                    }}
                  >
                    <div
                      className="absolute inset-y-0 left-0 w-[3px]"
                      style={{ backgroundColor: agent.theme.primary }}
                    />
                    <p
                      className="pl-2 font-[family-name:var(--font-agent)] text-[10px] font-medium uppercase tracking-[0.2em]"
                      style={{ color: agent.theme.muted }}
                    >
                      {stat.label}
                    </p>
                    <p
                      className="mt-1 pl-2 font-[family-name:var(--font-agent)] text-lg font-semibold uppercase tracking-wide md:text-xl"
                      style={{ color: agent.theme.secondary }}
                    >
                      {stat.value}
                    </p>
                  </div>
                ))}
              </motion.div>

              <motion.blockquote
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
                className="mt-8 border-l-2 pl-4"
                style={{ borderColor: agent.theme.primary }}
              >
                <p
                  className="max-w-lg font-[family-name:var(--font-agent)] text-base leading-snug md:text-lg"
                  style={{ color: agent.theme.secondary }}
                >
                  “{agent.tagline}”
                </p>
              </motion.blockquote>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.65 }}
                className="mt-6 flex flex-wrap items-center gap-4"
              >
                {media?.wikiMediaUrl ? (
                  <a
                    href={media.wikiMediaUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-[family-name:var(--font-agent)] text-[11px] font-semibold uppercase tracking-[0.22em] transition hover:opacity-100"
                    style={{ color: `color-mix(in oklab, ${agent.theme.primary} 75%, white)` }}
                  >
                    Arts source · ZZZ Wiki Media ↗
                  </a>
                ) : null}
                <span
                  className="font-[family-name:var(--font-agent)] text-[11px] uppercase tracking-[0.28em]"
                  style={{ color: agent.theme.muted }}
                >
                  ↓ Scroll dossier
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
