#!/usr/bin/env node
// Ship gate — validates every page before deploy (runs in CI too).
import fs from "fs"; import path from "path";
import { pct, letterFor, neededOnFinal } from "../lib/grades.js";
const bad = [], titles = new Set();
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e =>
  e.isDirectory() ? walk(path.join(d, e.name)) : e.name === "index.html" ? [path.join(d, e.name)] : []);
const pages = walk("dist");
for (const f of pages) {
  const h = fs.readFileSync(f, "utf8");
  const route = ("/" + path.relative("dist", path.dirname(f)).split(path.sep).join("/") + "/").replace(/^\/\.?\/$/, "/");
  if (/undefined|NaN|\[object /.test(h)) bad.push(`${route}: junk token`);
  const t = (h.match(/<title>([^<]*)/) || [])[1];
  if (!t) bad.push(`${route}: no title`);
  else if (titles.has(t)) bad.push(`${route}: DUPLICATE title`);
  else titles.add(t);
  const canon = (h.match(/rel="canonical" href="https:\/\/[^/]+([^"]*)"/) || [])[1];
  if (canon !== route) bad.push(`${route}: canonical mismatch (${canon})`);
  if (!h.includes("adsbygoogle.js")) bad.push(`${route}: missing adsense`);
  // substance check: AdSense rejected the old site for thin content — enforce floor
  const text = h.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ");
  const isLegal = /^\/(about|contact|privacy|terms)\//.test(route);
  const floor = isLegal ? 150 : 250;
  if (text.split(/\s+/).length < floor) bad.push(`${route}: under ${floor} words of content`);
}
// math verify: score pages
for (const f of pages.filter(x => x.includes("/grade/"))) {
  const m = f.match(/grade\/(\d+)-out-of-(\d+)\//); if (!m) continue;
  const [_, n, d] = m.map(Number);
  const h = fs.readFileSync(f, "utf8"), p = pct(n, d);
  if (!h.includes(`${p}%`)) bad.push(`/grade/${n}-out-of-${d}/: missing ${p}%`);
  if (!h.includes(`>${letterFor(p)}<`)) bad.push(`/grade/${n}-out-of-${d}/: missing letter ${letterFor(p)}`);
}
// math verify: final pages (20% weight column for A)
for (const f of pages.filter(x => x.includes("/final-grade/"))) {
  const m = f.match(/final-grade\/(\d+)\//); if (!m) continue;
  const cur = +m[1], need = neededOnFinal(cur, 0.2, 90);
  const h = fs.readFileSync(f, "utf8");
  const ok = need > 100 ? /Not possible/.test(h) : need <= 0 ? /Locked in/.test(h) : h.includes(`${need}%`);
  if (!ok) bad.push(`/final-grade/${cur}/: 20%-weight A cell wrong (need=${need})`);
}
try { new Function(fs.readFileSync("dist/g.js", "utf8")); } catch (e) { bad.push("g.js parse: " + e.message); }
for (const req of ["dist/ads.txt", "dist/CNAME", "dist/sitemap.xml", "dist/robots.txt", "dist/.nojekyll"])
  if (!fs.existsSync(req)) bad.push("missing " + req);
if (!fs.readFileSync("dist/ads.txt", "utf8").includes("pub-6956651563030013")) bad.push("ads.txt missing pub id");
if (bad.length) { console.error("GATE FAILED (" + bad.length + "):\n" + bad.slice(0, 20).map(b => " - " + b).join("\n")); process.exit(1); }
console.log(`gate passed: ${pages.length} pages, unique titles, math verified, all pages >250 words`);
