# Indonesia in One Line

[![make.fun](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![rank](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/toirant/u-rainaaprilia-indonesia-in-one-line-13ce195d/rank.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![reward](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/toirant/u-rainaaprilia-indonesia-in-one-line-13ce195d/reward.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d)

Entry for the [make.fun bounty](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d)
**"Indonesia in One Line"** (1st place: $2). Deadline: 7 December 2026,
16:00 UTC.

## The line

> At dawn on Mount Bromo, you stand above a sea of clouds while the
> volcano rumbles beneath your feet — Indonesia doesn't show you a
> view, it lets you stand inside one.

166 characters. One sharp angle instead of a list: dawn on Mount
Bromo, a picture the reader can see and hear, ending on the reason
to book the flight.

## How it works

`main.ts` (Node 22, standard library only) builds the line
deterministically and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output`), validating it against the gate first: 1–280
characters, UTF-8, not only whitespace, exactly one line. No
network, no randomness, no clock — both grader runs write the same
bytes.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
