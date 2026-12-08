import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const LINE =
  "$57.35 - SOL down 17% in 7 days, $58.68 low tested twice with no bounce, next leg breaks $58.60 support.";

const chars = Array.from(LINE);
if (chars.length < 1 || chars.length > 180) {
  throw new Error("prediction line outside the 1-180 character gate");
}
if (LINE.trim().length === 0) {
  throw new Error("prediction line is empty or whitespace only");
}
for (const c of chars) {
  const n = c.codePointAt(0) as number;
  if ((n < 32 && n !== 10) || n === 127) {
    throw new Error("prediction line contains a control character");
  }
}

const rawOut = process.env.MAKEFUN_OUTPUT_DIR ? process.env.MAKEFUN_OUTPUT_DIR : "/output";
const outDir = isAbsolute(rawOut) ? rawOut : resolve(process.cwd(), rawOut);
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("written entry.txt does not match the prediction line byte for byte");
}
console.log(LINE);
