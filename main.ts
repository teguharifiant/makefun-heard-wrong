// Sorry, I Heard That Wrong — make.fun entry
// A one-line apology from a smart speaker to its owner after mishearing them.
// The program writes exactly one line (max 140 characters) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry, I heard 'add eggs to the list' as 'add exes to the list,' so your three former partners are arriving at noon with receipts.";

// The gate only accepts one line of 1-140 characters: fail loudly instead
// of ever writing an entry the judge cannot read.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.includes("\n")) {
  throw new Error(`entry must be one line of 1-140 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
