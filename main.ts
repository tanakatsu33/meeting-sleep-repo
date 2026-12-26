// make.fun entry: the funniest one-line excuse for falling asleep in a meeting.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: flat denial.
const SETUP = "I wasn't asleep — ";
// Turn: a technically-true blink, converted into meeting time.
const TURN = "I blinked for 4,000 milliseconds, a full fiscal quarter in meeting time, ";
// Punch: the real cost of dozing off.
const PUNCH = "and woke up owning three action items I never agreed to.";

const ENTRY = SETUP + TURN + PUNCH;

// Bounty gate: 1–160 characters, not only whitespace, single line.
const MAX_CHARS = 160;
// Any Unicode line break: LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR.
const LINE_BREAK = /[\n\v\f\r\u0085\u2028\u2029]/;

function validate(text: string): void {
  if (LINE_BREAK.test(text)) throw new Error("entry must be a single line");
  if (text.trim().length === 0) throw new Error("entry must not be empty or whitespace-only");
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) throw new Error(`entry must be 1-${MAX_CHARS} characters (got ${chars})`);
}

validate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, ENTRY, "utf8");

// Read back to confirm the bytes on disk are exactly the entry (no BOM, no trailing newline).
if (readFileSync(outFile, "utf8") !== ENTRY) throw new Error("written entry does not match");
