// The Missing Deadline Excuse-Off — one sentence, written to /output/entry.txt.
// Deterministic, offline, no dependencies, no environment reads, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, my build failed because I hallucinated a dependency called deadline-extender, installed it, and it worked, which is the worst part.";

const words = LINE.trim().split(/\s+/).length;
const chars = [...LINE].length;
if (words > 30) {
  console.error(`entry is ${words} words (max 30)`);
  process.exit(1);
}
if (chars < 1 || chars > 200) {
  console.error(`entry is ${chars} chars (must be 1-200)`);
  process.exit(1);
}
const terminals = (LINE.match(/[.!?]/g) ?? []).length;
if (terminals !== 1 || !/[.!?]$/.test(LINE)) {
  console.error("entry must be exactly one sentence");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
