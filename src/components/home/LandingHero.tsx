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
      author: "New Eridu Archive System",
      year: "DB // 001",
      stars: 5,
      badge: "Database",
      meta: "Access level · Public",
      desc: "Fan-made New Eridu archive for Zenless Zone Zero agents — dossiers, factions, and how this hub is built. Not affiliated with HoYoverse.",
      spineBg: "#08090b",
      spineInk: "#fdfbf4",
      spineFont: "700 42px Georgia",
      backBg: "#08090b",
      backInk: "253,251,244",
      edge: "#08090b",
      chapters: ["About", "Stack", "Dossiers", "Factions"],
      href: "/about",
      primaryLabel: "About the Hub",
      secondaryHref: "/factions",
      secondaryLabel: "Factions",
      tertiaryHref: "/agents",
      tertiaryLabel: "Roster",
      images: {
        front: "/books/hub/front.jpeg",
        spine: "/books/hub/spine.jpeg",
        back: "/books/hub/back.png",
      },
    },
    {
      id: "newest",
      title: "New Character",
      author: newest?.fullName ?? newest?.codename ?? "Zenless Zone Zero",
      year: newest?.number
        ? `File // ${newest.number.padStart(4, "0")}`
        : "File // —",
      stars: 5,
      badge: "Case File",
      meta: newest
        ? `${newest.faction} · ${newest.attribute} ${newest.specialty}`
        : "Recently added",
      desc: newest
        ? `${newest.tagline} Open the full dossier — profile, skills, build, mindscapes, and gallery.`
        : "Open the latest agent dossier — profile, skills, build, and gallery.",
      spineBg: "#12110d",
      spineInk: "#fdfbf4",
      spineFont: "700 42px Georgia",
      backBg: "#12110d",
      backInk: "255,255,255",
      edge: "#12110d",
      chapters: ["Profile", "Skills", "Build", "Mindscapes", "Gallery"],
      href: newest ? `/agents/${newest.slug}` : "/agents",
      primaryLabel: "Open Dossier",
      secondaryHref: "/agents",
      secondaryLabel: "All Agents",
      images: {
        front: "/books/newest/front.jpeg",
        spine: "/books/newest/spine.jpeg",
        back: "/books/newest/back.png",
      },
    },
    {
      id: "news",
      title: "Updates",
      author: "New Eridu Bulletin",
      year: "Issue 026",
      stars: 5,
      badge: "Bulletin",
      meta: "Site notes · Visual passes · New dossiers",
      desc: "What just landed on the hub — new agent dossiers, visual passes, and structure notes. Check back as the roster grows.",
      spineBg: "#d29a23",
      spineInk: "#3c2a1e",
      spineFont: "700 42px Georgia",
      backBg: "#d29a23",
      backInk: "60,42,30",
      edge: "#d29a23",
      chapters: ["Latest", "Dossiers", "Visual", "Notes"],
      href: "/news",
      primaryLabel: "Read Updates",
      secondaryHref: "/about",
      secondaryLabel: "About",
      tertiaryHref: "/agents",
      tertiaryLabel: "Roster",
      images: {
        front: "/books/updates/front.jpeg",
        spine: "/books/updates/spine.jpeg",
        back: "/books/updates/back.jpeg",
      },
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
          navy: "#0b1020",
          pink: "#67e8f9",
          cream: "#f4f7fb",
          lav: "#c9d0ee",
          peri: "#96a2de",
          bgLight: "transparent",
          bgDark: "transparent",
          foregroundLight: "#f4f7fb",
          foregroundDark: "#f4f7fb",
        }}
      />
    </section>
  );
}
