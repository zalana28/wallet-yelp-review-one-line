// One Star: A Wallet Reviews Its Owner
// Entry for the make.fun bounty: a tired wallet's one-line Yelp review
// of the human who keeps opening it. At most 199 characters, one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "★☆☆☆☆ Owner taps me at 2:14 a.m. for limited-edition sneakers, still pays for a gym he last visited in March, and calls $0.37 in round-ups 'my savings plan.' Would not be opened again.";

// --- Validation: the brief is one line, at most 199 characters. ---
const MAX_CHARS = 199;

if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (LINE.length > MAX_CHARS) {
  throw new Error(`entry is ${LINE.length} chars, limit is ${MAX_CHARS}`);
}
if (!LINE.startsWith("★")) {
  throw new Error("entry must open with its star rating");
}
// Second pass: a Yelp rating is exactly five glyphs, and a review
// worth reading has clean spacing and a full stop at the end.
const rating = LINE.slice(0, 5);
if (!/^[★☆]{5}$/.test(rating)) {
  throw new Error(`star rating must be five glyphs, got "${rating}"`);
}
if (LINE.includes("  ")) {
  throw new Error("entry must not contain double spaces");
}
if (!LINE.endsWith(".")) {
  throw new Error("entry must end with a full stop");
}
const words = LINE.split(/\s+/).filter(Boolean);
if (words.length < 10) {
  throw new Error("entry is too thin to be a review");
}

// --- Output: $OUTPUT_DIR/entry.txt, defaulting to /output. ---
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

console.log(`wrote ${LINE.length} chars, ${words.length} words -> ${outPath}`);
