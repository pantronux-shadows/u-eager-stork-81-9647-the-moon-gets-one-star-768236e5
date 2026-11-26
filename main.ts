import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry: "The Moon Gets One Star" — a one-star review of the Moon, <=120 chars.
// Deterministic: same bytes every run, no clock, no randomness, no network.
const REVIEW =
  "Ordered the full moon. It showed up in eight different shapes, including 'missing.' Support blames 'phases.' One star.";

if (REVIEW.length > 120) {
  throw new Error(`review too long: ${REVIEW.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, { encoding: "utf-8" });
