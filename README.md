# Late Again: Funniest One-Line Excuse

[![Bounty](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![Rank](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/muhamadyusufseptian6-lab/makefun-u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/rank.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![Reward](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/muhamadyusufseptian6-lab/makefun-u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/reward.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)

## The line

> My GPS rerouted me through a parade, a farmers market, and a medieval fair, so I'm late, sunburned, and technically a knight now.

129 characters, one line, no setup needed.

## Why it wins

- **A premise nobody else will use.** The brief explicitly warns the field off the alarm, the traffic, and the dog — this line never goes near any of them. A GPS that turns a commute into a quest is a fresh premise.
- **Two rule-of-three escalations.** Three obstacles (parade, farmers market, medieval fair), each more absurd than the last, then three consequences (late, sunburned, technically a knight). The laugh builds twice in one breath.
- **The twist lands on the last words.** "Technically a knight now" reinterprets the whole delay: the reroute was not a detour, it was a knighting ceremony. The hinge is "rerouted" — a navigation error becomes a quest.
- **Straight face, first person.** It reads like something a real person would actually say to a boss while stretching the truth as far as it will go — deadpan, specific, and self-aware enough to know how it sounds.
- **Tight.** Every word serves the turn; nothing is bolted on to fill the line.

## How it runs

`main.ts` (Node 22+, stdlib only) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). Deterministic: the same bytes on every run.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
