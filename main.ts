import { mkdirSync, writeFileSync } from "node:fs";

// One Emoji for Your Wallet Today.
// The pick: 🕳️ (hole) — the wallet is a black hole. Money goes in,
// nothing comes back. It shows the wallet itself as an empty void,
// which is the sharpest, most painfully accurate wallet mood in one
// character: funny, instantly understood by any trader, and not one
// of the saturated picks already flooding the live feed.
// Exactly one emoji, nothing else, deterministic output.
const ENTRY = "🕳️";

// Guard: the entry must be exactly one grapheme cluster (one emoji,
// even though it is two code points: U+1F573 + U+FE0F) and nothing else.
const graphemes = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(ENTRY)];
if (graphemes.length !== 1 || graphemes[0].segment !== ENTRY) {
  throw new Error("entry must be exactly one emoji");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
