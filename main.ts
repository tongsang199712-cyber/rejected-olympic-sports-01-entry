import { mkdirSync, writeFileSync } from "node:fs";

// One rejected Olympic sport: speed napping. Sounds like a real broadcast
// event until the last few words — the gold medalist gets woken up by
// their own snoring.
const LINE =
  "Speed napping: athletes race to fall asleep first, and the gold goes to whoever is woken up by their own snoring.";

// The gate only accepts 1–200 characters, so refuse to write anything
// outside it rather than submit an invalid line.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
