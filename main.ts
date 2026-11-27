// Entry program for the make.fun bounty "makefun-x-reposts-02".
//
// The real entry is a set of posts on X (their addresses live in
// POSTS.json). This program's only job is to hand that list to the
// grader: it copies POSTS.json from the repository root — the bot
// directory, /bot in the grader's container — into the output
// directory, /output in the grader. Nothing else is scored here:
// the house reads the posts themselves from X.
//
// Node 22, standard library only, no network, no clock: two runs
// over the same repository write exactly the same bytes.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

function botDir(): string {
  return process.env.MAKEFUN_BOT_DIR ?? "/bot";
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

// The list is the entry, so check it before handing it in: it must be
// an object whose "posts" are 1 to 15 post addresses, all different.
// A malformed list fails here with a clear message instead of being
// copied through for the gate to refuse.
function checkPosts(raw: string): void {
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== "object" || parsed === null) {
    throw new Error("POSTS.json is not a JSON object");
  }
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 15) {
    throw new Error("POSTS.json must name between 1 and 15 posts");
  }
  const seen = new Set<string>();
  for (const post of posts) {
    if (typeof post !== "string" || !post.includes("/status/")) {
      throw new Error(`not a post address: ${String(post)}`);
    }
    if (seen.has(post)) {
      throw new Error(`post named twice: ${post}`);
    }
    seen.add(post);
  }
}

function handInPosts(): void {
  const source = join(botDir(), "POSTS.json");
  const target = join(outputDir(), "POSTS.json");
  checkPosts(readFileSync(source, "utf8"));
  mkdirSync(outputDir(), { recursive: true });
  copyFileSync(source, target);
}

try {
  handInPosts();
} catch (err) {
  console.error(`could not hand in POSTS.json: ${(err as Error).message}`);
  process.exit(1);
}
