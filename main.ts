import { mkdirSync, writeFileSync } from "node:fs";

// One rejected Olympic sport: speed napping. Sounds like a real broadcast
// event until the last few words — the gold medalist gets woken up by
// their own snoring.
const LINE =
  "Speed napping: athletes race to fall asleep first, and the gold goes to whoever is woken up by their own snoring.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
