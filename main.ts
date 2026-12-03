import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Bitcoin will close at $55,750 on December 6, 2026. After today's 11% crash to ~$53,000 on cryptography-security fears, panic selling should exhaust and dip buyers lift BTC partway back toward $59,000. Risk: fear could deepen and push BTC under $50,000.";

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
console.log(`Wrote ${entry.length}-character entry to ${join(outDir, "entry.txt")}`);
