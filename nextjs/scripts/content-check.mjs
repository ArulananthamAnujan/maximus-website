#!/usr/bin/env node
/**
 * Pre-launch content check.
 *
 * Reports, by scanning the source:
 *   1. every figure still marked `verified: false` — a fee, ranking, proof of
 *      funds or processing time that nobody has checked against its official
 *      source yet (plan, p.8);
 *   2. every row still marked `placeholder: true` — offices, success stories,
 *      media coverage and press releases shipped as samples;
 *   3. title tags outside 50–60 characters and meta descriptions outside
 *      140–155 characters (plan, p.12);
 *   4. duplicate titles or descriptions across pages.
 *
 * Run it before every publish:  npm run content:check
 */

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();
const BRAND_SUFFIX = " | Maximus Education";

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry === ".next" || entry.startsWith(".")) continue;
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if (/\.(ts|tsx)$/.test(entry) && entry !== "manifest.ts") out.push(full);
  }
  return out;
}

const files = walk(ROOT);
let unverified = 0;
let placeholders = 0;
const unverifiedRows = [];
const placeholderRows = [];
const titleIssues = [];
const descIssues = [];
const seenTitles = new Map();
const seenDescs = new Map();

for (const file of files) {
  const rel = relative(ROOT, file);
  const src = readFileSync(file, "utf8");
  const lines = src.split("\n");

  lines.forEach((line, i) => {
    if (line.includes("verified: false")) {
      unverified++;
      const label = /label:\s*"([^"]+)"/.exec(line)?.[1] ?? "";
      const value = /value:\s*"([^"]+)"/.exec(line)?.[1] ?? "";
      const source = /source:\s*"([^"]+)"/.exec(line)?.[1] ?? "no source named";
      unverifiedRows.push({ rel, line: i + 1, label, value, source });
    }
    if (/placeholder:\s*true/.test(line)) {
      placeholders++;
      placeholderRows.push({ rel, line: i + 1 });
    }
  });

  // Title / description length, read from the TITLE and DESCRIPTION constants.
  const title = /const TITLE =\s*\n?\s*"([^"]+)"/.exec(src)?.[1]
    ?? /title:\s*"([^"]+)",\s*\n\s*description/.exec(src)?.[1];
  const desc = /const DESCRIPTION =\s*\n?\s*"([^"]+)"/.exec(src)?.[1]
    ?? /description:\s*\n?\s*"([^"]{80,})"/.exec(src)?.[1];

  if (title) {
    const full = title.length + BRAND_SUFFIX.length;
    // The 50-60 window is a search rule, so it does not apply to a title that
    // only ever appears on a noIndex page (the not-found states).
    const indexed = !/noIndex:\s*true/.test(src) || /buildMetadata\(\{[^}]*\}\);/.test(src);
    const notFoundOnly = /not found/i.test(title);
    if (!notFoundOnly && (full < 50 || full > 60)) titleIssues.push({ rel, full, title });
    if (seenTitles.has(title)) titleIssues.push({ rel, full, title, dup: seenTitles.get(title) });
    else seenTitles.set(title, rel);
  }
  if (desc) {
    if (desc.length < 140 || desc.length > 155) descIssues.push({ rel, len: desc.length, desc });
    if (seenDescs.has(desc)) descIssues.push({ rel, len: desc.length, desc, dup: seenDescs.get(desc) });
    else seenDescs.set(desc, rel);
  }
}

function heading(text) {
  console.log(`\n${text}\n${"-".repeat(text.length)}`);
}

heading(`1. Figures not yet verified against an official source (${unverified})`);
if (unverified === 0) console.log("None. Every figure has been checked.");
else {
  const bySource = new Map();
  for (const r of unverifiedRows) {
    if (!bySource.has(r.source)) bySource.set(r.source, []);
    bySource.get(r.source).push(r);
  }
  for (const [source, rows] of [...bySource].sort((a, b) => b[1].length - a[1].length)) {
    console.log(`\n  ${source}  (${rows.length})`);
    for (const r of rows.slice(0, 6)) {
      console.log(`    ${r.rel}:${r.line}  ${r.label || r.value.slice(0, 60)}`);
    }
    if (rows.length > 6) console.log(`    …and ${rows.length - 6} more`);
  }
}

heading(`2. Placeholder rows to replace before launch (${placeholders})`);
if (placeholders === 0) console.log("None.");
else {
  const byFile = new Map();
  for (const r of placeholderRows) byFile.set(r.rel, (byFile.get(r.rel) ?? 0) + 1);
  for (const [f, n] of byFile) console.log(`  ${f}  —  ${n} row${n === 1 ? "" : "s"}`);
}

heading(`3. Title tags outside 50–60 characters (${titleIssues.length})`);
if (!titleIssues.length) console.log("All titles are in range.");
for (const t of titleIssues) {
  if (t.dup) console.log(`  DUPLICATE  ${t.rel} matches ${t.dup}: "${t.title}"`);
  else console.log(`  ${String(t.full).padStart(3)} chars  ${t.rel}  "${t.title}${BRAND_SUFFIX}"`);
}

heading(`4. Meta descriptions outside 140–155 characters (${descIssues.length})`);
if (!descIssues.length) console.log("All descriptions are in range.");
for (const d of descIssues) {
  if (d.dup) console.log(`  DUPLICATE  ${d.rel} matches ${d.dup}`);
  else console.log(`  ${String(d.len).padStart(3)} chars  ${d.rel}`);
}

console.log(
  `\nSummary: ${unverified} unverified figures, ${placeholders} placeholder rows, ` +
    `${titleIssues.length} title issues, ${descIssues.length} description issues.\n`,
);

// Never fail the build — this is a checklist for the content team, not a gate.
process.exit(0);
