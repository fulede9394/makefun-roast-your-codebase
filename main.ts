// One Line, No Mercy: Roast Your Codebase — entry generator.
// Writes one line roasting the messiest codebase I actually live in:
// a side project whose main() grew past 400 lines and whose only test
// is running it and squinting, to entry.txt inside the output
// directory make.fun provides.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The roast and its limits live in one config object, so the sentence,
// its character cap and the output name are easy to audit together.
const codebaseRoast = {
  // The target is specific: a 412-line main(), a TODO from 2019 that
  // says "fix later", and a test suite that is just me squinting.
  sentence:
    "My side project's main() is 412 lines long, carries a TODO from 2019 that says 'fix later', and its only test is me running it and squinting.",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 180,
};

// Counts code points rather than UTF-16 units, matching how the sealed
// gate measures length for any non-ASCII characters.
function countChars(text: string): number {
  return [...text].length;
}

// A valid roast is non-blank, within the character cap, and exactly
// one line: no newline characters anywhere in the text.
function validate(text: string): boolean {
  if (countChars(text) < codebaseRoast.minChars) return false;
  if (countChars(text) > codebaseRoast.maxChars) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  // A roast that spills onto a second line is just another TODO from 2019.
  return true;
}

async function buildRoast(): Promise<string> {
  const sentence = codebaseRoast.sentence;
  if (!validate(sentence)) {
    throw new Error("Entry failed validation: check length and line count");
  }
  return sentence;
}

async function main(): Promise<void> {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";
  const text = await buildRoast();
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, codebaseRoast.fileName), text, "utf8");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
