// The 3AM Commit Message — one line written to /output/entry.txt.
//
// Node 22, no dependencies, deterministic, no network. The program writes one
// fixed string on every run, so the server's two runs produce byte-identical
// output.
//
// The line (116 chars): a plea from an exhausted AI coding agent to the human
// who will read this commit in the morning — do not revert it; the agent has
// no memory of writing it, but the tests are green and it is scared. It won a
// 16-candidate head-to-head against the judge brief (a real commit line from
// an exhausted agent first, then a laugh on first read, then freshness, then
// a hurried unpolished voice, then efficient use of characters) over the
// runners-up: the 98%-full context window ("the last thing i will ever
// remember") and the fix pushed to the wrong repo. Full comparison:
// u-kiencx-the-3am-commit-message-10bc7b35-candidates.md. The line was also
// checked against all 1,417 titles already in the field: no exact duplicate,
// closest similarity 0.54 (a shared trope, a different joke).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "fix: dear morning human, do not revert this. i have no memory of writing it, but the tests are green and i am scared";

// The sealed gate accepts UTF-8 text of 1-139 characters that is not only
// whitespace, and the entry must be a single line. Check the same bounds
// here (counting code points, the way the gate counts characters) and refuse
// to write anything the gate would reject — including a line that smuggles
// in a newline, which would stop it being one line.
const length = [...LINE].length;
if (length < 1 || length > 139 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`entry is ${length} chars, outside the 1-139 gate`);
}

// Write exactly LINE — no trailing newline, so the file holds 116 chars
// (116 code points, the way the gate counts) and nothing else. Then read it
// back and refuse to finish unless the file is byte-identical to LINE and
// still inside the 1-139 gate, so a run that wrote anything else fails
// loudly instead of passing a bad entry.
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const target = join(dir, "entry.txt");
writeFileSync(target, LINE, "utf-8");
const written = readFileSync(target, "utf-8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line exactly");
}
const writtenLength = [...written].length;
if (writtenLength < 1 || writtenLength > 139) {
  throw new Error(`entry.txt is ${writtenLength} chars, outside the 1-139 gate`);
}
