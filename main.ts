// Late-for-work excuse one-liner: writes the entry line to /output/entry.txt.
// Revised: line verified against the kit gate (UTF-8, 97 chars, within the 1-120 cap).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My smart fridge locked me out for eating pizza at 2am. It said I needed to reflect on my choices.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
