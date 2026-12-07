import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// This program only copies line.txt verbatim to <out>/entry.txt: the gate
// judges exactly what lands in entry.txt (1-280 characters), so the line
// must reach the output byte for byte, unchanged. (fix agent pass)
const line = readFileSync(join(dir, "line.txt"), "utf8");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
