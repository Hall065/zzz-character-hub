import fs from "node:fs";
import path from "node:path";

const API = "https://zenless-zone-zero.fandom.com/api.php";
const UA = "ZZZCharacterHub/0.1";

async function api(params) {
  const u = new URL(API);
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, String(v));
  const r = await fetch(u, { headers: { "User-Agent": UA } });
  return r.json();
}

const titles = [
  "Anton Ivanov",
  "Anton Ivanov/Combat",
  "Anton Ivanov/Lore",
  "Anton Ivanov/Voice-Overs",
  "Anton Ivanov/Media",
];

for (const title of titles) {
  const data = await api({
    action: "query",
    prop: "revisions",
    rvprop: "content",
    rvslots: "main",
    format: "json",
    titles: title,
  });
  const page = Object.values(data.query.pages)[0];
  const text = page.revisions?.[0]?.slots?.main?.["*"] || "";
  const out = path.join("tmp-anton", title.replace(/\//g, "_") + ".txt");
  fs.mkdirSync("tmp-anton", { recursive: true });
  fs.writeFileSync(out, text);
  console.log(title, "missing?", Boolean(page.missing), "len", text.length);
}
