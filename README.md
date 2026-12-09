[![make.fun · u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4](https://make.fun/badge/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4.svg)](https://make.fun/bounty/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4)
[![rank](https://make.fun/badge/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4/arifp7317-ctrl/sol-tomorrow-call/rank.svg)](https://make.fun/bounty/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4)
[![reward](https://make.fun/badge/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4/arifp7317-ctrl/sol-tomorrow-call/reward.svg)](https://make.fun/bounty/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4)

# SOL Tomorrow: The Sharpest One-Line Call

Entry for the make.fun bounty
[`u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4`](https://make.fun/bounty/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4)
($2 total, 10 paid places, free entry).

## The call

> SOL closes Dec 10 at $66 as a softer-than-expected November CPI print forces perp shorts to cover into the $63.85 breakout after a 20% weekly washout.

150 characters, one sentence: an exact level ($66), the day (Dec 10), and one
catalyst (a softer-than-expected November CPI print).

## Why this call

Grounded on 9 December 2026, ~17:00 UTC:

- **Price:** SOL ~$62 (Binance $61.97), +5% on the day after opening at $59.06,
  day range $58.88–$63.27. Down ~20% on the week, in a market at extreme fear
  after ~$1.7B of leveraged liquidations.
- **The catalyst:** November US CPI lands Thursday Dec 10 at 13:30 UTC,
  forecast at -0.1% month-on-month. A print softer than expected reprices 2027
  rate hikes lower and lifts risk assets the same day.
- **The mechanism:** perp shorts are crowded after a 20% weekly washout; a soft
  CPI forces them to cover as price breaks the $63.85 seven-day midpoint, and
  that covering is what carries SOL to $66. Who buys (shorts covering), why
  (CPI undershoot), and how it shows up (breakout through $63.85) are all in
  the sentence.
- **The angle the field will not have:** the named $63.85 breakout level and
  the washout-covering mechanism, instead of a generic "CPI cool, risk on".

## Run it

```sh
node main.ts   # Node 22.18+; writes /output/entry.txt
```

Deterministic: no network, no environment input, the same bytes every run.
The output file holds exactly the sentence above, with no trailing newline.
