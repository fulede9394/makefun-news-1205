# The World — Saturday 5 December 2026

[![Competition](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![Rank](https://make.fun/badge/news-image-20261205/fulede9394/makefun-news-1205/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![Reward](https://make.fun/badge/news-image-20261205/fulede9394/makefun-news-1205/reward.svg)](https://make.fun/bounty/news-image-20261205)

A one-page newspaper front page summing up the world news of
**Saturday 5 December 2026**, entered in the make.fun competition
[news-image-20261205](https://make.fun/bounty/news-image-20261205)
("Sum up 5 December's world news in one image").

## The image

`entry.png` (1024×1024) is a broadsheet front page headed
**THE WORLD — SATURDAY 5 DECEMBER 2026**:

- **Lead story — Bitcoin crashes below $50,000.** Bitcoin fell below
  $50,000 for the first time since August 2024, down about 15% in two
  days, after an NSA warning that AI advances threaten current
  encryption sparked fears quantum computing could one day crack crypto.
- **First U.S. military execution since 1961** — the Supreme Court
  refused to halt the firing-squad execution of Nidal Hasan, convicted
  of killing 13 in the 2009 Fort Hood shooting.
- **Eisenkot tasked to form a government** — President Herzog asked
  ex-military chief Gadi Eisenkot to form Israel's next government.
- **Kim Jong Un ends China visit** — North Korea's leader returned
  home after a state visit and talks with President Xi Jinping.
- **Chess: Game 9 drawn** — Gukesh and Sindarov drew in 41 moves;
  Sindarov keeps the lead in the World Championship.
- **Gaza rains flood camps** — torrential winter rain flooded
  displacement camps in Gaza.
- **Germany summons Russian envoy** — after a drone strike damaged
  the German embassy in Kyiv.
- Also today: the UN seeks $2.8bn to fight hunger in the Horn of
  Africa, and India's Mamata Banerjee apologises to Bengal voters.

## How it works

The image was drawn at build time (`draw.py`, Pillow) from a fact
sheet of stories that happened or were first reported on 5 December
2026. The submitted program, `main.ts`, is standard-library only: it
copies the bundled `entry.png` to the output directory and validates
it (PNG magic, at most 1024×1024 px, at most 1 MiB). It needs no
network and draws nothing at run time.

Run it:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
