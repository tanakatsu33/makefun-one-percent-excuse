import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry is one line, built from three beats joined by single spaces.
const PARTS = [
  // Setup: the dying laptop's last act of service.
  "I spent my last 1% closing your 63 tabs one by one,",
  // Escalation: the butler image, already-abandoned house.
  "like a butler turning off lights in a house you already left.",
  // Kicker: the lost work, reframed as art.
  "The unsaved spreadsheet? I framed it. It is abstract now.",
] as const;
const ENTRY = PARTS.join(" ");

// Spec limit: at most 200 characters (counted as Unicode code points).
const MAX_CHARS = 200;

const outPath = process.env.MAKEFUN_OUTPUT_DIR
  ? process.env.MAKEFUN_OUTPUT_DIR + "/entry.txt"
  : "/output/entry.txt";

if (ENTRY.trim().length === 0) {
  throw new Error("entry text is empty or whitespace-only");
}
const charCount = [...ENTRY].length;
if (charCount > MAX_CHARS) {
  throw new Error(`entry text is ${charCount} characters; limit is ${MAX_CHARS}`);
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry text must not have leading or trailing whitespace");
}
if (/[\r\n\u2028\u2029]/.test(ENTRY)) {
  throw new Error("entry text must be a single line");
}

// Write exactly the entry: no trailing newline.
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
