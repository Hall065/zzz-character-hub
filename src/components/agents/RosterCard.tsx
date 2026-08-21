"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/cn";
import type { RosterAgent } from "@/data/roster";
import { useAgentPageTransition } from "@/components/providers/AgentPageTransition";

/** Agents that play Short Demo before opening the dossier. Expand as more pages land. */
const SHORT_DEMO_BY_DOSSIER: Record<string, string> = {
  anby: "/agents/anby/short-demo.gif",
  anton: "/agents/anton/short-demo.gif",
  ben: "/agents/ben/short-demo.gif",
  billy: "/agents/billy/short-demo.gif",
  corin: "/agents/corin/short-demo.gif",
  ellen: "/agents/ellen/short-demo.gif",
  grace: "/agents/grace/short-demo.gif",
};

export function RosterCard({
  agent,
  featured = false,
  className,
  index: _index,
  ...rest
}: {
  agent: RosterAgent;
  featured?: boolean;
  className?: string;
  index?: number;
} & React.HTMLAttributes<HTMLElement>) {
  const [hover, setHover] = useState(false);
  const router = useRouter();
  const { start } = useAgentPageTransition();
  const cover = agent.media.birthday ?? agent.media.introduction;
  const selection = agent.media.selectionMenu;
  const href =
    agent.hasDossier && agent.dossierSlug
      ? `/agents/${agent.dossierSlug}`
      : null;
  const demoSrc =
    agent.dossierSlug != null
      ? (SHORT_DEMO_BY_DOSSIER[agent.dossierSlug] ?? null)
      : null;

  const body = (
    <article
      className={cn(
        "group relative h-full overflow-hidden border border-white/10 bg-[#0a0e14]",
        "transition-[border-color,transform,box-shadow] duration-500",
        "hover:border-white/35 hover:shadow-[0_24px_60px_rgba(0,0,0,0.45)]",
        featured ? "min-h-[420px] md:min-h-[520px]" : "min-h-[340px] md:min-h-[400px]",
        !href && className,
      )}
      {...(!href ? rest : {})}
      style={
        {
          "--agent-primary": agent.theme.primary,
          "--agent-bg": agent.theme.background,
        } as React.CSSProperties
      }
      onMouseEnter={() => {
        setHover(true);
        if (demoSrc) {
          const img = new Image();
          img.src = demoSrc;
        }
        if (href) router.prefetch(href);
      }}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      <div className="absolute inset-0 overflow-hidden">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cover}
            alt=""
            className={cn(
              "absolute inset-0 h-full w-full object-cover object-[center_20%] transition-all duration-700",
              hover && selection ? "scale-105 opacity-0" : "scale-100 opacity-100",
            )}
            draggable={false}
          />
        ) : (
          <div className="absolute inset-0 bg-[#12161e]" />
        )}
        {selection ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={selection}
            alt=""
            className={cn(
              "absolute inset-0 h-full w-full object-cover object-top transition-all duration-500",
              hover ? "scale-100 opacity-100" : "scale-110 opacity-0",
            )}
            draggable={false}
          />
        ) : null}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-1 opacity-80 transition group-hover:opacity-100"
          style={{
            background: `linear-gradient(90deg, transparent, ${agent.theme.primary}, transparent)`,
          }}
        />
      </div>

      <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
        <span className="border border-white/20 bg-black/50 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white/70 backdrop-blur-sm">
          {agent.rank}-Rank
        </span>
        <span
          className="border bg-black/50 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] backdrop-blur-sm"
          style={{
            borderColor: `color-mix(in oklab, ${agent.theme.primary} 55%, transparent)`,
            color: agent.theme.primary,
          }}
        >
          {agent.attribute}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/40">
          {agent.number} · {agent.specialty}
        </p>
        <h3
          className={cn(
            "mt-1 font-[family-name:var(--font-display)] uppercase leading-[0.95] tracking-wide text-white",
            featured ? "text-4xl md:text-5xl" : "text-2xl md:text-3xl",
          )}
        >
          {agent.codename}
        </h3>
        <p className="mt-2 max-w-[18rem] translate-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50 opacity-0 transition duration-400 group-hover:translate-y-0 group-hover:opacity-100">
          {agent.faction}
        </p>
        {href ? (
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--agent-primary)] opacity-0 transition group-hover:opacity-100">
            {demoSrc ? "Play short demo →" : "Open dossier →"}
          </p>
        ) : (
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/30 opacity-0 transition group-hover:opacity-100">
            Cover only
          </p>
        )}
      </div>
    </article>
  );

  if (href && demoSrc) {
    return (
      <div
        role="link"
        tabIndex={0}
        className={cn("block h-full cursor-pointer outline-none", className)}
        aria-label={`${agent.codename} — play short demo then open dossier`}
        {...rest}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          start({
            href,
            demoSrc,
            codename: agent.codename,
            primary: agent.theme.primary,
          });
        }}
        onKeyDown={(e) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault();
          start({
            href,
            demoSrc,
            codename: agent.codename,
            primary: agent.theme.primary,
          });
        }}
      >
        {body}
      </div>
    );
  }

  if (href) {
    return (
      <Link
        href={href}
        className={cn("block h-full outline-none", className)}
        aria-label={agent.codename}
        {...rest}
      >
        {body}
      </Link>
    );
  }

  return body;
}
