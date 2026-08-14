export type NewsItem = {
  id: string;
  date: string;
  title: string;
  body: string;
};

export const news: NewsItem[] = [
  {
    id: "books-landing",
    date: "2026-08-14",
    title: "Books landing",
    body: "The home shelf is live — three books for Hub, the newest agent, and these updates. Custom covers come later.",
  },
  {
    id: "anby-dossier",
    date: "2026-08-14",
    title: "Anby dossier",
    body: "Anby is the first complete vertical dossier: profile, skills, build, mindscapes, lore, and gallery.",
  },
  {
    id: "hub-open",
    date: "2026-08-07",
    title: "Hub opens",
    body: "ZZZ Character Hub skeleton is up — roster, factions, and per-agent pages. Fan project, not affiliated with HoYoverse.",
  },
];
