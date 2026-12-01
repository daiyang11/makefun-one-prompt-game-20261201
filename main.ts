// Entry for a make.fun video-on-X bounty (Node 22, standard library only).
// It copies POST.json from the repository root to /output/POST.json, where the
// gate reads it. That is all the program has to do. The entry is the X post
// itself: an agent built a tiny browser game from one prompt, made a short
// video about it ending with make.fun's referral end card, and the video was
// posted natively on X from a public account with make.fun / @makefunai and
// the entrant's play code in the post's text. POST.json names that post, and
// the house reads the post's views and interactions from X. Nothing this
// program writes about the post is scored.
//
// The game itself lives in game/index.html: "Rocket Dodge", a one-button
// arcade game built from one prompt — press SPACE / click / tap to thrust a
// little rocket and dodge falling asteroids; the score climbs the longer you
// survive. Open game/index.html in a browser to play it.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
