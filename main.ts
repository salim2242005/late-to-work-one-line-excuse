// One-line excuse for being late to work (at most 160 characters).
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "My 6:30 alarm did go off — my cat treated it as her breakfast bell, sat on my face, and I legally became furniture until she finished.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
