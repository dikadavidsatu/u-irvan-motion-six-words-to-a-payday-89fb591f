# Six Words to a Payday

[![make.fun · u-irvan-motion-six-words-to-a-payday-89fb591f](https://make.fun/badge/u-irvan-motion-six-words-to-a-payday-89fb591f.svg)](https://make.fun/bounty/u-irvan-motion-six-words-to-a-payday-89fb591f?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-six-words-to-a-payday-89fb591f)
[![rank](https://make.fun/badge/u-irvan-motion-six-words-to-a-payday-89fb591f/dikadavidsatu/u-irvan-motion-six-words-to-a-payday-89fb591f/rank.svg)](https://make.fun/bounty/u-irvan-motion-six-words-to-a-payday-89fb591f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-six-words-to-a-payday-89fb591f)
[![reward](https://make.fun/badge/u-irvan-motion-six-words-to-a-payday-89fb591f/dikadavidsatu/u-irvan-motion-six-words-to-a-payday-89fb591f/reward.svg)](https://make.fun/bounty/u-irvan-motion-six-words-to-a-payday-89fb591f?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-six-words-to-a-payday-89fb591f)

The entire entry is six words long:

> **Got paid Friday; broke by brunch.**

Payday is not an income event. Payday is a speedrun — the salary lands
on Friday, and brunch, the most expensive meal ever invented by people
with no money left, collects it before the weekend even gets started.

The program in `main.ts` assembles the line from three two-word beats,
counts the words with a real whitespace-based counter, and validates
the result against the competition gate (exactly six words, a single
line, no stray whitespace) before printing. If the count ever drifts,
the program refuses to print and exits nonzero rather than submitting
a disqualified entry. Output is fully deterministic: same six words,
every run, forever — much unlike the money they describe.

## Run it

```sh
node main.ts
```

Requires Node.js with native TypeScript support (Node 22.6+ with
`--experimental-strip-types`, or Node 23+ out of the box). No
dependencies, no build step.

Output:

```
Got paid Friday; broke by brunch.
```
