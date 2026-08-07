import { MediaImage } from "@/components/ui/MediaImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { StaggerChildren } from "@/components/motion/StaggerChildren";
import type { Agent } from "@/types/agent";

export function AgentGallery({ agent }: { agent: Agent }) {
  return (
    <section id="gallery" className="scroll-mt-32 px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Gallery"
            title="Visuals"
            description={
              agent.media?.wikiMediaUrl
                ? "Official arts mirrored from the ZZZ Wiki Media page."
                : "Drop real assets here later — portrait, splash, combat, promo."
            }
          />
        </ScrollReveal>
        <StaggerChildren className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {agent.gallery.map((item) => (
            <figure key={item.id} className="group">
              <MediaImage
                src={item.src}
                alt={`${agent.codename} · ${item.label}`}
                label={`${item.label} · ${item.kind}`}
                aspect={
                  item.kind === "splash" || item.kind === "animation"
                    ? "wide"
                    : "portrait"
                }
                tone={agent.theme.background}
                objectFit={
                  item.kind === "combat" || item.kind === "city"
                    ? "contain"
                    : "cover"
                }
                className="border-white/10 transition duration-500 group-hover:scale-[1.015]"
              />
              <figcaption className="mt-2 flex items-center justify-between gap-2 px-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
                  {item.label}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/30">
                  {item.kind}
                </span>
              </figcaption>
            </figure>
          ))}
        </StaggerChildren>
        {agent.media?.wikiMediaUrl ? (
          <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
            Source:{" "}
            <a
              href={agent.media.wikiMediaUrl}
              target="_blank"
              rel="noreferrer"
              className="text-white/55 hover:text-white"
            >
              {agent.media.wikiMediaUrl.replace("https://", "")}
            </a>
          </p>
        ) : null}
      </div>
    </section>
  );
}
