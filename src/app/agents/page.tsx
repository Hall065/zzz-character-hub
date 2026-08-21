import type { Metadata } from "next";
import AnimatedGradientText from "@/components/animata/text/animated-gradient-text";
import { AgentsRoster } from "@/components/agents/AgentsRoster";
import { StaggerText } from "@/components/ui/StaggerText";
import { roster } from "@/data/roster";

export const metadata: Metadata = {
  title: "Agents",
  description: "Browse every agent in the ZZZ Character Hub roster.",
};

export default function AgentsPage() {
  return (
    <div className="relative overflow-hidden pb-28 pt-28">
      <div className="pointer-events-none absolute inset-0 bg-[#07090d]" />
      <div className="books-aurora pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#07090d] to-transparent" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-cyan-300/75">
          <StaggerText divideBy="letter" delay={0.02}>
            New Eridu Archive
          </StaggerText>
        </p>
        <h1 className="mt-4 font-[family-name:var(--font-display)] text-6xl uppercase leading-[0.9] tracking-tight md:text-8xl">
          <AnimatedGradientText
            colors={["#67e8f9", "#f4f7fb", "#96a2de", "#67e8f9"]}
            className="font-[family-name:var(--font-display)]"
          >
            Agents
          </AnimatedGradientText>
        </h1>
        <p className="mt-5 max-w-xl text-lg text-white/60">
          <StaggerText divideBy="word" delay={0.2}>
            Full roster covers — hover for Selection Menu. Full dossiers ship in
            release order (…Ellen → Grace done; next is Koleda).
          </StaggerText>
        </p>

        <div className="mt-12 md:mt-16">
          <AgentsRoster agents={roster} />
        </div>
      </div>
    </div>
  );
}
