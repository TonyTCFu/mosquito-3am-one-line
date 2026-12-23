import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 100;

// Final: fan-swing surf premise (this night only), exact time + 8-second
// swing as receipts, bookshelf place, left-ankle bite, short twist ending.
const ENTRY =
  "3:07, rode the fan's 8-second swing off the bookshelf, bit your left ankle. Surf's up.";

function check(text: string): number {
  const length = [...text].length;
  if (length === 0) throw new Error("entry is empty");
  if (length > LIMIT) throw new Error(`entry is ${length} chars, limit ${LIMIT}`);
  if (/[\r\n]/.test(text)) throw new Error("entry must be one line");
  if (text.trim() !== text) throw new Error("entry has edge whitespace");
  return length;
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || join(here, "output");
const length = check(ENTRY);
await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`entry.txt written: ${length}/${LIMIT} characters`);
