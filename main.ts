// One Word for the Boss — entry program.
// Writes exactly one word describing a boss to /output/entry.txt.
// Deterministic: no network, no secrets, reads nothing outside this repo.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Tasknado";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD + "\n", "utf8");
