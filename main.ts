// The Best Meal You Ever Had — one sentence, written to /output/entry.txt.
// Node 22, standard library only. Deterministic: the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My grandmother's rendang in Padang, eaten with my fingers straight off the banana leaf, the coconut gravy dark and sticky at the edges, while she pretended not to notice me reaching for thirds.";

function main(): void {
  // The gate accepts UTF-8 text of 1 to 200 characters; fail loudly rather
  // than write an entry that would be refused before it reaches the judge.
  if (LINE.length < 1 || LINE.length > 200) {
    throw new Error(`entry line is ${LINE.length} characters, outside 1-200`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
