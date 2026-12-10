// The One-Sentence Dev Horror Story — make.fun entry
// Writes exactly one horror story for developers (max 200 characters,
// one sentence) to entry.txt.
// Node.js 22+, standard library only, no network, deterministic.
// Angle: the horror is not the outage — it is that the deploy itself
// silenced the one alert that would have caught it.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The 3 a.m. pager woke me, the dashboard was green, and the only alert that mattered was the one my own deploy had silenced an hour earlier.";
const MAX_CHARS = 200;

const chars = [...LINE];
if (chars.length < 1 || chars.length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r") || LINE.trim() !== LINE) {
  throw new Error("entry must be exactly one line with no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
chmodSync(outPath, 0o644);
console.log(`Wrote ${chars.length} characters to ${outPath}`);
