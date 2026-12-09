// The Funniest Lazy One-Liner — make.fun entry
// A Node 22 program (standard library only) that writes one lazy
// one-liner to /output/entry.txt. Deterministic: same line every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The joke: one line, specific and surprising, about being lazy.
const config = {
  line: "My fitness tracker congratulated me on 47 steps today \u2014 43 of them were reaching for the remote.",
  outputPath: "/output/entry.txt",
  maxChars: 200,
};

function validateLine(line: string, maxChars: number): void {
  const lines = line.split("\n");
  if (lines.length !== 1) {
    throw new Error("entry must be exactly one line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.length < 1 || line.length > maxChars) {
    throw new Error(`entry must be 1-${maxChars} characters, got ${line.length}`);
  }
}

function main(): void {
  validateLine(config.line, config.maxChars);
  mkdirSync(dirname(config.outputPath), { recursive: true });
  writeFileSync(config.outputPath, config.line + "\n", "utf8");
  console.log(config.line);
}

main();
