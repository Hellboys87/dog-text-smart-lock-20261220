// The joke: a dog locked out by a smart lock, with 18 unscannable toes
// and a spare key he buried for safekeeping. Human tech meets dog logic,
// and the porch adopting him is the final indignity.
// Lowercase throughout, because no dog is reaching for the shift key.
const fs = require("node:fs");
const path = require("node:path");

const line =
  "human, the smart lock wants a fingerprint. i have 18 toes, none scan, and i buried the spare key for safekeeping. let me in before the porch adopts me";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), line + "\n", "utf8");
