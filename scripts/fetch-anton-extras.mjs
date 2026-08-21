import fs from "node:fs";
import path from "node:path";

const API = "https://zenless-zone-zero.fandom.com/api.php";
const UA = "ZZZCharacterHub/0.1";
const outDir = path.join(process.cwd(), "public", "agents", "anton");

async function api(params) {
  const u = new URL(API);
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, String(v));
  const r = await fetch(u, { headers: { "User-Agent": UA } });
  if (!r.ok) throw new Error(`${r.status}`);
  return r.json();
}

async function listCategory(categoryTitle) {
  const titles = [];
  let cmcontinue;
  do {
    const data = await api({
      action: "query",
      list: "categorymembers",
      cmtitle: categoryTitle,
      cmlimit: "500",
      cmtype: "file",
      format: "json",
      ...(cmcontinue ? { cmcontinue } : {}),
    });
    for (const m of data.query?.categorymembers || []) titles.push(m.title);
    cmcontinue = data.continue?.cmcontinue;
  } while (cmcontinue);
  return titles;
}

async function downloadFile(fileTitle, dest) {
  const data = await api({
    action: "query",
    titles: fileTitle,
    prop: "imageinfo",
    iiprop: "url",
    format: "json",
  });
  const page = Object.values(data.query.pages)[0];
  const url = page.imageinfo?.[0]?.url;
  if (!url) throw new Error(`no url for ${fileTitle}`);
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`download ${res.status}`);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
  console.log("↓", path.relative(process.cwd(), dest), (fs.statSync(dest).size / 1024).toFixed(1), "KB");
}

const files = await listCategory("Category:Anton Ivanov Images");
console.log("files", files.length);

const wanted = [
  { re: /Short Demo\.gif$/i, local: "short-demo.gif" },
  { re: /Signal Search Animation\.gif$/i, local: "signal-search.gif" },
  { re: /Voice Actor Announcement\.png$/i, local: "va-announcement.png" },
  { re: /^ID Anton/i, local: "agent-id.png" },
  { re: /Item Agent Focus Anton/i, local: "agent-focus.png" },
  { re: /Mindscape Cinema.*Full/i, local: "mindscape/full.png" },
  { re: /Mindscape Cinema.*Partial/i, local: "mindscape/partial.png" },
  { re: /Mindscape Cinema 00|Mindscape Cinema.*Default|Cinema 0/i, local: "mindscape/default.png" },
];

// Skill gif patterns — common wiki naming
const skillMap = [
  [/Enthusiastic Drills/i, "enthusiastic-drills.gif"],
  [/Fire With Fire/i, "fire-with-fire.gif"],
  [/Retaliation/i, "retaliation.gif"],
  [/Overload Drill/i, "overload-drill.gif"],
  [/Spin,? Bro/i, "spin-bro.gif"],
  [/Smash the Horizon/i, "smash-the-horizon.gif"],
  [/Explosive Drill/i, "explosive-drill.gif"],
  [/Go Go Go Go Go/i, "ultimate.gif"],
  [/Go Go Go!/i, "chain.gif"],
  [/Limit Burst/i, "limit-burst.gif"],
  [/Iron Wrist/i, "iron-wrist.gif"],
  [/Protective Drill/i, "protective-drill.gif"],
  [/Shoulder-To-Shoulder|Shoulder to Shoulder/i, "shoulder-to-shoulder.gif"],
  [/Let's Move/i, "lets-move.gif"],
];

for (const title of files) {
  const name = title.replace(/^File:/, "");
  for (const w of wanted) {
    if (w.re.test(name)) {
      const dest = path.join(outDir, w.local);
      if (!fs.existsSync(dest)) await downloadFile(title, dest);
      else console.log("skip exists", w.local);
    }
  }
  if (/\.gif$/i.test(name) && /Skill|Attack|Special|Chain|Ultimate|Dodge|Assist|Drill|Burst/i.test(name)) {
    for (const [re, local] of skillMap) {
      if (re.test(name)) {
        const dest = path.join(outDir, "skills", local);
        if (!fs.existsSync(dest)) await downloadFile(title, dest);
        else console.log("skip exists skills/" + local);
      }
    }
  }
}

// Print unmatched mindscape / gif candidates for debugging
const gifs = files.filter((t) => /\.gif$/i.test(t)).map((t) => t.replace(/^File:/, ""));
console.log("\nGIF samples:");
gifs.slice(0, 40).forEach((g) => console.log(" -", g));
const ms = files.filter((t) => /Mindscape/i.test(t)).map((t) => t.replace(/^File:/, ""));
console.log("\nMindscape:");
ms.forEach((g) => console.log(" -", g));
