import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: adulthood reviewed the way a buyer reviews a product —
// one star, then the payday cycle in a comedy triple: rent takes a day,
// bills take a day, and the third day is a mystery charge. Two specific
// adult experiences (payday, bills) plus the universal wince of an
// unexplained bank charge, in the voice of a store review.
const entry =
  "One star: payday lasts three days — rent takes one, bills take one, and the third is a mystery charge.";

// Gate: the sealed scorer only accepts entry.txt of 1-160 UTF-8 characters,
// not only white space, and the brief caps the review at 25 words on a
// single line. Refuse to write anything outside the gate rather than
// submit an invalid line. The entry is trimmed first so a stray space can
// never push it over the limit.
const text = entry.trim();
if (text.length < 1 || text.length > 160 || text.trim().length === 0) {
  throw new Error(`entry is ${text.length} characters, outside the 1-160 gate`);
}
if (text.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length > 25) {
  throw new Error("entry is over the 25-word cap");
}
if (/https?:\/\/|www\./i.test(text)) {
  throw new Error("entry must not contain links");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry must be a single line, no line breaks allowed");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
