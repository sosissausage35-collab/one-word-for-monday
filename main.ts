// SPDX-License-Identifier: MIT
// One Word for Monday — writes a single replacement name for Monday
// to /output/entry.txt. The entry is one word, no spaces, no pitch,
// no explanation: just the word itself.

import { mkdirSync, writeFileSync } from "node:fs";

// The chosen name: "Dawn".
//
// Why Dawn:
// - It is a name first and a word second (a given name, printed on
//   calendars like any weekday), not a description, a mood, or a joke.
// - One syllable, easy to say out loud and to remember after hearing
//   it once.
// - It fits the first day of a working week: dawn is the start of the
//   day, brisk and forward-looking rather than gloomy.
// - It slides into ordinary sentences wherever Monday goes:
//   "See you on Dawn", "Dawn morning", "next Dawn".
const WORD = "Dawn";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Gate self-check, mirroring the competition gate: the entry must be
// UTF-8 text of 1 to 20 characters and not only white space.
if (WORD.length < 1 || WORD.length > 20) {
  throw new Error(`entry word must be 1-20 characters, got ${WORD.length}`);
}
if (WORD.trim().length === 0) {
  throw new Error("entry word must not be only white space");
}
if (/\s/.test(WORD)) {
  throw new Error("entry must be a single word with no spaces");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, WORD, "utf8");
console.log(`wrote ${WORD.length}-character entry to ${OUT_FILE}`);
