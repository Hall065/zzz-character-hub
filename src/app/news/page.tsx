import type { Metadata } from "next";
import { news } from "@/data/news";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Updates",
  description: "What's new on the ZZZ Character Hub.",
};

export default function NewsPage() {
  return (
    <div className="px-5 pb-24 pt-28 md:px-8">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Site"
          title="Updates"
          description="Notes as the hub grows — new dossiers, visuals, and structure."
        />
        <ol className="space-y-8">
          {news.map((item) => (
            <li
              key={item.id}
              className="border-t border-white/10 pt-8 first:border-t-0 first:pt-0"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/40">
                {item.date}
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl uppercase tracking-tight text-white">
                {item.title}
              </h2>
              <p className="mt-3 leading-relaxed text-white/60">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
