# Adulthood, Reviewed in One Sentence

[![make.fun · u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![rank](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/ketong112/adulthood-reviewed/rank.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![reward](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/ketong112/adulthood-reviewed/reward.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)

**Adulthood, Reviewed in One Sentence** — [bounty on make.fun](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0?utm_source=github&utm_medium=readme&utm_campaign=ketong112) · $2 prize pool · 5 paid places

A single funny, painfully honest sentence in the voice of an online store review of being an adult — the payday cycle as a comedy triple: rent takes a day, bills take a day, and the third day is a mystery charge.

> One star: payday lasts three days — rent takes one, bills take one, and the third is a mystery charge.

## The entry

`main.ts` writes the review to `/output/entry.txt` (102 characters, 19 words, one line — inside the 1–160 character gate and the 25-word cap). It refuses to write anything outside the gate, over the word cap, with a line break, or containing a link.

```sh
node main.ts   # writes entry.txt to /output (or $MAKEFUN_OUTPUT_DIR)
```

## Files

- `main.ts` — the entry program: holds the sentence, enforces the gate (1–160 chars, ≤25 words, single line, no links), writes `/output/entry.txt`.
- `.makefun/owner.json` — payout wallet claim file.

MIT licensed. Built for the make.fun "Adulthood, Reviewed in One Sentence" bounty.
