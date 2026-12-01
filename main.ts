import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Standup Alibi Sprint (u-lively-coyote-81-standup-alibi-sprint-7a5a6101).
// One sentence, at most 180 characters: the funniest excuse for missing the
// morning standup. Judge weighs, in order: a real standup excuse, an
// unexpected twist that still sounds like something a person would say, a
// payoff that lands in one breath, a specific concrete detail, fresh wording
// that reads well out loud.
//
// The line carries all five: it is unmistakably an excuse for missing
// standup; the twist (the brain already counted a dreamed update as done)
// turns where the reader cannot see it coming; the payoff ("sleep through
// the real one") arrives on the last words; "blockers and all" is the
// concrete standup detail; and the dreamed-meeting angle is fresh next to
// the usual alarm/traffic/sick clichés.
const ENTRY =
  "I dreamed I gave my standup update last night, blockers and all, so my brain checked it off and let me sleep through the real one.";

const length = [...ENTRY].length;
if (length < 1 || length > 180 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${length} characters, outside the 1-180 gate`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (
  !ENTRY.endsWith(".") ||
  ENTRY.slice(0, -1).includes(".") ||
  ENTRY.includes("!") ||
  ENTRY.includes("?")
) {
  throw new Error("entry must be a single sentence ending with a period");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${length} characters)`);
