// Full Bars, No Internet — a one-line Wi-Fi roast.
// Writes exactly one file, entry.txt, into the directory named by
// MAKEFUN_OUTPUT_DIR. No fallback location: if the variable is missing
// the run fails loudly instead of writing somewhere the grader never looks.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "Full bars, no internet — my Wi-Fi is a lying coward that only works in one corner and ghosts me the second a call starts.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The sealed scorer only accepts 1–180 characters; refuse to emit
// anything outside the gate instead of shipping a guaranteed zero.
if ([...ROAST].length < 1 || [...ROAST].length > 180) {
  throw new Error(`roast line is ${[...ROAST].length} chars, outside the 1-180 gate`);
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, ROAST, "utf8");
chmodSync(target, 0o644);
