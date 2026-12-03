// The Worst Excuse for Replying k to a Three-Paragraph Message.
// Writes one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// The line is one voice, one concrete scene, twist in the final clause:
// three paragraphs read like terms and conditions, and the "k" is the
// accept button pressed at the bottom. No clock, no randomness, no I/O
// beyond the single output file, so two runs are byte-identical.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I read your three paragraphs the way I read terms and conditions: scrolled straight to the end and hit accept with one letter, k.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
