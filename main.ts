// Sincerely Not Sorry: A Housecat's One-Line Apology
// Writes one single sentence — the housecat's shameless apology for
// knocking a full cup of coffee onto a keyboard — to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace. No trailing
// newline, so the byte count stays minimal (the tie-break is size).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "I regret nothing: your coffee was trespassing on my warm keyboard, and my paw merely enforced the law.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const chars = [...TEXT].length;
if (chars < 1 || chars > 200 || TEXT.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
// The judge's first criterion is one single sentence: refuse anything
// with a newline or a second sentence-ending mark before the final stop.
if (TEXT.includes("\n") || TEXT.slice(0, -1).includes(".")) {
  throw new Error("entry must be exactly one sentence");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
