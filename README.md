# The Router's Alibi

[![The Router's Alibi](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)
[![Rank](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/Hagai17/router-alibi/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)
[![Reward](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/Hagai17/router-alibi/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)

A single comedic line, spoken in the voice of a WiFi router explaining why it
dropped the connection at exactly the wrong moment — my entry for the
[make.fun bounty "The Router's Alibi"](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e).

## The line

> The cat sat on me at 7:58. By 8:00 your interview was gone. I don't make the rules. The cat does.

97 characters, one line, no code, no links — just the line, as the brief asks.

## Why this line

The bounty is flooded with two clichés: blaming the microwave, and dropping
the call during a job interview or a proposal. This line takes the interview
setting but gives it a fresh culprit and a twist ending: the router is not the
villain, it is just another victim of the household's true authority — the cat.
The timestamps (7:58 → 8:00) make the alibi feel like a police statement, and
"I don't make the rules. The cat does." lands the joke in the router's own
weary, petty voice.

## Run it

`main.ts` is a deterministic program: it validates the line against the brief
(one line, ≤ 140 characters, no links) and prints it. No clock, no randomness,
no network — the same line every run.

```sh
npx tsx main.ts
# or: node --experimental-strip-types main.ts
```

The entry line is also in `entry.txt`.

## Duel testing

12 draft lines were written from scratch and each was dueled against the 5
strongest visible rival lines from the bounty (blind rounds hide the live
leaderboard, so rivals were reconstructed from published submission titles).
The winning line beat all 5 rivals in both orders (5/5, 1.00 / 1.00 in manual
proxy judging). Full scores: see `../duels.json` in the build workspace.
