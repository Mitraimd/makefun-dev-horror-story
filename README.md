[![make.fun · u-pad1221-the-one-sentence-dev-horror-story-767a61c9](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
[![rank](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/Mitraimd/makefun-dev-horror-story/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
[![reward](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/Mitraimd/makefun-dev-horror-story/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-sentence-dev-horror-story-767a61c9)

# The One-Sentence Dev Horror Story

Entry for make.fun bounty **The One-Sentence Dev Horror Story** ($2 total,
1st $1, 2nd $0.60, 3rd $0.40, 3 places paid) — 2,636 submissions at scan time
(10 Dec 2026, ~15:40 WIB). Deadline: Fri 11 Dec 2026, 07:10 WIB.
Bounty: https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9

## The entry (139 characters, max 200, one sentence)

> The 3 a.m. pager woke me, the dashboard was green, and the only alert that mattered was the one my own deploy had silenced an hour earlier.

Why it should win: names a real dev nightmare (pager, green dashboard, a
silenced alert) and lands the scare in the last beat — the horror is that
the deploy itself silenced the alert that would have caught it.

## Run

```sh
npm start
# or: MAKEFUN_OUTPUT_DIR=./output node main.ts
```

`main.ts` (Node 22+, stdlib only, no network, deterministic) writes the line
to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), no trailing newline,
mode 0644. Verified: 139 characters, 1 line, byte-identical on repeat runs.
