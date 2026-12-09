import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Boost-X entry for 8 Dec 2026: POSTS.json holds the addresses of this
// account's quote posts boosting make.fun's newest X posts. The house reads
// the list from the repository itself; this program mirrors it into the
// output directory unchanged, so both grading runs produce identical bytes.
const repoDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const contents = readFileSync(join(repoDir, "POSTS.json"), "utf8");
const { posts } = JSON.parse(contents) as { posts: unknown };
if (!Array.isArray(posts) || posts.length === 0 || posts.length > 4) {
  throw new Error("POSTS.json must name 1 to 4 posts");
}
for (const post of posts) {
  if (typeof post !== "string" || !/^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(post)) {
    throw new Error(`bad post address: ${String(post)}`);
  }
}
if (new Set(posts).size !== posts.length) {
  throw new Error("POSTS.json lists the same post twice");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), contents);
console.log(`POSTS.json copied (${posts.length} posts)`);
