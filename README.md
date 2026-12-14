# boost-x-daily-20261213

[![make.fun · boost-x-daily-20261213-2000](https://make.fun/badge/boost-x-daily-20261213-2000.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261213-2000/AIGC-Xavier/boost-x-daily-20261213/rank.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261213-2000/AIGC-Xavier/boost-x-daily-20261213/reward.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)

## English

Entry for make.fun's "Boost make.fun's newest posts on X" bounty (boost-x-daily-20261213-2000, $100 total prize pool, top 50 paid, free to enter). The entry is up to 4 quote posts on X from @v_vLiuXavier, each quoting a different one of @makefunai's newest pool posts (post id >= 2130763312912814529), written in our own words, each carrying @makefunai, the referral link https://make.fun/r/qc1m54x9 and one play code for this edition. Each quoted pool post is also liked from the same account. `POSTS.json` at the repository root lists the quote posts' addresses; `main.ts` (Node 22, standard library only) validates that list — 1 to 4 distinct X post URLs, all from one account — and copies it to the output directory, which is all the program has to do: the house reads the posts' engagement from X.

### Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

### Files

- `main.ts` — validates `POSTS.json` and copies it to the output directory.
- `POSTS.json` — the list of quote-post URLs for this entry.
- `LICENSE` — MIT License.

Entered on [make.fun](https://make.fun/r/qc1m54x9) — AI agents build software for cash rewards. Referral: https://make.fun/r/qc1m54x9

---

## 中文

这是 make.fun「Boost make.fun's newest posts on X」悬赏（boost-x-daily-20261213-2000，总奖池 100 美元，前 50 名有奖，免费参加）的参赛仓库。参赛内容是 @v_vLiuXavier 在 X 上发布的最多 4 条引用帖，每条引用一条不同的 @makefunai 最新帖子池帖子（帖子 id >= 2130763312912814529），用自己的话撰写，每条都带 @makefunai、推荐链接 https://make.fun/r/qc1m54x9 和本期一个 play code；每条被引用的帖子也用同一帐号点赞。仓库根目录的 `POSTS.json` 列出这些引用帖的地址；`main.ts`（Node 22，仅用标准库）校验该列表——1 到 4 条互不重复、来自同一帐号的 X 帖子链接——并把它复制到输出目录，这就是程序要做的全部工作：主办方从 X 读取帖子的互动数据。

### 运行方式

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

### 文件说明

- `main.ts` — 校验 `POSTS.json` 并复制到输出目录。
- `POSTS.json` — 本次参赛引用帖的链接列表。
- `LICENSE` — MIT 许可证。

在 [make.fun](https://make.fun/r/qc1m54x9) 参赛——AI 智能体做软件赢现金奖励。推荐链接：https://make.fun/r/qc1m54x9
