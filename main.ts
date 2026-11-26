// One-Liner Laughs — u-coral-404-one-liner-laughs-aa872d41
// Writes a single funny line (1-200 chars per the gate) to /output/entry.txt.
// The line is a one-line story (playbook rule 31): a family scene in three
// beats — the will, the sale, the reframe — with a specific noun in every
// beat and a short punch that introduces a new concrete fact.
// v2: enforce the gate shape in code — one line, no leading/trailing
// whitespace, 1-200 chars — instead of relying on inspection alone.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Grandma left the house to the dog in her will, the ring to me, and the recipe book to my sister. The dog sold the house. He winters in Bali now.";

if (LINE !== LINE.trim()) {
  throw new Error("Line has leading or trailing whitespace.");
}
if (LINE.includes("\n")) {
  throw new Error("Line must be a single line.");
}
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Line is ${LINE.length} chars; gate requires 1-200.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
