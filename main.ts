// A one-line text from a houseplant left unwatered for a week.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Day 7 without water: I've started telling the cactus your secrets, and frankly, it's thriving on them.";

if (line.length === 0 || line.length > 160) {
  throw new Error("line must be 1 to 160 characters");
}

const destination = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${line}\n`, "utf8");
console.log(line);
