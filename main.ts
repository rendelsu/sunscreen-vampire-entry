import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
const text = "One coat at dusk, and sunrise becomes a view instead of a funeral — SPF 100, garlic-free.";

mkdirSync(outDir, { recursive: true, mode: 0o755 });
writeFileSync(outFile, text + "\n", "utf8");
chmodSync(outFile, 0o644);
