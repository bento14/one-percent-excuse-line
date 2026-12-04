// The One Percent Excuse — make.fun entry
// Writes a single one-line excuse, spoken by a laptop dying at 1% battery,
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR when set).
//
// Revision note (second pass): the first draft said the same thing in a
// longer, softer form ("I warned you I was at one percent..."). The revision
// cut the filler and landed on a sharper frame: 1% is not a warning, it is a
// resignation — "two weeks' notice" from a machine that has already decided
// to leave. The em dash holds the pivot; the period lands the joke. At 78
// characters it stays well inside the 200-char gate, and the assertion below
// guards that if the line is ever edited again.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I gave you one percent \u2014 that wasn't a warning, that was my two weeks' notice.";

// Fail loudly rather than silently submitting an over-long entry.
if ([...LINE].length > 200) {
  throw new Error(`Entry is ${[...LINE].length} chars, over the 200-char gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
