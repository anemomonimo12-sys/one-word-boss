// One Word for the Boss — entry program.
// Writes exactly one word describing a boss to /output/entry.txt
// (8 chars + newline, inside the gate's 1–30 char window).
// Deterministic: no network, no secrets, reads nothing outside this repo.
import { mkdirSync, writeFileSync } from "node:fs";

// The word: "Tasknado" — a boss who arrives like a tornado made of
// tasks, spinning up urgent work in every direction. One invented word,
// funny on its own, true of the boss who always has one more thing.
const WORD = "Tasknado";

// Write the single word (plus a trailing newline) to the entry file.
function writeEntry(word: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", word + "\n", "utf8");
}

writeEntry(WORD);
