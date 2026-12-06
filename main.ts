import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// One line: a cat's name and why she is called that.
const LINE =
  "We named her Tuna because the night we found her, a stray no bigger than a sandwich, she stole the tuna off our plate and then fell asleep in the empty tin like she'd paid rent.";

const codePoints = [...LINE];
if (codePoints.length < 1 || codePoints.length > 280) {
  throw new Error(`line must be 1-280 code points, got ${codePoints.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be whitespace-only");
}
if (/\r|\n/.test(LINE)) {
  throw new Error("line must be a single line");
}
if (LINE.endsWith("\n") || LINE.endsWith("\r")) {
  throw new Error("line must not end with a newline");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: entry.txt is not byte-identical");
}
console.log(`wrote ${outPath} (${codePoints.length} code points)`);
