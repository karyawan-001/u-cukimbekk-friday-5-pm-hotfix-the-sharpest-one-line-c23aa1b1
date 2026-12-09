// Friday 5 PM Hotfix — a tiny program that writes one commit line.
//
// The scenario: it is Friday, 5 PM, the last deploy of the week just broke
// production, and someone has to land a fix before the weekend starts.
// A good hotfix subject says what broke, says it is fixed, and stops
// talking. This program assembles exactly that kind of line and writes it
// to the output file the grader reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The grader hands the program its output directory through the
// environment; when run by hand it falls back to a local folder.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// Pieces of the hotfix line, kept separate so each part of the story is
// easy to read: what the fix does, what it restores, and what it saves.
const ACTION = "revert the 5 PM deploy";
const RESULT = "prod is back";
const PAYOFF = "weekend saved";

// Join the pieces into one commit subject. The "hotfix:" prefix marks the
// line as a production fix, and commas separate the three beats without
// wasting words on filler.
const line = `hotfix: ${ACTION}, ${RESULT}, ${PAYOFF}`;

// The gate only accepts a single line of 1 to 100 characters, so check
// that before writing anything.
if (line.length < 1 || line.length > 100) {
  throw new Error(`entry is ${line.length} characters, must be 1-100`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, line, "utf8");
console.log(`wrote ${line.length} characters to ${OUT_FILE}`);
console.log(line);
