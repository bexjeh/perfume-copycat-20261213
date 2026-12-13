// The Coco Mademoiselle Copycat Perfume Recipe Contest entry.
// Writes the recipe text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Second Skin, After Coco — 30 ml homemade echo of Coco Mademoiselle
You need: a 30 ml glass spray bottle, mini funnel, 27 ml perfumer's alcohol (or 190-proof vodka), and these fragrance oils.
Base first, into the bottle: patchouli 4 drops, vetiver 3, vanilla 6, white musk 8.
Heart next: May rose 8 drops, jasmine 6, lychee 5.
Top, but only half now: Sicilian orange 7 drops, bergamot 6. Save the other half (7 + 6) for tomorrow — citrus added after the rest keeps its first-spray sparkle instead of going flat.
Funnel in the alcohol, cap, shake 30 seconds. Rest overnight in a cool dark cupboard, add the saved citrus, shake again.
Spray a paper strip, wait 10 minutes, then your wrist. Too flat? Add 3 drops orange. Too sharp? Add 2 vanilla, 2 musk.
Patch-test; keep from flame and eyes.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${join(outDir, "entry.txt")}`);
