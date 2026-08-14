"use client";

import { useMemo } from "react";
import { BooksShowcase, type BookCfg } from "@/components/ui/books-showcase";
import type { Agent } from "@/types/agent";

function booksFromAgents(agents: Agent[]): BookCfg[] {
  const newest =
    [...agents].reverse().find((agent) => agent.latest) ?? agents[0];

  return [
    {
      id: "hub",
      title: "Character Hub",
      author: "New Eridu",
      year: "2026",
      stars: 5,
      desc: "Fan showcase of Zenless Zone Zero — landing, dossiers, and how the hub is put together. Not affiliated with HoYoverse.",
      spineBg: "#141a32",
      spineInk: "#fdfbf4",
      spineFont: "700 42px Georgia",
      backBg: "#141a32",
      backInk: "253,251,244",
      edge: "#e0d6c8",
      chapters: ["About", "Stack", "Dossiers", "Factions"],
      href: "/about",
      secondaryHref: "/factions",
    },
    {
      id: "newest",
      title: "New Character",
      author: newest?.fullName ?? newest?.codename ?? "Zenless Zone Zero",
      year: newest?.number ?? "—",
      stars: 5,
      desc:
        newest?.summary ??
        "Open the latest agent dossier — profile, skills, build, and gallery.",
      spineBg: "#1e1e1e",
      spineInk: "#fdfbf4",
      spineFont: "700 42px Georgia",
      backBg: "#1e1e1e",
      backInk: "255,255,255",
      edge: "#e0d6c8",
      chapters: ["Profile", "Skills", "Build", "Mindscapes", "Gallery"],
      href: newest ? `/agents/${newest.slug}` : "/agents",
      secondaryHref: "/agents",
    },
    {
      id: "news",
      title: "Updates",
      author: "ZZZ Character Hub",
      year: "2026",
      stars: 5,
      desc: "What just landed on the hub — new dossiers, visual passes, and site notes. Check back as the roster grows.",
      spineBg: "#d9a05b",
      spineInk: "#3c2a1e",
      spineFont: "700 42px Georgia",
      backBg: "#d9a05b",
      backInk: "60,42,30",
      edge: "#c8b093",
      chapters: ["Latest", "Dossiers", "Visual", "Notes"],
      href: "/news",
      secondaryHref: "/about",
    },
  ];
}

export function LandingHero({ agents }: { agents: Agent[] }) {
  const books = useMemo(() => booksFromAgents(agents), [agents]);

  return (
    <section className="relative h-[100svh] overflow-hidden pt-16">
      <div className="books-aurora pointer-events-none absolute inset-0" />
      <BooksShowcase
        books={books}
        heroTitle=""
        showNav={false}
        className="relative h-full min-h-0"
        themeColors={{
          bgLight: "transparent",
          bgDark: "transparent",
          foregroundLight: "#f4f7fb",
          foregroundDark: "#f4f7fb",
        }}
      />
    </section>
  );
}
