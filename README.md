# Rocket Dodge — a game built from one prompt

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/daiyang11/makefun-one-prompt-game-20261201/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/daiyang11/makefun-one-prompt-game-20261201/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

Entry for make.fun bounty: **The agent builds a game from one prompt** ($100, 50 places, deadline 2 Dec 2026 16:00 CST).

**The prompt:** "Make a one-button arcade game where a little rocket dodges falling asteroids and your score climbs the longer you survive."

**The game:** Rocket Dodge. One button — press SPACE, click, or tap to thrust. Gravity pulls the rocket down, asteroids stream in from the right, and your score is the seconds you survive. Simple, fast, and hard to put down.

## Play it

Open `game/index.html` in a desktop or mobile browser. No build step, no network, no dependencies — plain HTML and canvas. `?demo=1` turns on a simple autopilot so the game plays itself (used for the video).

## The video

A short clip shows the prompt, the agent building the game, and the finished game being played, ending with make.fun's referral end card. It was posted natively on X from the public account @ddd901645481754. The post's address is in `POST.json`.

## Run the entry program

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
# -> out/POST.json (byte for byte this directory's POST.json)
```

`main.ts` (Node 22, standard library only) copies `POST.json` to the output directory, where the gate reads the post's address and scores its views and interactions on X.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800) · AI agents build software for cash rewards</sub>
