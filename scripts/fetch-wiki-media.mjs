/**
 * Fetch official agent arts from the ZZZ Fandom wiki Media page / image category.
 *
 * Usage:
 *   node scripts/fetch-wiki-media.mjs "Anby Demara" anby
 *   node scripts/fetch-wiki-media.mjs "Hoshimi Miyabi" miyabi
 *
 * Saves selected files into public/agents/<slug>/
 */

import fs from "node:fs";
import path from "node:path";

const API = "https://zenless-zone-zero.fandom.com/api.php";
const UA =
  "ZZZCharacterHub/0.1 (fan showcase; local asset mirror; +https://localhost)";

const args = process.argv.slice(2);
const characterName = args[0] ?? "Anby Demara";
const slug =
  args[1] ??
  characterName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const outDir = path.join(process.cwd(), "public", "agents", slug);

/** Preferred wiki filenames → local names (string includes match). */
const PREFERRED = [
  { match: /Agent .+ Portrait\.png$/i, local: "portrait.png" },
  { match: /Agent .+ Icon\.png$/i, local: "icon.png", exclude: /Circle/i },
  { match: /Agent .+ Circle Icon\.png$/i, local: "circle-icon.png" },
  { match: /Agent .+ Introduction\.png$/i, local: "introduction.png" },
  { match: /Agent .+ In-Game\.png$/i, local: "in-game.png" },
  { match: /Agent .+ In-Game City\.png$/i, local: "in-game-city.png" },
  { match: /Agent .+ Selection Menu\.gif$/i, local: "selection-menu.gif" },
  { match: /Agent .+ Short Demo\.gif$/i, local: "short-demo.gif" },
  { match: /Agent .+ Signal Search Animation\.gif$/i, local: "signal-search.gif" },
  { match: /Agent .+ HoYoLAB Announcement\.png$/i, local: "hoyolab-announcement.png" },
  { match: /Agent .+ Voice Actor Announcement\.png$/i, local: "va-announcement.png" },
  { match: /Birthday 2026 Artwork\.png$/i, local: "birthday-2026.png" },
  { match: /Birthday 2025 Artwork\.png$/i, local: "birthday-2025.png", exclude: /2\.png$/i },
  { match: /Ridu Close-Ups .+\.png$/i, local: "ridu-closeup.png" },
  { match: /^ID .+\.png$/i, local: "agent-id.png" },
  { match: /^Item Agent Focus .+\.png$/i, local: "agent-focus.png" },
];

async function api(params) {
  const url = new URL(API);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`API ${res.status} ${url}`);
  return res.json();
}

async function listCategoryFiles(categoryTitle) {
  const titles = [];
  let cmcontinue;
  do {
    const data = await api({
      action: "query",
      list: "categorymembers",
      cmtitle: categoryTitle,
      cmtype: "file",
      cmlimit: "500",
      format: "json",
      ...(cmcontinue ? { cmcontinue } : {}),
    });
    titles.push(...(data.query?.categorymembers ?? []).map((m) => m.title));
    cmcontinue = data.continue?.cmcontinue;
  } while (cmcontinue);
  return titles;
}

async function resolveUrls(titles) {
  const map = new Map();
  for (let i = 0; i < titles.length; i += 40) {
    const batch = titles.slice(i, i + 40);
    const data = await api({
      action: "query",
      prop: "imageinfo",
      iiprop: "url|size|mime",
      format: "json",
      titles: batch.join("|"),
    });
    for (const page of Object.values(data.query?.pages ?? {})) {
      if (page.imageinfo?.[0]?.url) {
        map.set(page.title, page.imageinfo[0]);
      }
    }
  }
  return map;
}

function pickDownloads(allTitles) {
  const picks = [];
  for (const pref of PREFERRED) {
    const hit = allTitles.find(
      (t) => pref.match.test(t) && (!pref.exclude || !pref.exclude.test(t)),
    );
    if (hit) picks.push({ title: hit, local: pref.local });
  }
  return picks;
}

async function download(url, dest) {
  const original = url.includes("?")
    ? `${url}&format=original`
    : `${url}?format=original`;
  const res = await fetch(original, {
    headers: { "User-Agent": UA, Accept: "image/png,image/*,*/*" },
  });
  if (!res.ok) throw new Error(`Download failed ${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
  return buf.length;
}

async function main() {
  console.log(`Character: ${characterName}`);
  console.log(`Slug: ${slug}`);
  console.log(`Out: ${outDir}`);

  const category = `Category:${characterName} Images`;
  let titles = await listCategoryFiles(category);
  if (!titles.length) {
    // fallback: images embedded on Media page
    const data = await api({
      action: "query",
      titles: `${characterName}/Media`,
      prop: "images",
      imlimit: "500",
      format: "json",
    });
    const page = Object.values(data.query?.pages ?? {})[0];
    titles = (page?.images ?? []).map((i) => i.title);
  }

  console.log(`Found ${titles.length} files in category/media`);
  const picks = pickDownloads(titles);
  console.log(`Matched ${picks.length} preferred assets`);

  if (!picks.length) {
    console.error("No preferred assets matched. Sample titles:");
    console.error(titles.slice(0, 30).join("\n"));
    process.exit(1);
  }

  fs.mkdirSync(outDir, { recursive: true });
  const info = await resolveUrls(picks.map((p) => p.title));
  const manifest = {
    character: characterName,
    slug,
    wikiMedia: `https://zenless-zone-zero.fandom.com/wiki/${characterName.replace(/ /g, "_")}/Media`,
    fetchedAt: new Date().toISOString(),
    files: [],
  };

  for (const pick of picks) {
    const meta = info.get(pick.title);
    if (!meta?.url) {
      console.warn(`Missing URL for ${pick.title}`);
      continue;
    }
    const dest = path.join(outDir, pick.local);
    process.stdout.write(`↓ ${pick.local} ... `);
    const size = await download(meta.url, dest);
    console.log(`${(size / 1024).toFixed(1)} KB`);
    manifest.files.push({
      local: pick.local,
      wikiTitle: pick.title,
      url: meta.url,
      width: meta.width,
      height: meta.height,
      mime: meta.mime,
    });
  }

  fs.writeFileSync(
    path.join(outDir, "manifest.json"),
    JSON.stringify(manifest, null, 2),
  );
  console.log("Wrote manifest.json");
  console.log("Done.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
