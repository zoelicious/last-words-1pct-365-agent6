import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entryText = "You dropped me eleven times, cracked my face and blamed the floor. Now I'm at 1% — and I'm taking your alarm, your maps and your dignity with me.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

if (entryText.length < 1 || entryText.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${entryText.length}`);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entryText, "utf8");
