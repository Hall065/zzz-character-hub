import fs from "node:fs";
import path from "node:path";

const API = "https://zenless-zone-zero.fandom.com/api.php";
const UA = "ZZZCharacterHub/0.1";
const out = path.join(process.cwd(), "public", "agents", "anton");

async function api(params) {
  const u = new URL(API);
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, String(v));
  const r = await fetch(u, { headers: { "User-Agent": UA } });
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
}

async function dl(fileTitle, destRel) {
  const dest = path.join(out, destRel);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 1000) {
    console.log("skip", destRel);
    return;
  }
  const data = await api({
    action: "query",
    titles: fileTitle.startsWith("File:") ? fileTitle : `File:${fileTitle}`,
    prop: "imageinfo",
    iiprop: "url",
    format: "json",
  });
  const page = Object.values(data.query.pages)[0];
  const url = page.imageinfo?.[0]?.url;
  if (!url) {
    console.log("NO URL", fileTitle);
    return;
  }
  const buf = Buffer.from(
    await (await fetch(url, { headers: { "User-Agent": UA } })).arrayBuffer(),
  );
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, buf);
  console.log("↓", destRel, (buf.length / 1024).toFixed(0) + "KB");
}

const jobs = [
  ["Agent Anton Ivanov Short Demo.gif", "short-demo.gif"],
  ["Agent Anton Ivanov Selection Menu.gif", "selection-menu.gif"],
  ["Item Agent Focus Anton.png", "agent-focus.png"],
  ["ID Anton Ivanov.png", "agent-id.png"],
  ["Enthusiastic Drills Preview.gif", "skills/enthusiastic-drills.gif"],
  [
    "Enthusiastic Drills (Burst Mode) Preview.gif",
    "skills/enthusiastic-drills-burst.gif",
  ],
  ["Fire With Fire Preview.gif", "skills/fire-with-fire.gif"],
  ["Let's Move Preview.gif", "skills/lets-move.gif"],
  ["Overload Drill (Burst Mode) Preview.gif", "skills/overload-drill.gif"],
  ["Spin, Bro! Preview.gif", "skills/spin-bro.gif"],
  ["Smash the Horizon, Bro! Preview.gif", "skills/smash-the-horizon.gif"],
  [
    "Explosive Drill (Burst Mode) Preview.gif",
    "skills/explosive-drill.gif",
  ],
  ["Go Go Go! Preview.gif", "skills/go-go-go.gif"],
  ["Protective Drill (Burst Mode) Preview.gif", "skills/protective-drill.gif"],
];

// Retaliation / Iron Wrist / Limit Burst / Ultimate may need search
const extras = [
  "Retaliation Preview.gif",
  "Iron Wrist Preview.gif",
  "Limit Burst Preview.gif",
  "Go Go Go Go Go! Preview.gif",
  "Go Go Go Go Go! Preview.mp4",
  "Shoulder-To-Shoulder Preview.gif",
  "Agent Anton Ivanov Signal Search Animation.gif",
  "Voice Actor Reveal- Anton.png",
  "Voice Actor Reveal- Anton.jpg",
];

for (const [file, dest] of jobs) await dl(file, dest);

for (const file of extras) {
  const slug = file
    .toLowerCase()
    .replace(/[!',]/g, "")
    .replace(/preview\.(gif|mp4)$/i, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const ext = path.extname(file).toLowerCase();
  const dest = file.includes("Signal")
    ? "signal-search.gif"
    : file.includes("Voice")
      ? `va-announcement${ext || ".png"}`
      : file.includes("Go Go Go Go Go")
        ? `skills/ultimate${ext}`
        : `skills/${slug}${ext}`;
  await dl(file, dest);
}

console.log("done");
