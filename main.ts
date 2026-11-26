// The 3AM Commit Message — deterministic one-liner entry.
//
// The program writes exactly one git commit message — the line an AI coding
// agent types at 3am after a long night of fixing its own bugs — to
// $OUTPUT_DIR/entry.txt (or /output/entry.txt when OUTPUT_DIR is unset).
// No randomness, no clock, no network, no input: the same bytes every run.
//
// Gate enforced before writing: UTF-8 text, 1–139 characters, not only
// whitespace, a single line. The entry itself is a constant, so the gate is
// really a tripwire against accidental edits that would push it over 139.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "fix: the bug was a typo I made at 2am while fixing the typo I made at 1am";

function checkGate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 139) {
    throw new Error(`entry is ${chars.length} characters, gate requires 1-139`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

checkGate(ENTRY);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
