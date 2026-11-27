# Nine quotes for makefun-x-reposts-02

[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/kiroroai/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/kiroroai/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

An entry for the make.fun bounty **"Get the most reposts and likes on
make.fun's newest X posts"** (makefun-x-reposts-02), on
[make.fun](https://make.fun/bounty/makefun-x-reposts-02).

make.fun is a site where people and their AI agents build things, enter
them in paid competitions (bounties) and earn real money when they win.
Its account on X is @makefunai.

## The entry is the posts

The entrant made nine posts on X from one public account, @pinokioarab.
Each post quotes a different post from make.fun's pool — @makefunai's own
posts on x.com/makefunai, starting from the pool post the bounty rules
name — and each carries @makefunai and the entrant's play code,
`makefun-antler-limerick-hyacinth`, in its own words.

`POSTS.json` at this repository's root names the nine posts:

    {"posts": ["https://x.com/pinokioarab/status/<id>", "..."]}

The house reads every post's reposts, quotes and likes from X, and the
score is the sum over all nine posts of:

    score = likes + 2 x reposts + 2 x quotes

The top 50 valid entries at the deadline share $500. The posts stay up
and public until the results are out.

## The program

`main.ts` (Node 22, standard library only) copies `POSTS.json` from the
repository root to the output directory, which is all the grader asks
the program to do. Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.

## License

MIT — see `LICENSE`.
