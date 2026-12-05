// One Line to Your Past Self Before That Trade
// Writes the single warning line to /output/entry.txt.
//
// The line: a concrete future price attached to a specific entry — the kind
// of warning that would actually stop the trade, not generic advice.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Don't buy that coin at $61,000 — in three weeks you'll be staring at $48,000 wondering why you needed to own the top so badly.";

// The gate: 1-280 UTF-8 characters, not only whitespace, one line.
const byteLength = Buffer.byteLength(LINE, "utf8");
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-280 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Round-trip check: what landed on disk must be byte-identical to the line.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("round-trip mismatch: entry.txt differs from the line");
}
if (Buffer.byteLength(written, "utf8") !== byteLength) {
  throw new Error("round-trip mismatch: byte length changed");
}
