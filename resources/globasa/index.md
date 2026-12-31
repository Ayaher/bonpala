---
title: Globasa language resources
---

# Globasa language resources

Local, git-ignored reference corpus consolidated for LLM agents working on Bonpala.

## Authority order

1. `word-list.csv` — authority for exact spelling, word class, and English glosses.
2. `grammar/` — primary grammar reference (live *Complete Globasa Grammar* mirrored from <https://xwexi.globasa.net/eng/gramati>).
3. `author-notes/` — clarifications by the language author from r/Globasa and official guides. If any note conflicts with `grammar/`, prefer `grammar/`.
4. `doxo/` — official CC0 Globasa texts mirrored from <https://doxo.globasa.net/> (12 Markdown files, ~1,432 sentences / ~15.3k tokens). Primary positive calibration corpus for `tools/globasa/syntax-lib.mjs` / `tools/globasa/test_syntax.mjs`.
5. `stories/` — community-wiki reading material, quoted verbatim by `read-*` concepts in `data/globasa/curriculum.js` (read-only provenance source; do not treat as primary syntax authority over `doxo/`).

## Grammar (`grammar/`)

| File | Chapter title | Upstream slug | Upstream date |
|---|---|---|---|
| `grammar/01-alphabet-and-pronunciation.md` | Alphabet and Pronunciation | `abece-ji-lafuzu` | `2026-07-21` |
| `grammar/02-content-words.md` | Content Words: Nouns, Verbs, Adjectives and Adverbs | `inharelexi` | `2026-07-24` |
| `grammar/03-function-words.md` | Function Words: Conjunctions, Prepositions and Function Adverbs | `gramatilexi` | `2026-08-03` |
| `grammar/04-pronouns.md` | Pronouns | `pornamelexi` | `2026-08-03` |
| `grammar/05-correlatives.md` | Correlatives | `tabellexi` | `2026-10-26` |
| `grammar/06-numbers-and-months.md` | Numbers and Months | `numer-ji-mesi` | `2026-08-04` |
| `grammar/07-verb-forms.md` | Verb Forms | `falelexili-morfo` | `2026-08-07` |
| `grammar/08-word-order-phrase-structure.md` | Word Order: Phrase Structure | `jumlemonli-estrutur` | `2026-07-24` |
| `grammar/09-word-order-sentence-structure.md` | Word Order: Sentence Structure | `jumleli-estrutur` | `2026-08-08` |
| `grammar/10-word-formation.md` | Word Formation | `lexikostrui` | `2026-07-28` |
| `grammar/11-truncated-morphemes.md` | Truncated Morphemes | `ofkatado-morfomon` | `2026-07-24` |
| `grammar/12-abbreviations.md` | Abbreviations | `kurtogixey` | `2026-07-21` |
| `grammar/13-word-classes.md` | Word Classes | `lexiklase` | `2026-07-21` |

## Updating `resources/globasa/grammar/` from the live site

The official Globasa learning site serves clean Markdown directly when `.md` is appended to the grammar index or any chapter URL:

- Index: <https://xwexi.globasa.net/eng/gramati.md>
- Chapter: `https://xwexi.globasa.net/eng/gramati/<slug>.md`

To check for or apply upstream updates:

1. **Preview changes** without modifying local files:
   ```bash
   python3 tools/globasa/sync_grammar.py --diff
   ```
   (Use `--check` for a summary only; both exit `1` if any chapter differs or is missing, `0` if up to date.)
2. **Apply the sync**:
   ```bash
   python3 tools/globasa/sync_grammar.py
   ```
3. **What the script automates:** strips the Grav site footer/navigation and duplicate `[](#)#` heading, drops audio (`.mp3`/`.ogg`/`.wav`), dictionary (`menalari.globasa.net`), and Wikipedia/Wikimedia links, rewrites cross-chapter links to local `./NN-*.md` paths, verifies local link targets and single-H1 structure, and preserves each chapter's upstream `title` and `date` in YAML front matter.
4. **If the script warns about added or removed chapter slugs** on `gramati.md`, update `CHAPTERS` in `tools/globasa/sync_grammar.py` and the table above in `resources/globasa/index.md`.
5. **After updating `resources/globasa/grammar/`**, review the `--diff` output for substantive grammar changes and check whether `data/globasa/grammar.js`, `data/globasa/tenses.js`, or `data/globasa/curriculum.js` need corresponding updates (and update the `Upstream date` column above).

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

## Doxo corpus (`doxo/`)

Official CC0 literary, historical, and folktale texts downloaded as Markdown from <https://doxo.globasa.net/> (12 files, ~1,432 sentences / ~15,353 cleaned tokens; ~99.55% known lowercase lexicon coverage). Preferred over `stories/` as the positive regression/calibration corpus for `tools/globasa/syntax-lib.mjs` (`node tools/globasa/check_syntax.mjs --doxo`):

- `doxo/alo-folklorli-hikaye.md` — *Alo Folklorli Hikaye*
- `doxo/alo-hikaye.md` — *Alo Hikaye*
- `doxo/fabula-fal-esopo.md` — *Fabula fal Esopo*
- `doxo/globatotal-deklaradoku-tem-insanli-haki.md` — *Globatotal Deklaradoku tem Insanli Haki*
- `doxo/hikaye-fal-sarin-ci.md` — *Hikaye fal Sarin Ci*
- `doxo/hikaye-fal-vanege.md` — *Hikaye fal Vanege*
- `doxo/hin-din-in-histori.md` — *Hin Din in Histori*
- `doxo/jaxnedin.md` — *Jaxnedin*
- `doxo/pearili-hikaye.md` — *Hikaye fe Peari*
- `doxo/poema-fal-sarin-ci.md` — *Poema fal Sarin Ci* (poetry)
- `doxo/ruhologili-literatur.md` — *Ruhologili Literatur*
- `doxo/siri-logane-tutum.md` — *Siri-logane Tutum, fal Edgar Allan Poe*

## Stories (`stories/`)

- `stories/thirty-short-stories-in-globasa.md` — *Thirty Short Stories in Globasa*, sourced from <https://wiki.globasa.net/wiki/Globasawiki:Basataytilari/Thirty_Short_Stories_in_Globasa>.

## Lexicon files

- `word-list.csv` — full official dictionary (9,527 entries); source for `data/globasa/words.js`.
- `word-list-sample.csv` — small sample excerpt of the dictionary CSV.
- `500-maxim-pimpan-genulexi-ji-fikso.csv` — high-frequency vocabulary list used to prioritize vocabulary rotation.
- `bonpala_agent_specification_advanced_globasa_exercise_generation.md` — authoring specification for advanced Globasa Challenge concepts (`chal-*`).

## Provenance

`grammar/` mirrors the live per-chapter Markdown served directly by `xwexi.globasa.net` (via `tools/globasa/sync_grammar.py`), superseding the earlier `ENG_KompletoGramati_mesi8_nyan2026.pdf` snapshot so post-PDF upstream corrections (such as the October 2026 correlative table clarifications) are reflected directly.
