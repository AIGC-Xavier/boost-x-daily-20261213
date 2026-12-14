// Boost X entry for boost-x-daily-20261213-2000 (Node 22, standard library only).
// The entry itself is the posts: 4 quote posts on X from @v_vLiuXavier, each
// quoting a different @makefunai pool post (id >= 2130763312912814529), each
// liked first, written in our own words, carrying @makefunai, the referral
// link https://make.fun/r/qc1m54x9 and one play code for this edition:
// makefun-brush-mascot-tofu, makefun-teapot-emerald-wave,
// makefun-oven-bell-crayfish, makefun-wind-panorama-capsule.
// POSTS.json at the repository root lists the quote posts' addresses. This
// program validates that list and copies it to the output directory; the
// house reads the posts and their engagement from X.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POST_URL = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;

const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
const parsed: unknown = JSON.parse(raw);
if (!parsed || typeof parsed !== 'object' || !Array.isArray((parsed as { posts?: unknown }).posts)) {
  console.error('POSTS.json must be {"posts": ["https://x.com/<handle>/status/<id>", ...]}');
  process.exit(1);
}
const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  console.error(`POSTS.json must name 1 to 4 posts, got ${posts.length}`);
  process.exit(1);
}
const seen = new Set<string>();
const seenIds = new Set<string>();
const handles = new Set<string>();
for (const post of posts) {
  const match = typeof post === 'string' ? POST_URL.exec(post) : null;
  if (!match) {
    console.error(`not a valid X post address: ${String(post)}`);
    process.exit(1);
  }
  handles.add(match[1]);
  if (handles.size > 1) {
    console.error('all posts must be from one X account');
    process.exit(1);
  }
  if (seen.has(post as string) || seenIds.has(match[2])) {
    console.error(`duplicate post address: ${post}`);
    process.exit(1);
  }
  seen.add(post as string);
  seenIds.add(match[2]);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
console.log(`validated ${posts.length} post(s) from @${[...handles][0]} and copied POSTS.json to ${OUTPUT_DIR}`);
