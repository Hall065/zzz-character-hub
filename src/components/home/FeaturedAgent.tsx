import Link from "next/link";
import { MediaImage } from "@/components/ui/MediaImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Agent } from "@/types/agent";

export function FeaturedAgent({ agent }: { agent: Agent }) {
  const art =
    agent.media?.introduction ??
    agent.media?.card ??
    agent.media?.portrait ??
    agent.media?.combat;

  return (
    <section id="featured" className="scroll-mt-20 px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <MediaImage
          src={art}
          alt={`${agent.codename} featured art`}
          label={`${agent.codename} · Featured art`}
          aspect="hero"
          tone={agent.theme.background}
          className="min-h-[420px] border-white/10"
          objectFit="contain"
          priority
        />
        <div>
          <SectionHeading
            eyebrow="Featured Agent"
            title={agent.codename}
            description={agent.tagline}
          />
          <dl className="grid grid-cols-2 gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-white/55">
            <div>
              <dt className="text-white/35">Faction</dt>
              <dd className="mt-1 text-white/80">{agent.faction}</dd>
            </div>
            <div>
              <dt className="text-white/35">Attribute</dt>
              <dd className="mt-1 text-white/80">{agent.attribute}</dd>
            </div>
            <div>
              <dt className="text-white/35">Specialty</dt>
              <dd className="mt-1 text-white/80">{agent.specialty}</dd>
            </div>
            <div>
              <dt className="text-white/35">Rank</dt>
              <dd className="mt-1 text-white/80">{agent.rank}</dd>
            </div>
          </dl>
          <Link
            href={`/agents/${agent.slug}`}
            className="mt-8 inline-flex bg-[var(--accent,#67e8f9)] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-black"
          >
            Open dossier
          </Link>
        </div>
      </div>
    </section>
  );
}
