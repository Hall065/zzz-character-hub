import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "About",
  description: "About the ZZZ Character Hub showcase project.",
};

export default function AboutPage() {
  return (
    <div className="px-5 pb-24 pt-28 md:px-8">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Project"
          title="About"
          description="Fan-made showcase skeleton. Not affiliated with miHoYo / HoYoverse."
        />
        <div className="space-y-4 text-white/60 leading-relaxed">
          <p>
            This repo is the structural foundation for a Zenless Zone Zero agent
            hub: a visual landing page plus per-agent vertical dossiers
            (profile, skills, build, teams, lore timeline, relationships,
            gallery).
          </p>
          <p>
            Content and art are placeholders on purpose. Add real agent files
            under <code className="text-white/80">src/data/agents/</code>, then
            swap Placeholder blocks for media when assets are ready.
          </p>
          <p>
            Stack: Next.js, React, TypeScript, Tailwind CSS, GSAP, Lenis, Framer
            Motion, and Three.js only as light accents.
          </p>
        </div>
      </div>
    </div>
  );
}
