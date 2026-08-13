"use client";

import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Placeholder } from "@/components/ui/Placeholder";
import { useIsMobile, useMediaQuery, usePrefersReducedMotion } from "@/lib/media";
import type { Agent } from "@/types/agent";

gsap.registerPlugin(ScrollTrigger, useGSAP);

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

  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobile();
  // Prefer pointer capability over viewport — mouse parallax must work on desktop
  const finePointer = useMediaQuery("(pointer: fine)", true);

  const pinRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLElement | null>(null);
  const bgLayerRef = useRef<HTMLDivElement | null>(null);
  const bgDimRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const charLayerRef = useRef<HTMLDivElement | null>(null);
  const bgMouseRef = useRef<HTMLDivElement | null>(null);
  const charMouseRef = useRef<HTMLDivElement | null>(null);
  const hudRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);
  const quoteRef = useRef<HTMLQuoteElement | null>(null);
  const metaRef = useRef<HTMLDivElement | null>(null);
  const fadeRef = useRef<HTMLDivElement | null>(null);
  const scrollHintRef = useRef<HTMLSpanElement | null>(null);

  /** Keep wallpaper looping — Chromium often stalls autoplay after GSAP pin/remount. */
  useEffect(() => {
    const el = videoRef.current;
    if (!el || !bgVideo) return;

    const tryPlay = () => {
      el.muted = true;
      const p = el.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    };

    tryPlay();
    el.addEventListener("loadeddata", tryPlay);
    el.addEventListener("canplay", tryPlay);
    el.addEventListener("suspend", tryPlay);

    const onVis = () => {
      if (document.visibilityState === "visible") tryPlay();
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      el.removeEventListener("loadeddata", tryPlay);
      el.removeEventListener("canplay", tryPlay);
      el.removeEventListener("suspend", tryPlay);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [bgVideo, agent.slug]);

  /**
   * Mouse parallax on dedicated layers (GSAP quickTo).
   * Kept off the scroll-timeline nodes so pin/scrub never fights it.
   * Active on desktop even if prefers-reduced-motion (user expects it).
   */
  useEffect(() => {
    if (!finePointer) return;

    const stage = stageRef.current;
    const charEl = charMouseRef.current;
    const bgEl = bgMouseRef.current;
    if (!stage || !charEl) return;

    const charXTo = gsap.quickTo(charEl, "x", {
      duration: 0.5,
      ease: "power3.out",
    });
    const charYTo = gsap.quickTo(charEl, "y", {
      duration: 0.5,
      ease: "power3.out",
    });
    const bgXTo = bgEl
      ? gsap.quickTo(bgEl, "x", { duration: 0.65, ease: "power3.out" })
      : null;
    const bgYTo = bgEl
      ? gsap.quickTo(bgEl, "y", { duration: 0.65, ease: "power3.out" })
      : null;

    const apply = (clientX: number, clientY: number) => {
      const rect = stage.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;
      if (
        clientX < rect.left ||
        clientX > rect.right ||
        clientY < rect.top ||
        clientY > rect.bottom
      ) {
        return;
      }
      const nx = (clientX - rect.left) / rect.width - 0.5;
      const ny = (clientY - rect.top) / rect.height - 0.5;
      charXTo(nx * 52);
      charYTo(ny * 30);
      bgXTo?.(nx * -26);
      bgYTo?.(ny * -16);
    };

    const onMove = (e: PointerEvent) => apply(e.clientX, e.clientY);
    const onLeave = () => {
      charXTo(0);
      charYTo(0);
      bgXTo?.(0);
      bgYTo?.(0);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    stage.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      gsap.set(charEl, { clearProps: "x,y" });
      if (bgEl) gsap.set(bgEl, { clearProps: "x,y" });
    };
  }, [finePointer, agent.slug]);

  const stats = [
    { label: "Attribute", value: agent.attribute },
    { label: "Specialty", value: agent.specialty },
    { label: "Rank", value: agent.rank },
    { label: "Code", value: agent.number },
  ];

  useGSAP(
    () => {
      const pin = pinRef.current;
      const stage = stageRef.current;
      if (!pin || !stage) return;

      if (reducedMotion) {
        gsap.set(
          [
            titleRef.current,
            statsRef.current,
            quoteRef.current,
            metaRef.current,
            hudRef.current,
          ],
          { clearProps: "all", opacity: 1, y: 0, scale: 1, x: 0 },
        );
        return;
      }

      const scrollEnd = isMobile ? "+=120%" : "+=165%";

      gsap.set(statsRef.current, { opacity: 0, y: 36 });
      gsap.set(quoteRef.current, { opacity: 0, y: 28 });
      gsap.set(metaRef.current, { opacity: 0 });
      gsap.set(fadeRef.current, { opacity: 0 });
      gsap.set(titleRef.current, {
        scale: 1.18,
        y: 18,
        transformOrigin: "left bottom",
      });
      gsap.set(charLayerRef.current, {
        xPercent: isMobile ? 0 : 8,
        yPercent: isMobile ? 6 : 0,
        scale: isMobile ? 1.06 : 1.08,
      });
      gsap.set(bgLayerRef.current, { scale: 1.12, clearProps: "filter" });
      gsap.set(bgDimRef.current, { opacity: 0 });
      gsap.set(hudRef.current, { y: 12 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: scrollEnd,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(titleRef.current, { scale: 1, y: 0, duration: 0.28 }, 0)
        .to(bgLayerRef.current, { scale: 1.04, duration: 0.45 }, 0)
        .to(
          charLayerRef.current,
          {
            xPercent: isMobile ? 0 : -10,
            yPercent: isMobile ? 0 : 2,
            scale: 1,
            duration: 0.55,
          },
          0,
        )
        .to(hudRef.current, { y: 0, duration: 0.2 }, 0.12)
        .to(statsRef.current, { opacity: 1, y: 0, duration: 0.22 }, 0.22)
        .to(quoteRef.current, { opacity: 1, y: 0, duration: 0.2 }, 0.34)
        .to(metaRef.current, { opacity: 1, duration: 0.16 }, 0.42)
        .to(scrollHintRef.current, { opacity: 0, y: 8, duration: 0.12 }, 0.35)
        .to(
          titleRef.current,
          {
            scale: 0.88,
            y: isMobile ? -12 : -28,
            duration: 0.35,
          },
          0.55,
        )
        .to(
          charLayerRef.current,
          {
            xPercent: isMobile ? -4 : -18,
            yPercent: isMobile ? 4 : 6,
            scale: 0.94,
            duration: 0.4,
          },
          0.55,
        )
        .to(
          bgLayerRef.current,
          {
            scale: 1,
            duration: 0.4,
          },
          0.55,
        )
        // Dim via overlay — never CSS filter on the video ancestor (freezes Chromium playback)
        .to(bgDimRef.current, { opacity: 1, duration: 0.4 }, 0.55)
        .to(fadeRef.current, { opacity: 1, duration: 0.35 }, 0.62)
        .to(
          hudRef.current,
          { y: isMobile ? -20 : -40, opacity: 0.92, duration: 0.3 },
          0.65,
        );

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    },
    { dependencies: [reducedMotion, isMobile, agent.slug], revertOnUpdate: true },
  );

  return (
    <div
      ref={pinRef}
      className="relative"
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
      <section
        ref={stageRef}
        className="relative min-h-[100svh] overflow-hidden pt-16"
        aria-label={`${agent.codename} hero`}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 70% 30%, color-mix(in oklab, ${agent.theme.primary} 22%, transparent), transparent 50%), ${agent.theme.background}`,
          }}
        />

        <div className="absolute inset-0">
          {bgVideo || bgSrc ? (
            <div className="absolute inset-0 h-full w-full overflow-hidden">
              <div
                ref={bgLayerRef}
                className="absolute inset-[-8%] h-[116%] w-[116%] will-change-transform"
              >
                <div
                  ref={bgMouseRef}
                  className="absolute inset-0 h-full w-full will-change-transform"
                >
                  {bgVideo ? (
                    <video
                      ref={videoRef}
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

                  {/* Scroll dim — sibling overlay so <video> never sits under CSS filter */}
                  <div
                    ref={bgDimRef}
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-black/35 opacity-0"
                  />

                  <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/25" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--agent-bg,#070e08)] via-transparent to-black/40" />
                </div>
              </div>
            </div>
          ) : (
            <Placeholder
              label="L1 · Background"
              aspect="hero"
              tone={agent.theme.background}
              className="h-full min-h-[100svh] border-0"
            />
          )}

          <div
            ref={charLayerRef}
            className={
              isMobile
                ? "absolute bottom-0 left-1/2 z-[2] h-[62%] w-[120%] -translate-x-1/2 will-change-transform"
                : "absolute bottom-0 right-0 z-[2] h-[72%] w-full will-change-transform md:h-[90%] md:w-[58%]"
            }
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.12 }}
              className="relative h-full w-full"
            >
              <div
                ref={charMouseRef}
                className="relative h-full w-full will-change-transform"
              >
                {characterSrc ? (
                  <Image
                    src={characterSrc}
                    alt={agent.fullName}
                    fill
                    priority
                    quality={95}
                    draggable={false}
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
              </div>
            </motion.div>
          </div>
        </div>

        <div
          ref={fadeRef}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[42%] bg-gradient-to-t from-[var(--agent-bg,#07090d)] via-[color-mix(in_oklab,var(--agent-bg,#07090d)_75%,transparent)] to-transparent opacity-0"
          aria-hidden
        />

        {/* pointer-events-none on HUD shell so mouse reaches the stage for parallax;
            re-enable on the text column for links/buttons */}
        <div
          ref={hudRef}
          className="pointer-events-none relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl items-end page-gutter pb-16 md:pb-20 will-change-transform"
        >
          <div className="pointer-events-auto w-full max-w-xl md:max-w-2xl">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="flex gap-4 md:gap-5"
            >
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
                    className="inline-flex items-center gap-2 border px-3 py-1.5 font-[family-name:var(--font-agent)] text-[11px] font-semibold uppercase tracking-[0.22em] transition hover:brightness-110 focus-within:brightness-110"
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

                <h1
                  ref={titleRef}
                  className="relative mt-3 w-full will-change-transform"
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
                </h1>

                <p
                  className="mt-2 font-[family-name:var(--font-agent)] text-sm uppercase tracking-[0.28em] md:mt-2.5 md:text-base"
                  style={{ color: agent.theme.muted }}
                >
                  {agent.fullName}
                </p>

                <div
                  ref={statsRef}
                  className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4"
                >
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="group relative overflow-hidden border bg-black/35 px-3 py-3 backdrop-blur-sm transition hover:bg-black/50"
                      style={{
                        borderColor: `color-mix(in oklab, ${agent.theme.primary} 35%, transparent)`,
                      }}
                    >
                      <div
                        className="absolute inset-y-0 left-0 w-[3px] transition group-hover:w-1"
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
                </div>

                <blockquote
                  ref={quoteRef}
                  className="mt-8 border-l-2 pl-4"
                  style={{ borderColor: agent.theme.primary }}
                >
                  <p
                    className="max-w-lg font-[family-name:var(--font-agent)] text-base leading-snug md:text-lg"
                    style={{ color: agent.theme.secondary }}
                  >
                    “{agent.tagline}”
                  </p>
                </blockquote>

                <div
                  ref={metaRef}
                  className="mt-6 flex flex-wrap items-center gap-4"
                >
                  {media?.wikiMediaUrl ? (
                    <a
                      href={media.wikiMediaUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-[family-name:var(--font-agent)] text-[11px] font-semibold uppercase tracking-[0.22em] transition hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{
                        color: `color-mix(in oklab, ${agent.theme.primary} 75%, white)`,
                        outlineColor: agent.theme.primary,
                      }}
                    >
                      Arts source · ZZZ Wiki Media ↗
                    </a>
                  ) : null}
                  <span
                    ref={scrollHintRef}
                    className="font-[family-name:var(--font-agent)] text-[11px] uppercase tracking-[0.28em]"
                    style={{ color: agent.theme.muted }}
                  >
                    ↓ Scroll to awaken dossier
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
