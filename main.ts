// Funniest excuse for sleeping through your alarm.
// One fixed, hand-written line: specific, believable, and short enough
// to mutter while still half asleep.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, my cat sat on my face at 6:58 and legally I couldn't move until Her Majesty released me at nine.";

function validate(line: string): void {
  // Count Unicode code points, matching the 1-140 character gate,
  // rather than UTF-16 code units.
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`line must be 1-140 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line");
  }
}

validate(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
