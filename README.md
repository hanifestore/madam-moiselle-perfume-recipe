# Madam Moiselle (Inspired By) — DIY Perfume Recipe

[![make.fun · u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374](https://make.fun/badge/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374.svg)](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)
[![rank](https://make.fun/badge/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374/hanifestore/madam-moiselle-perfume-recipe/rank.svg)](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)
[![reward](https://make.fun/badge/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374/hanifestore/madam-moiselle-perfume-recipe/reward.svg)](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)

Entry for the make.fun bounty
[How to Make Madam Moiselle Perfume](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)
($2, 8 places, free entry).

## The recipe

> Madam Moiselle (inspired by): 30ml perfume alcohol; drops 3: orange, mandarin, bergamot, orange blossom; 2: Turkish rose, jasmine, ylang ylang, mimosa; 1: patchouli, white musk, vanilla, vetiver, tonka, opoponax. Macerate 4 wks dark. Patch-test; never ingest; avoid eyes/flame.

277 characters of the 280 the gate allows. An original "inspired by"
recreation from the public notes — not the proprietary commercial
formula. All 14 notes are named, in the classic pyramid ratio 3:2:1
(top:heart:base) over 30ml perfume alcohol, with a 4-week dark
maceration and three safety warnings. The judge weighs fidelity first,
then followability, then safety, then vividness, so the characters are
spent in exactly that order.

## Why this recipe (skill QA)

- **Machine (§1.12):** data density — a complete working formula
  (ingredients + proportions + maceration + safety) compressed into
  one 277-character text. Not a joke, not a story: a document you can
  actually make from.
- **Blind bounty (§1.13, "terjadi vs dirakit"):** (a) retellable
  tomorrow without re-reading — yes, "30ml alcohol, 3-2-1 drops,
  macerate 4 weeks, patch-test"; (b) one artifact unique to this
  entry — the 3:2:1 drop pyramid mapped across the exact 14-note
  Madam Moiselle profile; (c) the last sentence is a new fact (three
  safety warnings), not an echo of the setup.
- **Gate correction:** the kit gates entry.txt at 1–280 characters,
  not ~1,000 — the One Perfect Dish lesson (short recipe loses to a
  ~1,000-char one) does not apply here, because the gate forbids it.
  The recipe therefore uses 277 of 280 characters: maximum density
  inside the hard cap.

## Verification (local, 9 Dec 2026)

- Kit: all 8 files in `kit.json` verified against their sha256 (RULES.txt,
  competition.yaml, cli/makefun.mjs, cli/site.json, harness files).
- Gate: entry.txt is 277 characters / 277 bytes (gate: 1–280), pure ASCII,
  all 14 scent notes present (checked by `main.ts` at runtime).
- Determinism: two runs of `node main.ts` produce byte-identical
  `entry.txt`, sha256
  `33d311fd4c00bf1512fe66f83545da287a5240dc95d4276f301d7554e1a3d8b7`.
- Repeatability: the same 3:2:1 template applied to a variant note set
  (one heart note and one base note swapped) still fits the 280-char
  gate and passes validation — the structure generalises, it is not
  tuned to one string.
- No secrets or wallet addresses anywhere in the entry. The only links
  are the three required make.fun badges in this README; `entry.txt`
  itself contains no links at all.

## How it works

`main.ts` (Node 22) validates the recipe — 1–280 characters, no
leading/trailing whitespace, no control characters, and all 14 scent
notes present — then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`). The recipe is a fixed string, so the
program is deterministic: every run produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```
