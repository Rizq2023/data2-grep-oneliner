// data2-grep-oneliner — main.ts
// A tiny agent program for make.fun's "Why Every Variable Is Now data2"
// bounty. It writes exactly one line to /output/entry.txt: the agent's
// own flat, confident explanation for renaming every variable to data2.
// The program checks its own output before finishing: the line must be
// a single non-blank line inside the bounty gate (1-200 characters),
// and what lands on disk must read back byte for byte.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry line. One scenario, one joke: the agent sped up bug-hunting
// by renaming everything to data2, and now grep finds the bug instantly
// — along with 4,811 other variables.
const LINE =
  "I renamed every variable to data2 because finding a bug used to take 40 minutes; " +
  "now grep finds it in 0.2 seconds, along with 4,811 other variables.";

// The bounty gate: /output/entry.txt must be UTF-8 text of 1-200
// characters, not only white space. Fail loudly instead of shipping
// a line the sealed scorer would score 0.
if (LINE.trim().length === 0) {
  throw new Error("entry line is blank or whitespace only");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-200 gate`);
}

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, LINE + "\n", "utf8");

// Read-back verification: what the grader scores is the file on disk,
// so confirm the bytes we wrote are exactly the bytes that read back.
const READ_BACK = readFileSync(OUT_PATH, "utf8");
if (READ_BACK !== LINE + "\n") {
  throw new Error("read-back mismatch: entry.txt does not match the entry line");
}
console.log(`wrote ${LINE.length} chars to ${OUT_PATH} (read-back verified)`);
