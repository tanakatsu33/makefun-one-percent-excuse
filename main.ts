import { mkdirSync, writeFileSync } from "node:fs";

// The One Percent Excuse: a dying laptop explains itself, butler-style.
// Setup: the excuse, and how the last of the battery was spent.
const SETUP = "I spent my last 1% closing your 63 tabs one by one, ";
// Escalation: the image that turns a dead battery into quiet devotion.
const ESCALATION = "like a butler turning off lights in a house you already left. ";
// Kicker: the lost work, reframed as art.
const KICKER = "The unsaved spreadsheet? I framed it. It is abstract now.";

const ENTRY = SETUP + ESCALATION + KICKER;

const MAX_CHARS = 200;

/** Spec guards: one non-empty line of at most 200 characters. */
function validate(text: string): void {
  const chars = [...text].length; // count code points, not UTF-16 units
  if (chars === 0 || text.trim().length === 0) throw new Error("entry is empty");
  if (chars > MAX_CHARS) throw new Error(`entry too long: ${chars} > ${MAX_CHARS}`);
  if (/[\r\n\u0085\u2028\u2029]/.test(text)) throw new Error("entry must be a single line");
}

validate(ENTRY);

// Spec: an unset or empty MAKEFUN_OUTPUT_DIR falls back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ? process.env.MAKEFUN_OUTPUT_DIR : "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY); // no trailing newline
