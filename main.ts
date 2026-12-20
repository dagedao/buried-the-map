// Buried the map: one shoe in the yard, one shoe in the dog, one text sent.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const dogText = join(repoRoot, "entry.txt");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(dogText, join(outDir, "entry.txt"));
console.log("text sent. the yard remains silent. walk anyway?");
