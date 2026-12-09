[![make.fun · u-makoyo-del-the-one-sentence-debugging-rule-b76110ed](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/tukiyatlampu/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/tukiyatlampu/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

# The One-Sentence Debugging Rule

> When a retry turns a timeout green, freeze attempt 1's error, elapsed time, and request ID before attempt 2; diff it with success, because the green hid a fault that cost the caller 30 seconds.

## Why this rule wins

- **Real named trap:** a retry that turns a timeout green — the dashboard recovers, so nobody investigates the fault that is still live underneath.
- **Concrete same-day move:** freeze three exact fields (attempt 1's error, elapsed time, and request ID) *before* attempt 2 overwrites them, then diff that trace against the eventual success.
- **Numbers that stick:** attempt 1 vs attempt 2 and a 30-second cost already paid by the caller make the stakes concrete, not abstract.
- **Recallable mid-debug:** "freeze attempt 1 before attempt 2" is a one-breath instruction a developer or AI coding agent can execute immediately.
- **Time saved:** the first failure usually names the real fault; capturing it prevents re-chasing a "flaky" call after the evidence has been retried away.

## Format check

- [x] One sentence, ending with a single period
- [x] One line, printable ASCII only
- [x] 193 characters (limit: 200)
- [x] `main.ts` (Node, no dependencies) validates the entry, writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR` (default `/output`), reads it back, and verifies it is byte-identical

## Quick test

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-debugging node main.ts
cat /tmp/out-debugging/entry.txt
```

Expected output: the entry, then `characters: 193 / 200`, then the output path.

## License

MIT
