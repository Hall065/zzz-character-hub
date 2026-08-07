import { MediaImage } from "@/components/ui/MediaImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { StaggerChildren } from "@/components/motion/StaggerChildren";
import type { Agent } from "@/types/agent";

export function AgentSkills({ agent }: { agent: Agent }) {
  return (
    <section id="skills" className="scroll-mt-32 px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Combat"
            title="Skills"
            description="Official skill preview clips from the ZZZ Wiki."
          />
        </ScrollReveal>
        <StaggerChildren className="grid gap-5 lg:grid-cols-2">
          {agent.skills.map((skill) => (
            <article key={skill.id} className="border border-white/10 bg-black/20 p-5 md:p-6">
              <MediaImage
                src={skill.media}
                alt={skill.name}
                label={`${skill.kind} · media`}
                aspect="wide"
                tone={agent.theme.background}
                className="mb-5"
                objectFit="cover"
              />
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
                {skill.kind}
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl uppercase text-white">
                {skill.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55">{skill.description}</p>
            </article>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
