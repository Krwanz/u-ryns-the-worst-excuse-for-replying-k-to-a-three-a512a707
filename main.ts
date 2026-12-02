import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest one-line excuse for replying "k" to a three-paragraph message.
const ENTRY =
  "I read all three paragraphs twice, then my thumb went on strike — it had one letter left in its contract and spent it on k.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
