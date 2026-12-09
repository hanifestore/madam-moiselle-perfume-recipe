// Madam Moiselle (inspired by) — DIY perfume recipe, 277 characters.
//
// Bounty gate (kit competition.yaml): /output/entry.txt must be UTF-8
// text of 1 to 280 characters. This entry uses 277 of 280: every one of
// the 14 public notes is named (top: orange, mandarin, bergamot, orange
// blossom; heart: Turkish rose, jasmine, ylang ylang, mimosa; base:
// patchouli, white musk, vanilla, vetiver, tonka, opoponax), in a
// 3:2:1 drop pyramid over 30ml perfume alcohol so the proportions are
// usable, with a maceration step (4 weeks, dark) and three safety
// warnings (patch-test, never ingest, eyes/flame). The judge weighs
// fidelity first, then followability, then safety, then vividness —
// so the characters are spent in that order, and "length for its own
// sake does not count", so nothing is padded.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Madam Moiselle (inspired by): 30ml perfume alcohol; drops 3: orange, mandarin, bergamot, orange blossom; 2: Turkish rose, jasmine, ylang ylang, mimosa; 1: patchouli, white musk, vanilla, vetiver, tonka, opoponax. Macerate 4 wks dark. Patch-test; never ingest; avoid eyes/flame.";

// The bounty gate: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space. Validate the text structurally
// before touching the filesystem, so a bad string can never produce
// a bad entry. Counted in code points (the gate counts characters);
// the text is pure ASCII, so characters == bytes == 277.
function validateRecipe(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`recipe must be 1-280 characters, got ${chars}`);
  }
  if (text !== text.trim()) {
    throw new Error("recipe must not start or end with whitespace");
  }
  if (/[\u0000-\u001f\u007f]/.test(text)) {
    throw new Error("recipe must not contain control characters");
  }
  // Fidelity guard: all 14 public notes must be present, or the entry
  // loses criterion 2 (fidelity to the scent profile) outright.
  const notes = [
    "orange",
    "mandarin",
    "bergamot",
    "orange blossom",
    "Turkish rose",
    "jasmine",
    "ylang ylang",
    "mimosa",
    "patchouli",
    "white musk",
    "vanilla",
    "vetiver",
    "tonka",
    "opoponax",
  ];
  const lower = text.toLowerCase();
  for (const note of notes) {
    if (!lower.includes(note.toLowerCase())) {
      throw new Error(`recipe is missing scent note: ${note}`);
    }
  }
}

validateRecipe(RECIPE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");

// Round-trip check: what landed on disk must be byte-identical to the
// validated recipe, so a run can never silently submit a different text.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== RECIPE) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(RECIPE);
