"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Parallax } from "@/components/motion/Parallax";
import { Placeholder } from "@/components/ui/Placeholder";
import { StaggerText } from "@/components/ui/StaggerText";

export function LandingHero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden pt-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(56,189,248,0.12),transparent_45%),radial-gradient(ellipse_at_80%_60%,rgba(251,146,60,0.08),transparent_40%),linear-gradient(180deg,#07090d_0%,#0b1018_55%,#07090d_100%)]" />

      <div className="absolute inset-0">
        <Parallax speed={50} className="absolute left-[-8%] top-[18%] w-[38%] opacity-40">
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          >
            <Placeholder label="Layer · Background cast" aspect="portrait" tone="#101826" />
          </motion.div>
        </Parallax>
        <Parallax speed={90} className="absolute right-[-4%] top-[12%] w-[42%] opacity-55">
          <motion.div
            animate={{ y: [0, 18, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          >
            <Placeholder label="Layer · Mid depth agents" aspect="portrait" tone="#152033" />
          </motion.div>
        </Parallax>
        <Parallax speed={130} className="absolute bottom-[-8%] left-[22%] w-[55%] opacity-70">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          >
            <Placeholder label="Layer · Foreground composition" aspect="wide" tone="#1a2740" />
          </motion.div>
        </Parallax>
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col justify-end px-5 pb-16 md:justify-center md:px-8 md:pb-0">
        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-cyan-300/80">
          <StaggerText divideBy="letter" delay={0.05}>
            Zenless Zone Zero
          </StaggerText>
        </p>
        <h1 className="mt-4 max-w-4xl font-[family-name:var(--font-display)] text-6xl uppercase leading-[0.92] tracking-tight text-white md:text-8xl">
          <StaggerText divideBy="letter" delay={0.12}>
            Agents
          </StaggerText>
        </h1>
        <p className="mt-5 max-w-md text-lg text-white/65">
          <StaggerText divideBy="word" delay={0.28}>
            Explore every agent.
          </StaggerText>
        </p>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <Link
            href="/agents"
            className="bg-white px-6 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-black transition hover:bg-cyan-200"
          >
            Browse Agents
          </Link>
          <a
            href="#featured"
            className="border border-white/20 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-white/80 transition hover:border-white/50 hover:text-white"
          >
            Featured
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/35">
        Scroll
      </div>
    </section>
  );
}
