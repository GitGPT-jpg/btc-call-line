// Bitcoin Price Call, One Number One Case — make.fun entry (u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
// One specific BTC/USD price with its moment, plus a sentence of reasons.
// Anchored to Dec 5: BTC ~$44,700 after crashing from ~$53,500, intraday low
// ~$41.7K, $3.6B liquidated, RSI 14 at 12.5, buyers defending $44K.
// Writes the call to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = resolve(OUT_DIR, "entry.txt");

const LINE =
  "BTC $48,000 by Sunday midnight UTC. After the $41.7K liquidation flush, $3.6B of leverage is gone, RSI is 12.5, and buyers stepped in at $44K — dead-cat bounce to $48K before sellers reload. Not a bottom call, a bounce call.";

// One number, one case: the price, the moment and the reason must all be there.
if (LINE.length > 280) throw new Error(`call is ${LINE.length} chars, over the 280-char cap`);
if (LINE.length < 1) throw new Error("call is empty");
if (LINE.includes("\n")) throw new Error("call must be a single block of text");
if (!LINE.includes("BTC") || !LINE.includes("$48,000")) throw new Error("call must name BTC and its price");
if (!LINE.includes("Sunday")) throw new Error("call must name its moment");

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");
console.log(`wrote ${LINE.length} chars from ${SCRIPT_DIR} to ${OUT_PATH}`);
