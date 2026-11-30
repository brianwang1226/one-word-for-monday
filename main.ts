// One Word for Monday — make.fun entry.
// One word to replace Monday. Ultra-short form (winner-study round 4):
// the entry IS the whole idea — one word that carries a specific
// feeling, no setup, nothing extra. "Kickoff" reads as a name, not a
// description or a mood; it is brisk, easy to say, memorable, and slides
// into any sentence where Monday goes ("See you on Kickoff").
// Deterministic, stdlib only, no network, no reads outside this file.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself: exactly one word. Counted with [...s].length —
// .length counts some symbols as 2 and can fail a 1-char gate.
const WORD = "Kickoff";

// Kit gate (competition.yaml): UTF-8 text, 1-20 characters, not only
// whitespace. Anything outside the gate fails here, loudly, before a
// single byte is written. No trailing newline is appended.
const chars = [...WORD];
const blank = WORD.trim() === "";
if (chars.length < 1 || chars.length > 20 || blank) {
  console.error(
    `entry rejected by local gate: ${chars.length} chars ` +
      `(must be 1-20 chars, non-blank).`,
  );
  process.exit(1);
}

// The brief wants exactly one word, not a phrase. The character gate
// alone would let "Kick off" through, so enforce it here: no whitespace
// inside the entry.
if (/\s/.test(WORD)) {
  console.error(
    `entry rejected by local gate: entry contains whitespace ` +
      `(must be exactly 1 word).`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, WORD, "utf8");

// Read back and compare byte for byte: a partial or empty write must fail
// loudly rather than hand the judge a truncated word.
const back = readFileSync(outPath, "utf8");
if (back !== WORD) {
  console.error(
    `entry mismatch after write: wrote ${JSON.stringify(WORD)} ` +
      `but read back ${JSON.stringify(back)}.`,
  );
  process.exit(1);
}

console.log(`wrote ${chars.length} characters to ${outPath} (verified)`);
