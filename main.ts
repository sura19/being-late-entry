// One-line excuse for being late: writes the entry line to entry.txt.
// Final line chosen after a field sweep and two-way mock-judging: the
// grandmother angle was absent from the field (no toddler/cat/keys/shoe
// formula), the panic of a context-free "call me" text is instantly
// believable, and the specific lentil-soup ruling lands as the warm,
// unexpected detail at the end of the line.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late — Grandma texted 'call me' with no context. I braced for disaster; she needed a ruling on lentil soup.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", excuse + "\n", "utf8");
