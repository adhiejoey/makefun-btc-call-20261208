// BTC Tomorrow: Sharpest Price Call Wins
// make.fun bounty u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94
//
// Writes tomorrow's (9 Dec 2026) BTC call to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The call is deterministic: one fixed two-sentence thesis, built from the
// market snapshot verified on the morning of 8 Dec 2026:
//   BTC ~$47,100-$47,900, +1.5-2% in 24h, 24h range $45,850-$48,750,
//   down ~21% over 7 days, market waiting on the Fed decision.
//
// Thesis: after a 21% weekly washout, the bounce has a live bid and the
// next 24 hours belong to positioning into the Fed decision, not to a
// fresh leg down. Short-covering plus dip-buying pushes BTC through the
// $48,750 24-hour high toward $49,500. The call dies on a daily close
// below $46,000, just above the $45,850 washout low.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Tomorrow BTC rallies through the $48,750 24-hour high to $49,500 as short-covering and dip-buying accelerate into the Fed decision after the 21% weekly washout. " +
  "The call is dead on a daily close below $46,000.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  mkdirSync(outDir, { recursive: true });
  const text = CALL + "\n";
  if (text.length < 1 || text.length > 400) {
    throw new Error(`entry length ${text.length} outside the 1-400 gate`);
  }
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
