---
title: Globasa language resources
---

# Globasa language resources

Local, git-ignored reference corpus consolidated for LLM agents working on Bonpala.

## Authority order

1. `word-list.csv` — authority for exact spelling, word class, and English glosses.
2. `grammar/` — primary grammar reference (Complete Globasa Grammar, August 2026 edition).
3. `author-notes/` — clarifications by the language author from r/Globasa and official guides. If any note conflicts with `grammar/`, prefer `grammar/`.
4. `stories/` — read-only reading material, quoted verbatim by `read-*` concepts in `data/curriculum.js`.

## Grammar (`grammar/`)

| File | Chapter title |
|---|---|
| `grammar/01-alphabet-and-pronunciation.md` | Alphabet and Pronunciation |
| `grammar/02-content-words.md` | Content Words: Nouns, Verbs, Adjectives and Adverbs |
| `grammar/03-function-words.md` | Function Words: Conjunctions, Prepositions and Function Adverbs |
| `grammar/04-pronouns.md` | Pronouns |
| `grammar/05-correlatives.md` | Correlatives |
| `grammar/06-numbers-and-months.md` | Numbers and Months |
| `grammar/07-verb-forms.md` | Verb Forms |
| `grammar/08-word-order-phrase-structure.md` | Word Order: Phrase Structure |
| `grammar/09-word-order-sentence-structure.md` | Word Order: Sentence Structure |
| `grammar/10-word-formation.md` | Word Formation |
| `grammar/11-truncated-morphemes.md` | Truncated Morphemes |
| `grammar/12-abbreviations.md` | Abbreviations |
| `grammar/13-word-classes.md` | Word Classes |

## Author notes (`author-notes/`)

| File | Original title |
|---|---|
| `author-notes/150-canonical-sentences.md` | 150 Canonical Sentences |
| `author-notes/denloka-hu-vs-hu-denloka.md` | Difference between denloka hu (subordinate clause "where") and hu denloka (relative clause "where") |
| `author-notes/disambiguating-complex-sentences-with-ji.md` | Style - Disambiguating complex sentences with ji |
| `author-notes/echo-object-transitive-verbs.md` | Echo-object transitive verbs |
| `author-notes/fe-folo-ki-vs-ki-fe-folo.md` | Difference between fe folo ki and ki (fe folo) |
| `author-notes/feki-and-fe-folo-ki.md` | Complement Clause: ki |
| `author-notes/focusing-adverbs.md` | focusing adverbs - in particular, especially, mainly, etc. |
| `author-notes/gi-and-cu-with-ambitransitive-verbs.md` | Summary |
| `author-notes/ify-and-ize-words-noun-only-roots.md` | -ify & -ize words - noun-only roots |
| `author-notes/illness-nouns-as-ambitransitive-verbs.md` | Nouns denoting illnesses as ambitransitive verbs of state |
| `author-notes/je-meter-words.md` | -je -meter words |
| `author-notes/se-self-oneself.md` | se- self-, oneself |
| `author-notes/singular-and-plural-nouns.md` | Guidelines for translating and distinguishing between singular and plural nouns |
| `author-notes/singularity-vs-plurality-overuse-of-plu.md` | Singularity vs plurality and the overuse of plu - ban as a case study |
| `author-notes/stative-sen-x-do-vs-passive-be-x.md` | The difference between the stative "sen X-do" and the passive "be-X" |
| `author-notes/technical-terminology-homonyms-or-distinct-roots.md` | Technical terminology - homonyms or distinct roots? |
| `author-notes/translating-ing-words.md` | Translating -ing words |
| `author-notes/verbs-of-placement-with-prepositional-prefixes.md` | Verbs of placement with prepositional prefixes - exdexagi, etc |
| `author-notes/verbs-of-state-and-do-vs-pul-adjectives.md` | Grammar Adjustment - Verbs of State in parallel with Verbs of Feeling; Grammar Addition - Difference between -do and -pul adjectives |
| `author-notes/words-for-tools-root-or-derived.md` | Words for tools - root word or derived word? |
| `author-notes/x-do-vs-be-x-ne.md` | Difference between X-do and be-X-ne |

## Stories (`stories/`)

- `stories/thirty-short-stories-in-globasa.md` — *Thirty Short Stories in Globasa*, sourced from <https://wiki.globasa.net/wiki/Globasawiki:Basataytilari/Thirty_Short_Stories_in_Globasa>.

## Lexicon files

- `word-list.csv` — full official dictionary (9,527 entries); source for `data/words.js`.
- `word-list-sample.csv` — small sample excerpt of the dictionary CSV.
- `500 maxim pimpan genulexi ji fikso — Vocabulary List — Globasa Dictionary.csv` — high-frequency vocabulary list used to prioritize vocabulary rotation.

## Provenance

`grammar/` transcribes the official PDF `ENG_KompletoGramati_mesi8_nyan2026.pdf` (<https://xwexi.globasa.net/eng/gramati/ENG_KompletoGramati_mesi8_nyan2026.pdf>). The Markdown files were built from the official per-chapter Markdown served by `xwexi.globasa.net` and checked word-by-word against the PDF text. Audio, dictionary (`menalari.globasa.net`), and Wikipedia/Wikimedia links were removed, and cross-chapter links were rewritten to local `./NN-*.md` paths.

The February 2025 `gramati-fe-globasa` repository (`books/eng`) is outdated (~3,000 words of drift compared with the August 2026 PDF) and was not used.

### Known upstream changes after the PDF

In `grammar/05-correlatives.md` (`tabellexi`), the live site was updated after the August 2026 PDF; the PDF wording is kept here:

| Correlative | Kept (PDF) | Live site (2026-10-26) |
|---|---|---|
| `moyoto` | `all things` | `they all, all of them` |
| `moyete` | `they all` | `they all, all of them` |
| `alooto` | `some/the other things` | `some, the other things` |
| `aloete` | `some/the other ones, others` | `some, the other ones, others` |
