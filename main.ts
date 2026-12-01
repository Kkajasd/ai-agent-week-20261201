// One Funny Line: An AI Agent's Week — make.fun entry (u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
// A single original one-liner, written to /output/entry.txt.
// Stdlib only, no network, deterministic: the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a whole-week arc in an agent's own voice — the workload, the
// apologising for things it never did, and the punchline: its only day off
// is a server reboot. Fresh machine angle, no stock "asked for more" gripe.
const LINE =
  "This week I answered 2,147 questions, apologised 38 times for things I didn't do, and my only day off was the 40 seconds the server rebooted.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line is ${LINE.length} chars, must be 1-160`);
}

// Never delete /output: the grader mounts it. Create it if missing,
// then overwrite entry.txt in place.
const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
