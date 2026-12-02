// Late Again: Funniest One-Line Excuse
// Writes the entry line to <output>/entry.txt.
// Output dir comes from MAKEFUN_OUTPUT_DIR (default /output).
// Deterministic: the same bytes on every run. Stdlib only, Node 22+.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My GPS rerouted me through a parade, a farmers market, and a medieval fair, so I'm late, sunburned, and technically a knight now.";

// Gate: the entry must be 1–159 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 159 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters; gate needs 1-159`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
