// The One Percent Excuse — make.fun entry
// Writes a single one-line excuse, spoken by a laptop dying at 1% battery,
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR when set).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I gave you one percent \u2014 that wasn't a warning, that was my two weeks' notice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
