"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const sections = [
  { id: "profile", label: "Profile" },
  { id: "review", label: "Review" },
  { id: "skills", label: "Skills" },
  { id: "mindscapes", label: "Mindscape" },
  { id: "build", label: "Build" },
  { id: "teams", label: "Teams" },
  { id: "lore", label: "Lore" },
  { id: "relationships", label: "Links" },
  { id: "gallery", label: "Gallery" },
];

export function AgentNav() {
  const [active, setActive] = useState("profile");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <nav className="sticky top-16 z-40 border-b border-white/5 bg-[#07090d]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-5 py-3 md:px-8">
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={cn(
              "shrink-0 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition",
              active === section.id
                ? "bg-white text-black"
                : "text-white/50 hover:text-white",
            )}
          >
            {section.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
