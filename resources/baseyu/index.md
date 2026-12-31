---
title: Baseyu language resources
---

# Baseyu language resources

Local, git-ignored reference corpus consolidated for LLM agents working on Baseyu support in Bonpala.

## Authority order

1. `word-list.csv` — authority for exact spelling, word class, English glosses, and root-word tags (`Tags: Root Word`).
2. `grammar/baseyu-grammar.md` — primary grammar reference (converted from `Baseyu Grammar.pdf`, co-written by Andrew Meyer and Vicente Costalago).
3. `grammar/baseyu-phrases.md` — common conversational phrases (converted from `Baseyu phrases.pdf`, 2-column extraction).
4. `texts/` — official stories, fables, Tao Te Ching translation, and songs used as reading material and syntax calibration references.

## Lexicon (`word-list.csv`)

- `word-list.csv` — copied from `Baseyu Word List with root words marked - Word List.csv` (11,282 rows); source for `data/baseyu/words.js` via `python3 tools/baseyu/build_words.py`.
- Columns used by `build_words.py`: `Word`, `Class`, `TranslationEng`, `Category`, `Tags`. (The CSV also carries `TranslationJap`, `Translation Spanish`, and `Translation Mandarin Chinese Simplified` for potential future localization.)
- `500-most-common-words.csv` — high-frequency vocabulary list: Baseyu equivalents of `resources/globasa/500-most-common-words.csv` (467 rows; 18 Globasa-only grammatical affixes/particles such as `-cu`, `na`, `ku`, `xor-`, plus the proper noun `Lima`, have no Baseyu counterpart and are omitted). Columns:
  - `Word`, `Class`, `TranslationEng` — copied verbatim from `word-list.csv` (an entry is identified by `Word` + `Class`).
  - `Category` / `Label` — derived with `derive_category()` / `class_label()` from `tools/baseyu/build_words.py` (e.g. `root`, `v`).
  - `English` — the English meaning reused from the Globasa list.
  - `Globasa` — source Globasa word(s); when several Globasa entries share one Baseyu word, `English` and `Globasa` list them in matching `; `-separated order.

## Grammar & phrases (`grammar/`)

| File | Chapter title | Source |
|---|---|---|
| `grammar/01-spelling-and-pronunciation.md` | Spelling and Pronunciation | `Baseyu Grammar.pdf` |
| `grammar/02-morphology-and-nouns.md` | Morphology: Nouns | `Baseyu Grammar.pdf` |
| `grammar/03-syntax.md` | Syntax | `Baseyu Grammar.pdf` |
| `grammar/04-pronouns.md` | Pronouns | `Baseyu Grammar.pdf` |
| `grammar/05-adverbs.md` | Adverbs | `Baseyu Grammar.pdf` |
| `grammar/06-verbs.md` | Verbs | `Baseyu Grammar.pdf` |
| `grammar/07-adjectives.md` | Adjectives | `Baseyu Grammar.pdf` |
| `grammar/08-prepositions.md` | Prepositions | `Baseyu Grammar.pdf` |
| `grammar/09-conjunctions.md` | Conjunctions | `Baseyu Grammar.pdf` |
| `grammar/10-questions.md` | Questions | `Baseyu Grammar.pdf` |
| `grammar/11-numbers.md` | Numbers | `Baseyu Grammar.pdf` |
| `grammar/12-affixes.md` | Affixes | `Baseyu Grammar.pdf` |
| `grammar/13-capitalization.md` | Capitalization | `Baseyu Grammar.pdf` |
| `grammar/14-references-and-flag.md` | References and Flag | `Baseyu Grammar.pdf` |
| `grammar/baseyu-phrases.md` | Baseyu Common Phrases | `Baseyu phrases.pdf` (5p, 2-column extraction) |

## Texts (`texts/`)

| File | Source PDF | Pages |
|---|---|---|
| `texts/kitab-de-dau-maha.md` | `Kitab de Dau Maha.pdf` | 111 |
| `texts/ni-fabula.md` | `Ni fabula - Baseyu Only.pdf` | 12 |
| `texts/fikar.md` | `Fikar.pdf` | 13 |
| `texts/north-wind-and-the-sun.md` | `North Wind and The Sun in Baseyu.pdf` | 1 |
| `texts/schleichers-fable.md` | `Schleicher's fable.pdf` | 1 |
| `texts/lords-prayer.md` | `Lord's Prayer in Baseyu.pdf` | 2 |
| `texts/abito.md` | `Abito.pdf` | 2 |
| `texts/europapa.md` | `Europapa in Baseyu.pdf` | 2 |
| `texts/hudini.md` | `Hudini.pdf` | 3 |
| `texts/kahan-bilu-ju.md` | `Kahan Bilu ju.pdf` | 4 |
| `texts/mas-lau.md` | `Mas Lau.pdf` | 2 |
| `texts/ona-din.md` | `Ona DIn.pdf` | 3 |
| `texts/oruyi.md` | `Oruyi.pdf` | 3 |
| `texts/twinkle-twinkle-little-star.md` | `twinkle twinkle little star in Baseyu.pdf` | 2 |
| `texts/yala-moto.md` | `Yala Moto.pdf` | 2 |

## Authoring & verification tools (`tools/baseyu/`)

```bash
node tools/baseyu/lookup_words.mjs dosta maf pagufikar   # look up words, homonyms, and derivations
node tools/baseyu/lookup_words.mjs --eng friend          # search English glosses -> Baseyu words
node tools/baseyu/check_lexicon.mjs "Mi da baca kitab."  # verify tokens against CSV + affixes + compounds
node tools/baseyu/check_syntax.mjs --rules               # list all 17 syntax/phonotactics rules
node tools/baseyu/check_syntax.mjs "Mi na da kula."      # validate syntax, phonotactics, and spelling
node tools/baseyu/check_syntax.mjs --phrases             # calibrate against grammar/baseyu-phrases.md
node tools/baseyu/check_syntax.mjs --texts               # calibrate against texts/*.md reference corpus
node tools/baseyu/test_syntax.mjs                        # run unit, morphology, corpus, and CLI tests
node tools/baseyu/test_words.mjs                         # validate data/baseyu/words.js and class coverage
node tools/baseyu/validate_curriculum.mjs                # validate curriculum, grammar, tenses, syntax & lexicon
node tools/baseyu/review_challenges.mjs --strict         # strict S1/S2 quality audit on chal-* exercises
```

## Re-running conversion

```bash
python3 tools/baseyu/convert_pdfs.py "/home/afonso/Downloads/Baseyu"
```
