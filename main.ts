// Friday 5 PM production hotfix: the deploy that broke checkout, reverted.
// Sharpest form: what broke, that it is fixed, in the fewest hard words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Revert the Friday 5 PM deploy; checkout is back";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
