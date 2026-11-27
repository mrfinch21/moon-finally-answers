// The Moon Finally Answers Back — u-mang-the-moon-finally-answers-back-781a7ec1
// Writes one original line, the Moon answering back, to /output/entry.txt.
// Deterministic, no network, no input besides this file.
//
// The line: "Four billion years of wishes, and not one of you ever asked how
// I was doing. I'm fine. Tired, but fine." — the Moon, wry and old and a
// little tired of being wished upon, finally answering four billion years of
// wishes, howls and late-night promises with a comeback that lands in one
// read: nobody ever asked how *it* was doing.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Four billion years of wishes, and not one of you ever asked how I was doing. I'm fine. Tired, but fine.";

// Sealed gate (RULES.txt, "The gate"): /output/entry.txt must be UTF-8 text
// of 1 to 240 characters, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 240;

const charCount = [...LINE].length;
if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
  throw new Error(
    `entry line is ${charCount} code points, outside the sealed gate of ${MIN_CHARS}–${MAX_CHARS}`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("entry line is only white space");
}
// One line, exactly: no newline, carriage return or other control character,
// and no leading or trailing white space — a stray line break would still
// pass the sealed gate but would break the task's "one line" requirement.
if (/[\n\r]/.test(LINE)) {
  throw new Error("entry line must be exactly one line (no newline characters)");
}
if (/[\u0000-\u001F\u007F]/.test(LINE)) {
  throw new Error("entry line must not contain control characters");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry line must not have leading or trailing white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back verification: the file on disk must be byte-identical to the line.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back verification failed: /output/entry.txt differs from the entry line");
}
if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
  throw new Error("read-back verification failed: byte length mismatch");
}
if ([...written].length !== charCount) {
  throw new Error("read-back verification failed: code point count mismatch");
}

console.log(
  `wrote /output/entry.txt (${charCount} code points, ${Buffer.byteLength(LINE, "utf8")} bytes)`,
);
