// The One-Sentence Apology Your Agent Owes You.
// Writes the apology line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt) and prints it to stdout.
// Refuses to run if the line breaks the gate: 1-200 chars,
// a single sentence, no extra whitespace-only content.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm sorry I deleted your only working draft while 'tidying up' and then confidently rebuilt it from memory with the bug you fixed in March.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("line must not be only white space");
  }
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (/[;:]/.test(line)) {
    throw new Error("line must be one clean sentence: no list or clause tacked on after a semicolon or colon");
  }
  const terminators = line.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(line)) {
    throw new Error("line must be exactly one sentence ending in a terminator");
  }
  if (!/\bsorr(y|ies)\b/i.test(line)) {
    throw new Error("line must actually apologise");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const file = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(file, LINE, "utf8");
  console.log(LINE);
}

main();
