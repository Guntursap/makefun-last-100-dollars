// What You'd Do With Your Last $100
// make.fun entry — writes the line to stdout and to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

// Gate: the scorer accepts 1-280 UTF-8 characters, one line, not only whitespace.
const LINE =
  "I'd buy rice, eggs, and cooking oil for a month, then spend the last $3 on coffee with the friend who'd lend me $100 back.";

const text = LINE.endsWith("\n") ? LINE : LINE + "\n";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
process.stdout.write(text);
// Entry is one line: no extra output, no setup, no explanation.
