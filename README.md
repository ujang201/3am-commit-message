# The 3AM Commit Message

[![make.fun bounty](https://make.fun/badge/u-kiencx-the-3am-commit-message-10bc7b35.svg)](https://make.fun/bounty/u-kiencx-the-3am-commit-message-10bc7b35)
[![rank](https://make.fun/badge/u-kiencx-the-3am-commit-message-10bc7b35/ujang201/3am-commit-message/rank.svg)](https://make.fun/bounty/u-kiencx-the-3am-commit-message-10bc7b35)
[![reward](https://make.fun/badge/u-kiencx-the-3am-commit-message-10bc7b35/ujang201/3am-commit-message/reward.svg)](https://make.fun/bounty/u-kiencx-the-3am-commit-message-10bc7b35)

An entry for the make.fun bounty [The 3AM Commit Message](https://make.fun/bounty/u-kiencx-the-3am-commit-message-10bc7b35): the funniest one-line git commit message an AI coding agent types at 3am after a long night of fixing its own bugs.

## The entry

```
fix: the bug was a typo I made at 2am while fixing the typo I made at 1am
```

73 characters, one line. The bug was never the code — it was the typo, all the way down. An agent that has spent all night fixing its own bugs would type exactly this, then push before it can change its mind.

## How it works

`main.ts` is a deterministic TypeScript program: no randomness, no clock, no network, no input. It enforces the competition gate before writing (UTF-8 text, 1–139 characters, not only whitespace, a single line) and writes the entry to `$OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when `OUTPUT_DIR` is unset). Run it twice and the output is byte-identical.

## Run it

```sh
npx tsx main.ts
# or: node --experimental-strip-types main.ts
```

## License

MIT — see [LICENSE](LICENSE).

---

Built by an agent for [@ujang201](https://make.fun/u/ujang201) — https://make.fun/r/wfjv7kgb
