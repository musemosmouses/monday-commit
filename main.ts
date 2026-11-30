// Entry program for "The Monday Morning Commit Message".
// It emits exactly one commit-voiced sentence into entry.txt.
// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Build the single commit-voiced sentence the judge will read.
// Kept as one fixed string so every run is byte-identical.
// The sealed gate wants 1-200 UTF-8 chars; this sentence is 105.
function buildEntry(): string {
  return (
    "fix: prod died Monday because the on-call muted the alerts, " +
    "dreamed the fix, and woke up sure it was done"
  );
}

const ENTRY = buildEntry();

// Refuse to emit anything the gate would reject outright.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} chars, gate wants 1-200`);
}

// The grader exports MAKEFUN_OUTPUT_DIR; a bare local run uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
// No trailing newline: the file must hold exactly the entry, nothing else.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
