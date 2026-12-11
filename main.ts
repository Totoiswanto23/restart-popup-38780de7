// Restart Required to Update: The Honest One-Line Popup — make.fun entry
// The task: write a single plain-text line of at most 199 characters:
// a painfully relatable, brutally honest "Restart Required to Install
// Updates" notification popping up right when you have 40 unsaved tabs
// open. This program writes that one line to /output/entry.txt.
//
// The pick: the popup stops pretending. It names exactly what dies —
// the 40 unsaved tabs, the 2:47 a.m. draft, the invoice — and then
// takes the last thing too: your will to live. The two buttons are
// the punchline: there is no "later", only "Restart now" or a lie.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Restart required to install updates. Your 40 unsaved tabs will not " +
  "survive \u2014 neither will the 2:47 a.m. draft, the invoice, or your " +
  "will to live. [Restart now] [Lie to me later]";

const OUT_PATH = "/output/entry.txt";

function main(): void {
  // The gate requires UTF-8 text of 1 to 199 characters, not only
  // whitespace — enforce it here so a bad line fails loudly instead
  // of silently shipping an invalid entry.
  const chars = [...LINE];
  if (chars.length < 1 || chars.length > 199) {
    throw new Error(
      `entry fails the 1-199 character gate: ${chars.length} characters`,
    );
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  // One line, no line breaks: the entry is a single popup line.
  if (LINE.includes("\n")) {
    throw new Error("entry must be a single line");
  }

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, LINE, "utf8");
  // Read it back and confirm the file holds exactly the line — no
  // trailing newline, no extra words — before reporting success.
  const written = readFileSync(OUT_PATH, "utf8");
  if (written !== LINE) {
    throw new Error(`entry file mismatch: ${JSON.stringify(written)}`);
  }
  console.log(`wrote ${chars.length}-character entry to ${OUT_PATH}`);
}

main();
