import fs from "node:fs";
import path from "node:path";

const API = "https://zenless-zone-zero.fandom.com/api.php";
const UA = "ZZZCharacterHub/0.1";
const out = path.join(process.cwd(), "public", "agents", "ben");

async function api(params) {
  const u = new URL(API);
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, String(v));
  const r = await fetch(u, { headers: { "User-Agent": UA } });
  return r.json();
}

async function dl(fileTitle, destRel) {
  const dest = path.join(out, destRel);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 1000) {
    console.log("skip", destRel);
    return;
  }
  const title = fileTitle.startsWith("File:") ? fileTitle : `File:${fileTitle}`;
  const data = await api({
    action: "query",
    titles: title,
    prop: "imageinfo",
    iiprop: "url",
    format: "json",
  });
  const url = Object.values(data.query.pages)[0].imageinfo?.[0]?.url;
  if (!url) {
    console.log("NO", fileTitle);
    return;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(
    dest,
    Buffer.from(await (await fetch(url, { headers: { "User-Agent": UA } })).arrayBuffer()),
  );
  console.log("↓", destRel, (fs.statSync(dest).size / 1024).toFixed(0) + "KB");
}

fs.mkdirSync("tmp-ben", { recursive: true });
for (const title of ["Ben Bigger", "Ben Bigger/Lore"]) {
  const data = await api({
    action: "query",
    prop: "revisions",
    rvprop: "content",
    rvslots: "main",
    format: "json",
    titles: title,
  });
  const text =
    Object.values(data.query.pages)[0].revisions?.[0]?.slots?.main?.["*"] || "";
  fs.writeFileSync(
    path.join("tmp-ben", title.replace(/\//g, "_") + ".txt"),
    text,
  );
  console.log(title, text.length);
}

const jobs = [
  ["Debt Reconciliation Preview.gif", "skills/debt-reconciliation.gif"],
  ["Missing Invoice Preview.gif", "skills/missing-invoice.gif"],
  ["Incoming Expense Preview.gif", "skills/incoming-expense.gif"],
  ["Accounts Settled Preview.gif", "skills/accounts-settled.gif"],
  ["Fiscal Fist Preview.gif", "skills/fiscal-fist.gif"],
  ["Cashflow Counter Preview.gif", "skills/cashflow-counter.gif"],
  ["Signed and Sealed Preview.gif", "skills/signed-and-sealed.gif"],
  ["Complete Payback Preview.gif", "skills/complete-payback.gif"],
  ["Don't Break Contract Preview.gif", "skills/dont-break-contract.gif"],
  ["Risk Allocation Preview.gif", "skills/risk-allocation.gif"],
  ["Joint Account Preview.gif", "skills/joint-account.gif"],
];

for (const [file, dest] of jobs) await dl(file, dest);

for (const q of [
  "Cashflow Counter Preview",
  "Fiscal Fist Preview",
  "Debt Reconciliation Preview",
  "Complete Payback Preview",
  "Signed and Sealed Preview",
]) {
  const data = await api({
    action: "query",
    list: "search",
    srsearch: q,
    srnamespace: "6",
    srlimit: "6",
    format: "json",
  });
  console.log("===", q);
  for (const s of data.query.search || []) console.log(" ", s.title);
}

console.log("done");
