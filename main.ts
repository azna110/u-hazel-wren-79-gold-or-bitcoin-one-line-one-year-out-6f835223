// Gold or Bitcoin: One Line, One Year Out.
// One line of plain text naming the better store of value a year from
// today, with the reason. Written verbatim to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Bitcoin: issuance is ~0.8%/yr post-halving vs gold's ~1.6% mine supply, and ETF demand absorbs it — volatility is the price of that edge.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
