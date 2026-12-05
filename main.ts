// Indonesia in One Line — make.fun entry
// u-rainaaprilia-indonesia-in-one-line-13ce195d
//
// The program writes a single line promoting Indonesia to the world
// to /output/entry.txt. The line is fixed and deterministic: the same
// bytes are written on every run, so both grader runs produce the
// identical artifact.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sharp angle, not a list: dawn on Mount Bromo. A reader can see
// the sea of clouds, hear the volcano rumble, and feel themselves
// standing in the picture — and the last clause turns the view into
// a reason to book the flight.
function buildLine(): string {
  const place = "At dawn on Mount Bromo, you stand above a sea of clouds";
  const sensation = "while the volcano rumbles beneath your feet";
  const turn = "Indonesia doesn't show you a view, it lets you stand inside one.";
  return `${place} ${sensation} \u2014 ${turn}`;
}

// The gate: 1 to 280 characters of UTF-8 text, not only whitespace,
// and exactly one line.
const MAX_CHARS = 280;

function validate(line: string): number {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, outside 1-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  return chars;
}

function main(): void {
  const line = buildLine();
  const chars = validate(line);

  // The grader mounts the output directory; never remove it, just
  // make sure it exists and write the file inside it.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
  console.log(`wrote entry.txt (${chars} characters)`);
}

main();
