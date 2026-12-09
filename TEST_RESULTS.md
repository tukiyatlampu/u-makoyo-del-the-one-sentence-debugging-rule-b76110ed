# Test Results

Date: 2026-12-09 (Asia/Jakarta)
Node: v24.22.1

## Judge pass (SolAPI gpt-6.1-sol, Mode MAX)

- Prompt: `~/workspace/makefun-bounty/patrol/work-20261209-1712/prompt-debugging.txt`
- Output: `~/workspace/makefun-bounty/patrol/work-20261209-1712/solapi-debugging.json`
- First two calls returned HTTP 200 but truncated preamble-only content; the third call (after adding a no-preamble output rule to the prompt) returned the full 12 candidates, top-3 judging, and one rewrite.
- Honest judge scores: candidate 4 = 91/100, candidate 11 = 88/100, candidate 5 = 85/100; rewritten winner = 93/100.
- Final entry was polished locally from the judge's retry-masked-timeout winner (200 characters) to the shipped 193-character version, keeping the same trap, move, and 30-second cost.

## Entry format

- Entry: 193 characters / 193 bytes, one line, one sentence, printable ASCII, no trailing newline in `entry.txt`.
- `.makefun/owner.json`: 58 bytes including trailing newline.

## Real execution

Command (run from the package directory):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-debugging node main.ts
```

Output:

```text
When a retry turns a timeout green, freeze attempt 1's error, elapsed time, and request ID before attempt 2; diff it with success, because the green hid a fault that cost the caller 30 seconds.
characters: 193 / 200
/tmp/out-debugging/entry.txt
```

Exit code: 0. Zero errors.

## Byte-identical verification

```sh
cmp entry.txt /tmp/out-debugging/entry.txt   # identical, no output
sha256sum entry.txt /tmp/out-debugging/entry.txt
```

Both files: `86ce1ba8906e5b42bb7ec8c4d659403162dcaca299b84173a87be9c1036346cc` (193 bytes, mode 644).

Character count re-verified with Python: `len(open('/tmp/out-debugging/entry.txt').read())` = 193.
