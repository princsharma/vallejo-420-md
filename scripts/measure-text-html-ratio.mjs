import fs from "fs";
import path from "path";

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full, acc);
    else if (entry.endsWith(".html")) acc.push(full);
  }
  return acc;
}

function measure(html) {
  const withoutScripts = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "");
  const text = withoutScripts
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const scriptBytes = html.length - withoutScripts.length;
  return {
    htmlBytes: html.length,
    textBytes: text.length,
    scriptBytes,
    pct: (100 * text.length) / html.length,
  };
}

const root = ".next/server/app";
if (!fs.existsSync(root)) {
  console.error("Run npm run build first");
  process.exit(1);
}

const rows = [];
for (const file of walk(root)) {
  if (file.includes("_not-found")) continue;
  const html = fs.readFileSync(file, "utf8");
  const m = measure(html);
  const label = file
    .replace(/\\/g, "/")
    .replace(/^\.next\/server\/app\//, "")
    .replace(/\/index\.html$/, "/")
    .replace(/\.html$/, "");
  rows.push({ label, ...m });
}

rows.sort((a, b) => a.pct - b.pct);
console.log("Lowest text/HTML ratio (Semrush-style, scripts still in total HTML):");
for (const r of rows.slice(0, 15)) {
  console.log(
    `${r.pct.toFixed(1)}% text=${r.textBytes} scripts=${r.scriptBytes} total=${r.htmlBytes} | ${r.label}`,
  );
}

const withScriptsExcluded = rows.map((r) => {
  const base = r.htmlBytes - r.scriptBytes;
  return { ...r, pctNoScript: base > 0 ? (100 * r.textBytes) / base : 0 };
});
withScriptsExcluded.sort((a, b) => a.pctNoScript - b.pctNoScript);
console.log("\nRatio excluding script tag bytes from denominator:");
for (const r of withScriptsExcluded.slice(0, 10)) {
  console.log(`${r.pctNoScript.toFixed(1)}% | ${r.label}`);
}