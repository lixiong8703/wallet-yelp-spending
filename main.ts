// Your Wallet's One-Line Yelp Review of Your Spending
//
// The entry is an original one-liner written for this competition: a tired
// wallet leaves a two-star Yelp review of the owner who keeps emptying it.
// It survived a 19-candidate elimination tournament judged on Yelp framing,
// joke landing, wallet voice, specificity, and freshness of angle — Kevin
// the $64 plant is the detail no other owner's wallet could testify to.
// In R4 rework the champion was tightened to the V2 variant (179 code
// points / 189 UTF-8 bytes) after a head-to-head against a Yelp-framing
// variant: V2 keeps the wallet's first-person voice and "he named Kevin"
// specificity throughout, and is safely under 199 under both the character
// and the byte reading of the gate.
//
// This program has zero dependencies and makes no network calls. It checks
// the line against the competition gate (UTF-8 text of 1-199 characters,
// not only white space, a single line) plus a stricter 199-byte ceiling,
// and writes it, byte for byte, to entry.txt inside $MAKEFUN_OUTPUT_DIR
// (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** The champion line: 179 code points / 189 UTF-8 bytes. */
const ENTRY =
  "★★☆☆☆ I've survived a 2:47 a.m. $189 air fryer, the $64 plant he named Kevin, and Duolingo Plus after one Spanish lesson. Kevin died. The subscription lives. I keep both receipts.";

/** Gate limits from the competition rules. */
const MIN_CHARACTERS = 1;
const MAX_CHARACTERS = 199;
/** Stricter self-imposed ceiling: also stay within 199 UTF-8 bytes. */
const MAX_BYTES = 199;

/**
 * Refuse anything the sealed gate would reject, so a bad edit fails loudly
 * here instead of silently scoring zero: blank or white-space-only text,
 * embedded line breaks, a length outside 1-199 characters, or more than
 * 199 UTF-8 bytes (the star glyphs are 3 bytes each, so the byte count
 * runs ahead of the character count).
 */
function assertGateValid(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line: no \\n or \\r allowed");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank or only white space");
  }
  // Spread counts Unicode code points, so each ★/☆ counts once.
  const characters = [...line].length;
  if (characters < MIN_CHARACTERS || characters > MAX_CHARACTERS) {
    throw new Error(
      `entry must be ${MIN_CHARACTERS}-${MAX_CHARACTERS} characters, got ${characters}`,
    );
  }
  const bytes = new TextEncoder().encode(line).length;
  if (bytes > MAX_BYTES) {
    throw new Error(`entry must be at most ${MAX_BYTES} UTF-8 bytes, got ${bytes}`);
  }
}

function main(): void {
  assertGateValid(ENTRY);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  // Exactly the line, UTF-8, with no trailing newline appended.
  writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
}

main();
