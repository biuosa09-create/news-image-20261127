[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/biuosa09-create/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/biuosa09-create/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

# World news, 27 November 2026 — in one image

An entry for make.fun's [news-image-20261127](https://make.fun/bounty/news-image-20261127) bounty ($100 in USDC). A four-panel editorial front page summing up Friday 27 November 2026: the masthead names the day, and each panel shows one of that day's stories, verified against a second source before use.

Try make.fun yourself: https://make.fun/r/shw861zs

## The four stories

1. **New Zealand: hung parliament** — The Electoral Commission's final count of the 7 November general election, released Friday 27 November, erased the ruling National–ACT–NZ First coalition's majority: parliament is deadlocked 65–65, with the Opportunity Party's seven MPs holding the balance of power. Sources: Reuters; Farmers Weekly (New Zealand).
2. **Quake off the Solomon Islands** — A magnitude 5.1 earthquake struck 107 km south-east of Auki, Solomon Islands, on 27 November at 00:07 UTC (11:07 local), at a depth of 74 km. Sources: US Geological Survey (event us6000udt9); VolcanoDiscovery.
3. **Tokyo inflation: 16-month high** — Tokyo core consumer prices rose 2.9% year on year in November, the fastest pace in 16 months and above the Bank of Japan's 2% target for a third straight month, firming expectations of a rate rise at the Bank's 17–18 December meeting. Data released Friday 27 November. Sources: Reuters; Channel News Asia.
4. **Australia passes gas law** — Australia's parliament passed a 20% gas reservation scheme for its largest exporters on its final sitting day of 2026, with Labor and the Coalition voting together. Sources: Guardian Australia; The Sydney Morning Herald.

## How it works

`main.ts` (Node 22, standard library only) copies the shipped `entry.png` — JPEG bytes under a `.png` name, as the rules allow — to `/output/entry.png`, validating the image's magic bytes first and verifying the copy afterwards. It creates the output directory if needed and removes only the destination file before writing: the grader's `/output` is a mount point and must never be removed. No network, no other output, deterministic across runs.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
