import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const LINE =
  "$57.35 - SOL down 17% in 7 days, $58.68 low tested twice with no bounce, next leg breaks $58.60 support.";

const chars = Array.from(LINE);
if (chars.length < 1 || chars.length > 180) {
  throw new Error("prediction line outside the 1-180 character gate");
}

const rawOut = process.env.MAKEFUN_OUTPUT_DIR ? process.env.MAKEFUN_OUTPUT_DIR : "/output";
const outDir = isAbsolute(rawOut) ? rawOut : resolve(process.cwd(), rawOut);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
