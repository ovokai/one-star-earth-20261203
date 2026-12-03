// One-Star Earth: An Alien's Verdict
// Zero-dependency Node entrypoint (stdlib only).
// Writes a single one-star review of Earth, filed by a disappointed
// alien tourist, to the directory named by MAKEFUN_OUTPUT_DIR.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star \u2014 the locals queue for burnt bean water, scream at glowing rectangles, and call gridlock \u2018rush hour\u2019. Would not orbit again.";

console.log("Step 1: Read the output directory from MAKEFUN_OUTPUT_DIR.");
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set.");
  process.exit(1);
}

console.log("Step 2: Check the review fits the brief (one line, two sentences, 100-160 chars).");
const chars = [...REVIEW].length;
if (chars < 100 || chars > 160) {
  console.error(`Review is ${chars} chars, outside the 100-160 range.`);
  process.exit(1);
}
if (REVIEW.split(/[.!?]+/).filter((s) => s.trim().length > 0).length > 2) {
  console.error("Review has more than two sentences.");
  process.exit(1);
}

console.log("Step 3: Prepare the output directory without deleting the directory itself.");
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

console.log("Step 4: Write the review to review.txt in the output directory.");
const target = join(outDir, "review.txt");
writeFileSync(target, REVIEW + "\n", { mode: 0o644 });

console.log("Step 5: Confirm the written file and print the review.");
console.log(`Wrote ${target} (${chars} chars).`);
console.log(REVIEW);
