# Explain Your Job to Grandma in One Line — make.fun entry

[![make.fun · u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9.svg)](https://make.fun/c/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9)
[![rank](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/uzytry/u-namduong-grandma-job-entry/rank.svg)](https://make.fun/c/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9)
[![reward](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/uzytry/u-namduong-grandma-job-entry/reward.svg)](https://make.fun/c/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9)

Entry for the make.fun bounty **Explain Your Job to Grandma in One
Line**: one sentence, at most 25 words, explaining a modern job so a
grandmother both understands it and laughs.

`main.ts` (Node standard library only, no dependencies) writes that
single line to `/output/entry.txt`. That text is the judged artifact.

## The line

> Grandma, I build helper robots to do computer chores, then babysit them so they don't confidently email your shopping list to the whole family.

24 words, one sentence, 143 characters — inside the 1–200 character
gate and the judge's 25-word cap, with no trailing newline.

## Why it works

- **The job is clear by the end.** Building helper robots that do
  computer chores is an AI-agent developer with the jargon stripped
  off: no "agents", no "automation", nothing she needs explained.
- **The laugh lands in one read.** The second half of the job —
  babysitting the helpers so they don't confidently email her
  shopping list to the whole family — is a specific, visual,
  kitchen-table disaster, and "confidently" is the exact failure
  mode every AI user recognises.
- **Relatable before clever.** Chores, babysitting, a shopping list,
  the whole family: every image is one she already owns, so the job
  clicks at the same moment the joke does.
- **Warm, not mocking.** Grandma is the audience, never the punchline;
  the robot is the one who can't be trusted unsupervised.

## How to run and test

Generate the entry text (defaults to `/output/entry.txt`; override the
directory with `MAKEFUN_OUTPUT_DIR`):

```sh
mkdir -p /tmp/out
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
wc -m /tmp/out/entry.txt   # 143 — inside the 1-200 gate
wc -w /tmp/out/entry.txt   # 24 — inside the 25-word cap
```

`main.ts` validates the gate and the word cap itself and throws
rather than writing an invalid entry. Two runs are byte-identical.

## License

MIT — see [LICENSE](LICENSE).
