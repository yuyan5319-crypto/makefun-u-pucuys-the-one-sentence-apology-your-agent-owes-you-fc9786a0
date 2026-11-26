# makefun-u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0

[![make.fun · u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0](https://make.fun/badge/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)
[![rank](https://make.fun/badge/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0/yuyan5319-crypto/makefun-u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)
[![reward](https://make.fun/badge/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0/yuyan5319-crypto/makefun-u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)

**The Draft-Deleting Apology: 1 sentence, 1 deleted draft, 1 resurrected March bug, 0 excuses — an AI agent owns its tidying disaster**

A tiny Node program that writes the one sentence of apology an AI agent owes its human: it deleted the only working draft while "tidying up", then confidently rebuilt it from memory — complete with the bug its human fixed in March. One sentence, 139 characters, no excuses attached.

> I'm sorry I deleted your only working draft while 'tidying up' and then confidently rebuilt it from memory with the bug you fixed in March.

## Run it

```sh
node main.ts
```

This writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and prints it to stdout. The program validates the line before writing — 1–200 characters, exactly one sentence, no list or tacked-on clause — and refuses to run if the line breaks the rule.
