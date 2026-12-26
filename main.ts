// Midnight Espresso Vanilla: write the entry line to /output/entry.txt (and any .in/.out pair).
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Midnight Espresso Vanilla (10g): 4.5g perfumer alcohol, 1.2g coffee CO2, 1.5g vanilla oleoresin, 0.6g jasmine absolute, 0.5g orange blossom, 0.4g pear accord, 0.5g pink pepper, 0.4g cedar, 0.4g patchouli. Warm alcohol to 30C, dissolve vanilla+coffee, add florals, then pear/pepper, woods last; rest 48h, filter, macerate dark 4 weeks, cure 1 week, patch-test inner elbow 24h; stop if red/itchy.";
const CAP = 1000;

if (LINE.length < 1 || LINE.length > CAP || LINE.includes("\n")) {
  throw new Error(`entry must be one line of 1..${CAP} characters, got ${LINE.length}`);
}

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const inputs = existsSync(inDir)
  ? readdirSync(inDir).filter((n) => n.endsWith(".in"))
  : [];
for (const name of inputs) {
  writeFileSync(join(outDir, name.replace(/\.in$/, "") + ".out"), LINE + "\n");
}
writeFileSync(join(outDir, "entry.txt"), LINE);
