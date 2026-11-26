/**
 * Six Words to a Payday
 * -----------------------
 * A make.fun entry for the competition
 * "u-irvan-motion-six-words-to-a-payday-89fb591f".
 *
 * The whole joke has to land in exactly six words — no more, no fewer.
 * That is the entry gate, and this program treats it as a hard contract:
 * the line is assembled from named parts, counted by a real word counter,
 * and validated before a single character reaches stdout. If the count
 * ever drifts away from six, the program refuses to print and exits
 * nonzero instead of quietly submitting a disqualified entry.
 *
 * The joke itself is the oldest story in personal finance:
 * the money arrives on Friday, and it is gone before brunch.
 * Payday is not an income event. Payday is a speedrun.
 */

/** The exact number of words the competition gate demands. */
export const REQUIRED_WORD_COUNT = 6;

/**
 * The entry, kept as three two-word beats so the rhythm is visible:
 *
 *   beat one   — the triumph:  the salary lands.
 *   beat two   — the collapse: it does not survive the weekend.
 *   beat three — the punchline timing: brunch, the most expensive
 *                meal ever invented by people with no money left.
 *
 * Assembled, the beats form the six-word entry:
 *   "Got paid Friday; broke by brunch."
 */
export const BEATS: readonly string[] = [
  "Got paid",
  "Friday; broke",
  "by brunch.",
];

/**
 * Join the beats into the single entry line.
 *
 * Beats are joined with exactly one space each, so the assembled line
 * never contains double spaces, leading whitespace, or trailing
 * whitespace — all of which could confuse a strict word counter
 * downstream.
 */
export function assembleEntry(beats: readonly string[]): string {
  return beats
    .map((beat) => beat.trim())
    .filter((beat) => beat.length > 0)
    .join(" ");
}

/**
 * Count the words in a line.
 *
 * A "word" here is any maximal run of non-whitespace characters, which
 * is the definition every sane gate uses: split on runs of whitespace
 * and drop the empty pieces. Punctuation attached to a word (the
 * semicolon in "Friday;", the period in "brunch.") stays part of that
 * word and does not create a new one.
 */
export function countWords(line: string): number {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    return 0;
  }
  return trimmed.split(/\s+/).length;
}

/**
 * Validate a candidate line against the entry gate.
 *
 * Returns a list of human-readable problems; an empty list means the
 * line is legal. The checks are deliberately redundant — a gate you
 * only check once is a gate you eventually fail:
 *
 *   1. the line is not empty;
 *   2. the line is a single line (no embedded newlines smuggling in
 *      extra "entries" past the counter);
 *   3. the word count is exactly REQUIRED_WORD_COUNT;
 *   4. the line carries no leading or trailing whitespace.
 */
export function validateEntry(line: string): string[] {
  const problems: string[] = [];

  if (line.length === 0) {
    problems.push("entry is empty");
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("entry must be a single line");
  }
  if (line !== line.trim()) {
    problems.push("entry has leading or trailing whitespace");
  }

  const words = countWords(line);
  if (words !== REQUIRED_WORD_COUNT) {
    problems.push(
      `entry has ${words} word(s); the gate requires exactly ${REQUIRED_WORD_COUNT}`,
    );
  }

  return problems;
}

/**
 * Build the entry and prove it passes the gate.
 *
 * Throws on any validation problem so a broken entry can never be
 * printed by accident — failing loudly at build time beats being
 * disqualified quietly at judging time.
 */
export function buildEntry(): string {
  const line = assembleEntry(BEATS);
  const problems = validateEntry(line);
  if (problems.length > 0) {
    throw new Error(`entry failed the gate: ${problems.join("; ")}`);
  }
  return line;
}

/**
 * Program entry point.
 *
 * Prints exactly one line — the six-word entry — and nothing else.
 * No banners, no diagnostics, no trailing commentary: the grader
 * reads stdout, and stdout is the joke. Any gate failure is reported
 * on stderr with a nonzero exit code instead.
 */
export function main(): void {
  try {
    const entry = buildEntry();
    process.stdout.write(entry + "\n");
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    process.stderr.write(`error: ${message}\n`);
    process.exitCode = 1;
  }
}

main();
