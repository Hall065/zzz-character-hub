import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import type { Agent } from "@/types/agent";

export function AgentReview({ agent }: { agent: Agent }) {
  const review = agent.review;
  const playstyle = agent.playstyle;
  if (!review && !playstyle) return null;

  return (
    <section id="review" className="scroll-mt-32 border-y border-white/5 bg-[#080b11] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Competitive"
            title="Review"
            description={review?.updated ?? "Build & play notes."}
          />
        </ScrollReveal>

        {review ? (
          <ScrollReveal y={48} className="mb-12">
            <div className="grid gap-6 lg:grid-cols-[200px_1fr]">
              <div className="border border-white/10 p-6 text-center">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
                  {review.roleLabel ?? "Tier"}
                </p>
                <p
                  className="mt-3 font-[family-name:var(--font-display)] text-5xl uppercase"
                  style={{ color: "var(--agent-primary, #9ae66e)" }}
                >
                  {review.tier ?? "—"}
                </p>
              </div>
              <div>
                <p className="max-w-3xl text-base leading-relaxed text-white/65">
                  {review.summary}
                </p>
                <div className="mt-8 grid gap-6 md:grid-cols-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-emerald-300/80">
                      Pros
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-white/60">
                      {review.pros.map((item) => (
                        <li key={item} className="border-l border-emerald-400/30 pl-3">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-rose-300/80">
                      Cons
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-white/60">
                      {review.cons.map((item) => (
                        <li key={item} className="border-l border-rose-400/30 pl-3">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        ) : null}

        {playstyle ? (
          <ScrollReveal y={56}>
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl uppercase text-white">
                  Playstyle
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">
                  {playstyle.overview}
                </p>
                <div className="mt-6 space-y-4">
                  <ComboBlock title="With Energy (60+)" steps={playstyle.comboWithEnergy} />
                  <ComboBlock title="Without Energy" steps={playstyle.comboWithoutEnergy} />
                </div>
              </div>
              <div className="border border-white/10 p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
                  Tips
                </p>
                <ul className="mt-4 space-y-3 text-sm text-white/60">
                  {playstyle.tips.map((tip) => (
                    <li key={tip} className="flex gap-3">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--agent-primary,#9ae66e)]" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        ) : null}

        {agent.sources?.prydwen ? (
          <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
            Competitive source:{" "}
            <a
              href={agent.sources.prydwen}
              target="_blank"
              rel="noreferrer"
              className="text-white/60 hover:text-white"
            >
              Prydwen.gg
            </a>
          </p>
        ) : null}
      </div>
    </section>
  );
}

function ComboBlock({ title, steps }: { title: string; steps: string[] }) {
  return (
    <div className="border border-white/10 p-4">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
        {title}
      </p>
      <ol className="mt-3 flex flex-wrap items-center gap-2">
        {steps.map((step, i) => (
          <li key={`${step}-${i}`} className="flex items-center gap-2">
            {i > 0 ? <span className="text-white/25">→</span> : null}
            <span className="border border-white/15 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/75">
              {step}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
