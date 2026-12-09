// SOL Tomorrow: The Sharpest One-Line Call
// Writes one sentence — an exact SOL/USD price call for tomorrow (Dec 10)
// plus the single catalyst behind it — to /output/entry.txt.
// Deterministic: no network, no environment input, same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "SOL closes Dec 10 at $66 as a softer-than-expected November CPI print forces perp shorts to cover into the $63.85 breakout after a 20% weekly washout.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only white space. Refuse to write an invalid entry.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-160 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
