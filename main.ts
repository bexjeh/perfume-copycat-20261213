// The Coco Mademoiselle Copycat Perfume Recipe Contest entry.
// Writes the recipe text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Weekend Mademoiselle — a 30 ml Coco-inspired perfume to mix this afternoon
You need: 30 ml spray bottle, kitchen funnel, 27 ml high-proof vodka, nine craft-shop fragrance oils.
1. Base first: patchouli 7 drops, vetiver 3, vanilla 5, white musk 6.
2. Heart: May rose 9, jasmine 7, lychee 5 — lychee keeps the rose juicy, not soapy.
3. Top, half now: Sicilian orange 5, bergamot 4; funnel in the vodka, cap, shake 30 seconds.
Rest 1 hour in a dark cupboard, add the saved orange 5 and bergamot 4, shake again: late citrus stays bright.
At about 10% strength it sparkles with orange and bergamot, blooms rose-jasmine with lychee, then warms to patchouli, vanilla and musk.
Test on paper for 10 minutes, then wrist. Too sharp: +2 vanilla; too flat: +3 orange. Patch-test; avoid flame and eyes.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${join(outDir, "entry.txt")}`);
