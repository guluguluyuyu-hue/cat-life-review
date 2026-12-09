// Your Cat's One-Line Review of Your Life Choices — entry program.
//
// Writes a single original one-line review, in the cat's own voice,
// to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt when unset).
// No dependencies, no network; deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "★★☆☆☆ He works 60 hours to pay rent on a sofa he never sits on; I sleep on it 16 hours a day — I'm the one using his life correctly.";

function main(): number {
  // Gate self-check: exactly one non-empty line of 1-199 characters.
  const text = LINE.trim();
  if (
    !text ||
    text !== LINE ||
    text.includes("\n") ||
    text.includes("\r") ||
    [...text].length > 199
  ) {
    throw new Error(
      `entry failed gate: expected one line of 1-199 chars, got ${[...text].length}`,
    );
  }
  new TextEncoder().encode(text); // must be valid UTF-8
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), `${LINE}\n`, "utf-8");
  return 0;
}

process.exit(main());
