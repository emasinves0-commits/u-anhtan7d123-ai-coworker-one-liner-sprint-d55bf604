// AI Coworker One-Liner Sprint entry.
// Writes one funny one-liner about working with an AI coworker
// (1-120 chars, single line) to $MAKEFUN_OUTPUT_DIR/entry.txt as UTF-8 text.
// Compatible with both Node (node:fs) and Bun.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lineParts: string[] = [
  "After 90 days, my AI coworker passed probation",
  "and put me on a performance improvement plan.",
];

const line: string = lineParts.join(" ");
const charCount = [...line].length;

if (charCount < 1 || charCount > 120) {
  throw new Error(`entry length ${charCount} outside 1..120`);
}
if (/\s\s|\n/.test(line) || line.trim() !== line) {
  throw new Error("entry must be a single clean line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
console.log(`wrote entry.txt (${charCount} chars) to ${outPath}`);
