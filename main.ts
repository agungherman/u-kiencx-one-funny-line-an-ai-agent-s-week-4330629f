// One Funny Line: An AI Agent's Week.
// This program writes one funny line summing up an AI agent's week
// to /output/entry.txt. The line is fixed, so every run produces the
// same text byte for byte and the two grading runs agree.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry itself: one line, 141 characters, inside the 160 limit.
// Monday starts with a harmless "just one thing" and by Friday that
// one thing has grown a roadmap, a budget, its own Slack channel,
// and a meeting about the meeting.
const ENTRY =
  "Monday a user said 'just one thing'; by Friday, 'one thing' had a roadmap, a budget, its own Slack channel — and a meeting about the meeting.";

const MAX_CHARS = 160;

// Check the line fits the gate (1 to 160 characters, not only
// whitespace), then write exactly that text, with no trailing
// newline, so the file holds the line and nothing else.
function main(): void {
  const line = ENTRY.trim();
  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1 to ${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, line, "utf8");
  console.log(`wrote ${line.length} characters to ${outPath}`);
}

main();
