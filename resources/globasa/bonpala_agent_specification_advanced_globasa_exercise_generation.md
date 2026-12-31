# Bonpala — LLM Agent Specification for Generating Advanced Globasa Exercises

## 1. Mission & Pedagogical Shift

This document instructs an LLM agent working inside the **Bonpala** repository on how to author **grammatically valid, vocabulary-rich, high-difficulty Globasa exercises** and integrate them safely into `data/globasa/curriculum.js`.

### What We Are Fixing

Existing non-reading exercises rely heavily on isolated beginner sentences copied from the grammar and rote English-to-Globasa translations or metalinguistic trivia (*"What is an adjective phrase?"*). The goal is **practical reading and writing fluency in Globasa**, not memorizing linguistic jargon.

### Core Design Mandates

1. **Zero Metalinguistic Jargon in Questions:** Do not ask the learner to label parts of speech or clause types (e.g., *"Which word is an adverb?"*, *"Which sentence has an object relative clause?"*). Test those exact structures through **meaning, inference, and usage** instead. Brief grammatical explanations belong in the post-answer `explanation` field, never as the test item itself.
2. **All-Globasa Interpretive MCQs:** Multiple-choice questions must center on a **short, coherent Globasa passage** (2–4 interconnected sentences, mini-dialogue, note, or micro-narrative) followed by **five full-sentence alternatives written entirely in Globasa** (wrapped in `{{...}}` per Bonpala's markup contract).
3. **Complex, Natural Globasa Sentences:** Default to **Complexity Level 3 or higher** (see Section 3). Do not write trivial Level 1 sentences (*"Bwaw sen lil."*) unless explicitly authoring an introductory alphabet/noun concept.
4. **Vocabulary Growth Beyond Textbook Clichés:** Actively cycle high-frequency roots and affixes from `resources/globasa/500-maxim-pimpan-genulexi-ji-fikso.csv` and `resources/globasa/word-list.csv`. Avoid overusing the same handful of beginner nouns (`kitabu`, `pingo`, `bwaw`, `myaw`) across consecutive exercises.
5. **Zero Hallucinated Globasa:** Every single Globasa root, affix, word class, and syntactic rule must be verified against the repository's local ground-truth files before writing to `data/globasa/curriculum.js`.

---

## 2. Ground Truth & Verification-First Generation Pipeline

LLMs frequently hallucinate constructed languages by bleeding Esperanto, Ido, Interlingua, Spanish, or English syntax into Globasa (inventing roots, adding `-s` plurals, dropping `sen` or resumptive `da`, or misusing verb transitivity). **Never generate Globasa from memory alone.**

### 2.1 Local Sources of Truth in This Repository

Always consult these local files before and during authoring:

| Local File / Directory | Role in Agent Workflow |
|---|---|
| `resources/globasa/word-list.csv` | **Authoritative lexicon** (9,527 entries). Must be queried for exact spelling, `WordClass`, and `TranslationEng`. |
| `resources/globasa/500-maxim-pimpan-genulexi-ji-fikso.csv` | Local high-frequency list used to prioritize vocabulary rotation. |
| `resources/globasa/grammar/` | Live-synced Markdown of the official *Complete Globasa Grammar* from `xwexi.globasa.net` (refresh via `python3 tools/sync_grammar.py`) — authority for syntax, clause structure, tenses, correlatives, and derivation. |
| `resources/globasa/author-notes/` | Author's follow-up nuance notes (`-ing`, `plu`/number, stative vs. passive, `-gi`/`-cu`, `(fe)ki`, `hu denloka` vs. `denloka hu`, `ji` parsing, 150 canonical sentences). |
| `data/globasa/grammar.js` & `data/globasa/tenses.js` | Structured, machine-readable summaries of Globasa grammar and all 15 verb tenses already in the repo. |
| `resources/globasa/stories/thirty-short-stories-in-globasa.md` | **Read-only provenance source** for the `reading` area (`read-*`). Do **not** alter `read-*` exercises with non-verbatim text; `tools/globasa/validate_curriculum.mjs` enforces strict verbatim matching on `read-*`. |
| `ARCHITECTURE.md` | Exact app schemas, `{{...}}` marker rules, `dyn` invariants, and test commands. |

### 2.2 Mandatory 5-Stage Generation Workflow

Execute these five stages in order for every batch of exercises:

#### Stage 1 — Semantic & Structural Blueprint (English + Pattern Plan)
Before writing any Globasa:
1. Pick the target concept, complexity level (L2–L5), MCQ archetype (Section 4), and 3–6 target vocabulary items from `resources/globasa/500-maxim-pimpan-genulexi-ji-fikso.csv` and `resources/globasa/word-list.csv`.
2. Draft the **meaning** of the passage, question, correct answer, and four distractors in English.
3. Map each sentence to an explicit Globasa structural template from Section 3 (subordination depth, tense/aspect markers, relative/adverbial clauses).

#### Stage 2 — Mandatory `resources/globasa/word-list.csv` Lookup & Word-Class Audit
Query `resources/globasa/word-list.csv` programmatically (via Python or Node) for **every** intended word. Check BOTH the form AND the `WordClass` column:

| CSV Class Code | Meaning | Hard Syntactic Rule |
|---|---|---|
| `b` | Noun/Verb (general) | Acts as noun or verb by position. Requires `sen` before non-verbal predicates. |
| `b.oj` | Transitive verb (`v.tr`) | Direct object follows **immediately without a preposition** (`gibe karta`, `bujo mahi`, `intizar bus`). Recipient uses `tas`. |
| `b.nenoj` | Intransitive verb (`v.intr`) | **Cannot** take a bare direct object. Destinations use `cel` (`idi cel eskol`); locations use `in`/`fe`/`per`/`bax` (`side per kursi`). |
| `b.oro` | Ambitransitive verb (`v.ambi`) | Check whether subject is agent or experiencer/patient (`Filme le interes mi` vs. `Mi interes tem filme`; `Dwer le bukacu` vs. `Te le buka dwer`). |
| `t` | Adjective / Adverb (`adj/adv`) | Precedes the noun as adjective (`meli kamisa`); precedes verb or follows objectless verb as adverb (`Te lala meli`). |
| `m` | Pure adverb (`adv`) | Modifies verbs/clauses (`pimpan`, `jaledin`, `haji`, `ible`), never directly modifies a noun without derivation. |
| `d` | Determiner (`det`) | **Must** precede a noun (`hin`, `den`, `ban`, `moy`, `nil`, `alo`, `sama`, `ke`). Standing alone requires `-to`/`-te`/`-oto`/`-ete`. |
| `p` | Preposition (`prep`) | Introduces a noun phrase or `na`-infinitive (`in`, `fe`, `cel`, `tas`, `ton`, `yon`, `fal`, `wal`, `dur`, `lefe`, `xafe`). |
| `l` | Conjunction (`conj`) | Joins phrases or clauses (`ji`, `or`, `mas`, `ki`, `hu`, `feki`, `koski`, `durki`, `eger`, `celki`). |

**Productive Derivation Rule:** Prefer words that already appear verbatim in `resources/globasa/word-list.csv`. Only form an unlisted derived word if it strictly follows official Globasa affix rules (`-gi`, `-cu`, `-ne`, `-do`, `-pul`, `-kal`, `-ible`, `-yen`, `-li`, `-mo`, `du-`, `be-`, `xor-`, `fin-`, `nen-`, `day-`, `lil-`, `fem-`, `man-`) on a verified CSV root, and log it in your linter allowlist for review.

#### Stage 3 — Globasa Assembly & 15-Point Anti-Interference Audit
Before accepting any drafted Globasa sentence, verify it against the 15 most frequent LLM failure modes:

| # | Common LLM Mistake | Wrong Example | Mandatory Globasa Rule & Correction |
|---|---|---|---|
| 1 | Negation before tense | `*Mi no le kari ovo.` | Tense/mood precedes `no`: **`Mi le no kari ovo.`** (Exception: negating a specific phrase rather than the verb.) |
| 2 | Dropping resumptive `da` in subject relatives | `*Femixu hu lubi mi` | Obligatory `da` after `hu`: **`Femixu hu da lubi mi`** |
| 3 | Dropping resumptive `da` in object relatives | `*Kitabu hu mi le kari` | Keep SVO and place `da` in object slot: **`Kitabu hu mi le kari da`** |
| 4 | Using `tesu` instead of `dasu` in relatives | `*manixu hu tesu sodar` | Use resumptive possessive `dasu`: **`manixu hu dasu sodar`** |
| 5 | Confusing `hu denloka` and `denloka hu` | `*Hay dinidom hu denloka mi ogar` (means "I live in churches") | Relative place modifying noun = `hu denloka` / `hu in da`; adverbial "where" clause = **`denloka hu`** (can front). |
| 6 | Confusing `ki`, `feki`, and `hu` | `*Mi jixi hu yu ata.` | Complement clause = **`ki`**; appositive/compact noun clause = **`feki`**; relative clause = **`hu` + resumptive**. |
| 7 | Omitting copula `sen` | `*Misu sodar daymo hox.` | Standard written Globasa requires **`sen`** before noun, adjective, prepositional, and `ki`-clause predicates. |
| 8 | Bare determiner standing alone | `*Moy pawbu.` / `*Hin sen neo.` | Determiners need a noun; pronouns need `-to`/`-te`: **`Moyte pawbu.` / `Hinto sen neo.`** |
| 9 | Using `du-` gerund with a direct object | `*Dulala meli lala sen bon.` | Keeping a direct object requires infinitive `na`: **`Na lala meli lala sen bon.`** (`du-` is for objectless gerund nouns). |
| 10 | Confusing state (`sen X-do`) vs. passive (`be-X`) | `*Dwer le sen klosido fal te.` | State = **`sen klosido`**; event with agent (`fal`) = **`beklosi fal te`**. |
| 11 | Confusing `tesu` and reflexive `sesu` | `*Te xerca tesu tiketo.` (means someone else's!) | Subject's own possession = **`sesu`**; another person's = **`tesu`**. Reflexive object = **`se`**. |
| 12 | Confusing `max`/`min` with `maxmo`/`minmo` | `*maxmo kitabu kom yu` | Nouns/verbs take **`max`/`min`**; adjectives/adverbs take **`maxmo`/`minmo`**. |
| 13 | Ambiguous `ji` after a noun phrase | `Mama lala meli lala ji danse.` | When switching from an NP object to a new VP after `ji`, insert the subject pronoun or repeat the tense marker: **`... ji te danse`** or **`... ji le danse`**. |
| 14 | Adding English articles or `-s` plurals | `*un bwaws` | No articles; no plural suffix. Use bare root by default; use `plu` only when plurality carries new information, and `un` only to emphasize "one / a certain". |
| 15 | Wrong tense in `eger` conditionals | `*Eger mi xa hare pesa, mi ger kari to.` | Counterfactual/hypothetical `eger` clause uses bare verb (or past `le`), main clause uses **`ger`** / **`ger le`**: **`Eger mi hare pesa, mi ger kari to.`** |

#### Stage 4 — Automated Token-Level Lexicon Linter (Required Script Check)
Before writing exercises to `data/globasa/curriculum.js`, run a local token checker against `resources/globasa/word-list.csv` on every Globasa string (`passage`, all-Globasa `options`, `answer`, `accept`, completed `fill` sentences).

**Verification logic the agent should execute (Node.js or Python):**
1. Load all `Word` entries (lowercased) from `resources/globasa/word-list.csv` into a `Set`.
2. Extract all Globasa text blocks from candidate exercises (stripping punctuation, digits, and proper character names explicitly declared in a small per-lesson allowlist such as `Ana`, `Sam`, `Bela`, `Tim`).
3. For each token:
   - Pass immediately if `token` is in `wordListSet`.
   - Else check if `token` splits into a valid hyphenated compound whose parts are in `wordListSet` or valid Globasa affix + root derivation (e.g., `be-`, `du-`, `xor-`, `fin-`, `nen-`, `day-`, `lil-`, `fem-`, `man-`, `-gi`, `-cu`, `-ne`, `-do`, `-pul`, `-kal`, `-ible`, `-yen`, `-li`, `-mo`, `-ya`).
   - **Flag and reject any unknown token.** Replace it with a verified CSV word or verified official derivation. **Zero unverified tokens may ship.**

#### Stage 5 — Blind Back-Translation & Single-Key Ambiguity Audit
For every completed item:
1. Read **only** the Globasa `passage` and the five Globasa `options` (ignoring your English draft).
2. Translate them literally into English.
3. Verify:
   - Does the passage actually prove the intended correct option without unstated assumptions?
   - Could **any** distractor accidentally be true under unmarked Globasa number (singular vs. plural) or gender-neutral `te`? If yes, tighten the passage or distractor.
   - Do the options avoid verbatim copy-pasting from the passage (so the learner cannot guess by matching words without understanding)?

---

## 3. Globasa Complex Sentence Pattern Specification (Levels 1–5)

This section adapts multi-dimensional sentence complexity directly to **native Globasa morphosyntax**. Use these verified blueprints to cut trial-and-error and systematically control exercise difficulty.

### 3.1 Four Dimensions of Complexity in Globasa

1. **Clause Structure:** Simple → Compound (`ji`, `mas`, `or`) → Complex (main + dependent) → Compound-Complex (2+ independent + 1+ dependent).
2. **Subordination / Recursion Depth:**
   - **Depth 0:** Single clause or coordinated main clauses only.
   - **Depth 1:** One dependent clause directly inside the main clause (`Mi jixi [ki te le awidi].`).
   - **Depth 2:** A dependent clause embedded inside another dependent clause (`Mi jixi [ki doste [hu da le ata] le wanji sesu karta].`).
   - **Depth 3+:** Three or more nested clause layers (`Fe hataya ki alimyen le loga [ki estudiyen [hu da le fini eksame] xa cudu tiketo], nilte le preata [lefe ki darsu le xoru].`).
3. **Morphosyntactic Density:** Stacking relatives, compound tenses/aspects, passives, participial/infinitive phrases, indirect questions, and contrastive/concessive subordinators.
4. **Quantitative Targets:**
   - **Level 3:** 12–22 words; ≥ 2 clauses; depth 1–2; ≥ 2 morphosyntactic features.
   - **Level 4:** 18–30 words; ≥ 3 clauses; depth 2–3; ≥ 3 morphosyntactic features.
   - **Level 5:** 24–40 words; ≥ 4 clauses; depth 3+; ≥ 4 morphosyntactic features.

### 3.2 Verified Globasa Morphosyntactic Feature Bank

All templates and examples below use verified `resources/globasa/word-list.csv` roots and official grammar rules.

#### A. Relative & Descriptive Clauses
| Construction | Pattern | Verified Example |
|---|---|---|
| Subject relative | `N hu da [VP]` | `Alimyen hu da le gibe harita tas mi ogar ner fe parke.` |
| Object relative | `N hu [S V] da` | `Mesaje hu mi le irsal da jaledin no le preata cel te.` |
| Oblique / Prep relative | `N hu [S V ... prep] da` | `Kafedom hu imi le randevu in da nun sen klosido.` |
| Possessive relative | `N hu dasu [N VP]` | `Femyen hu dasu bete xwexi in hin eskol ergo in banko.` |
| Adverbial relative (place/time/manner/reason) | `N hu [clause] denloka / denwatu / denmaner / denseba` | `Kitabudom hu mi pimpan xwexi denloka xa klosi fe satu 7.` |
| Compact relative / appositive | `N feki [clause]` | `Mi no suki maner feki kwanliyen le jawabu misu swal.` |
| Non-specific relative | `to hu [clause] da` / `te hu da [VP]` | `Am gibe tas mi to hu yu le ewreka da in kaxa.` |
| Non-restrictive relative | `N, hu da / hu ... da, [VP]` | `Misu sodar, hu da le trasogar cel xaher jaledin, nun xerca neo ergo.` |

#### B. Complex Tenses, Aspects & Moods
| Form | Marker | Verified Example |
|---|---|---|
| Past progressive | `le nun V` | `Mi le nun koki supa, denwatu hu misu doste le ata.` |
| Present perfective | `nun le V` | `Imi nun le diskusi total plani, fe folo imi abil na xoru.` |
| Past perfective | `le le V` | `Denwatu hu bus le preata, estudiyen le le idi cel ogar.` |
| Future perfective | `xa le V` | `Lefe ki yu ruata of xaher, mi xa le safegi total kamer.` |
| Future progressive | `xa nun V` | `Jaxadin fe soba, imi xa nun intizar yu in kafedom.` |
| Past prospective (unfulfilled/planned) | `le xa V` | `Te le xa kari neo tiketo, mas dukan le le klosicu.` |
| Immediate past / future | `jale V` / `jaxa V` | `Te jale fini sesu darsu ji te jaxa awidi ex eskol.` |
| Habitual / durative | `du-V` | `Denwatu hu mi le sen juni, mi le dudoxo gazeta ton misu patre.` |
| Conditional present / past | `eger ... ger V` / `ger le V` | `Eger te le memori harita, imi ger le ewreka dukan maxmo velosi.` |
| Mandative subjunctive | `V ki S am V` | `Medisyen le loga ki bimar yen am rahatu dur tiga din.` |

#### C. Passive Voice & Stative Distinctions
| Construction | Pattern | Verified Example |
|---|---|---|
| Passive event (with agent) | `S [tense] be-V fal Agent` | `Janela le bekasiro fal vento, no fal nini.` *(Note: verify root `kasiru` → `bekasiru`!)* |
| Passive active-process modifier | `N be-V-ne fal Agent` | `Plani bediskusine fal kwanliyen xa alogi imisu ergo.` |
| Stative / resultative predicate | `S [tense] sen V-do` | `Dwer le sen klosido, denwatu hu imi le preata.` |
| Post-nominal complex adjective | `N V-do fal Agent` | `Karta eskrido fal misu femsodar le awcu of kaxa.` |
| Inherent (`-pul`) vs. caused (`-do`) state | `sen X-pul` vs. `sen X-do` | `Te sen pilodo xafe lungo ergo, no sol pilopul.` |

#### D. Non-Finite & Participial Constructions
| Construction | Pattern | Verified Example |
|---|---|---|
| Simultaneous participle ("while doing") | `fe na V` | `Te le sungay sesu peda fe na pawbu pas parke.` |
| Perfect participle ("having done") | `fe na le V` | `Fe na le doxo total mesaje, te le karar na no jawabu.` |
| Negative participle ("without doing") | `wal na V` | `Te le awidi ex ofisikamer wal na loga he ban lexi.` |
| Purpose infinitive ("in order to") | `cel na V` | `Imi le xoru fe soba cel na evita day bus-problema.` *(Check CSV for `evita`!)* |
| Instrumental infinitive ("by doing") | `yon na V` | `Te le hala problema yon na swal tas sofipul jara.` |
| Infinitive subject with object | `Na V Obj sen Adj` | `Na xwexi neo basa sen katina, mas to sen daymo faydapul.` |

#### E. Complex Adverbial & Indirect-Question Subordinators
| Relation | Subordinator | Verified Example |
|---|---|---|
| Concession ("although / even though") | `fe hataya ki` | `Fe hataya ki barix le sen bala, imi le anda cel kitabudom.` |
| Contrast ("whereas") | `fe kompara ki` | `Misu sodar pimpan jagecu fe soba, fe kompara ki mi suki na somno lungo.` |
| Simultaneity ("while") | `durki` | `Durki matre le nun koki supa, nini le safegi mesa.` |
| Anteriority / Posteriority | `lefe ki` / `xafe ki` | `Lefe ki tren le awidi, Ana le xorjui ki te le wanji sesu bao.` |
| Starting point / Limit | `xorfe ki` / `finfe ki` | `Te le intizar in kafedom finfe ki tesu doste le preata.` |
| Cause / Consequence | `koski` / `fe folo ki` | `Fe folo ki bus le preata dyer, imi le sonxi xoru de filme.` |
| Degree + Result ("so ... that") | `daydenmo Adj (fe folo) ki` | `Ergo le sen daydenmo katina fe folo ki nilte le fini to fe sama din.` |
| Purpose ("so that") | `celki` | `Te le pala hanman celki moy estudiyen abil na aham.` |
| Proportional ("the more ... the more") | `folki maxmo ..., maxmo ...` | `Folki maxmo yu abyasa na doxo, maxmo asan basa sencu.` |
| Indirect content question | `V ku [clause with ke-]` | `Mi no jixi ku misu doste le hifazi tiketo keloka.` |
| Indirect yes/no question | `V kama [clause]` / `V ku kam [clause]` | `Te le swal kama dukan xa resta bukado fe axam.` |

---

### 3.3 Globasa Complexity Levels (L1–L5)

**Default Rule:** Unless specifically authoring a beginner `foundations` item, generate **Level 3 or higher**.

#### Level 1 — Basic *(Avoid unless explicitly requested)*
- **Structure:** Simple or basic compound (`ji`, `mas`).
- **Depth:** 0. Simple present/past/future (`le`, `xa`).
- **Model:** `Misu doste le kari roti ji te le glu cay.` *(10 words; depth 0)*

#### Level 2 — Lower Intermediate
- **Structure:** Complex (1 dependent clause: simple relative `hu da`/`hu ... da` OR 1 adverbial clause `koski`/`denwatu hu`/`eger`).
- **Depth:** 1.
- **Model:** `Karta hu mi le irsal da jaledin no le preata cel misu matre.`
  - *Depth 1 | Features:* object relative (`hu ... da`), past negation (`le no`), `cel`.

#### Level 3 — Intermediate *(Baseline for grammar drills)*
- **Structure:** Complex or compound-complex.
- **Depth:** Up to 2 (1 relative + 1 complement/adverbial clause, OR 2 adverbial clauses).
- **Features:** ≥ 2 (e.g., compound tense `le nun`/`nun le`, `fe na`, reflexive `sesu`, indirect question `ku`/`kama`).
- **Model:** `Fe hataya ki alimyen le xomin darsu dua mara, estudiyen hu da le preata dyer no le aham ku ete ingay na fale keto.`
  - *24 words | Depth 2 | Features:* concessive `fe hataya ki`, subject relative `hu da`, past negation `le no`, indirect question `ku ... keto`, modal `ingay na`.

#### Level 4 — Advanced *(Target for interpretive MCQs & nuance/syntax/relative lessons)*
- **Structure:** Compound-complex.
- **Depth:** 2–3.
- **Features:** ≥ 3 (relative clause + nominal/adverbial clause + passive `be-` OR participle `fe na (le)` OR compound tense `le le`/`xa le`/`le xa`).
- **Model:** `Fe na le xorjui ki tiketo hu te le kari da jaledin le awcu of sesu bao, Ana le ruata cel dukan, mas dwer le le beklosi fal kwanliyen.`
  - *29 words | Depth 3 | Features:* perfect participle `fe na le`, complement `ki`, object relative `hu ... da`, reflexive `sesu`, past perfect passive `le le beklosi fal`.

#### Level 5 — Advanced Dense *(Target for high-level reading/immersion passages & mastery checks)*
- **Structure:** Dense compound-complex with nested clauses and contrastive discourse structure.
- **Depth:** 3+.
- **Features:** ≥ 4 (non-restrictive relative + concessive/conditional/temporal adverbial + compound tense/conditional `ger le` + passive or non-finite phrase + `sesu`/`tesu` or `denloka hu`/`hu denloka` contrast).
- **Model:** `Eger kwanliyen, hu dasu ofisikamer sen in sama baytu, le memori na irsal mesaje lefe ki darsu le xoru, estudiyen ger le no intizar dur dua satu in kafedom feki imi le randevu jaledin.`
  - *35 words | Depth 3 | Features:* conditional `eger ... ger le`, non-restrictive possessive relative `hu dasu`, temporal `lefe ki`, past conditional negation `ger le no`, compact relative `feki`.

### 3.4 Difficulty Calibration Across Bonpala Areas

| Bonpala Area | Target Complexity | Guidance |
|---|---|---|
| `foundations` | L2–L3 | Keep morphology clear, but embed rules inside realistic 2-sentence situations rather than isolated fragments. |
| `word-classes`, `syntax`, `tenses`, `correlatives` | L3–L4 | Force the learner to parse tense-aspect order, transitivity, correlative rows, and SVO boundaries inside full multi-clause texts. |
| `relatives`, `vocabulary`, `nuances` | L4–L5 | Use rich 3–4 sentence passages with nested clauses, synonym paraphrases, and subtle Globasa traps (`hu denloka` vs. `denloka hu`, `sen X-do` vs. `be-X`, `sesu` vs. `tesu`). |
| New Advanced / Immersion Areas (optional) | L4–L5 | Full all-Globasa prompts, passages, and options; multi-paragraph micro-texts (up to 4 sentences). |
| `reading` (`read-*`) | **Do not alter** | Protected by strict verbatim provenance checks in `tools/globasa/validate_curriculum.mjs`. |

---

## 4. All-Globasa Interpretive MCQ Design System

To eliminate shallow "translate this sentence" MCQs and metalinguistic trivia, every upgraded concept must use **passage-based interpretive MCQs whose five options are written entirely in Globasa**.

### 4.1 Anatomy of an All-Globasa Interpretive MCQ

- **`passage`** *(required, pure Globasa, NO `{{...}}` markers)*: 2–4 natural, cohesive Globasa sentences (typically 90–260 characters) containing a concrete scenario, twist, temporal sequence, or contrast.
- **`prompt`**:
  - **Standard mode:** Concise English or Globasa question asking about meaning, inference, cause, sequence, or pragmatic fit.
  - **Full-immersion mode (recommended for L4–L5 & advanced concepts):** Prompt written in Globasa as plain text (no `{{...}}` markers), e.g., `"Keto sen sati fol hin texto?"`, `"Keseba te le no idi cel randevu?"`, `"Ke jumle maxim bon duregi hin hikaye?"`. *(Ensure every prompt stays globally unique across `data/globasa/curriculum.js` by including a specific character name, place, or topic!)*
- **`options`** *(exactly 5 strings, each a complete Globasa sentence wrapped in `"{{...}}"`)*:
  - Per `ARCHITECTURE.md` §16.1, an option that is entirely Globasa **must** be wrapped in a single `{{...}}` pair: `"{{Te le no kari tiketo koski dukan le sen klosido.}}"`.
  - Every option must end with terminal punctuation (`.`, `!`, or `?`) and have at least two words.
  - **Anti-Copy-Paste Rule:** The correct option must **paraphrase** the passage (using synonyms, passive/active flips, or logical deduction) rather than repeating a sentence verbatim.
- **`explanation`** *(English with `{{Globasa}}` markers)*: Clearly explains *why* the key follows from the passage and pinpoints the exact grammar/vocabulary trap in the strongest distractors.

---

### 4.2 Eight High-Rigor All-Globasa Question Archetypes

Rotate across these eight archetypes inside each lesson so no two consecutive MCQs feel repetitive.

#### Archetype 1 — Implication & Causal Inference (CSAT / ENEM Style)
*Tests deep reading of cause, negation, concession (`fe hataya ki`), and unfulfilled intent (`le xa`).*

```json
{
  "id": "example-arch-1",
  "type": "mcq",
  "passage": "Misu doste le xa ata cel misu baytu fe axam, mas denwatu hu te le nun intizar bus, bala barix le xoru. Fe hataya ki te le hare harita, te le karar na ruata cel sesu ogar ji te le irsal mesaje tas mi.",
  "prompt": "Keseba doste le no preata cel baytu de palayen?",
  "options": [
    "{{Te le desidi na awidi cel sesu ogar koski bala barix le xoru durki te le intizar bus.}}",
    "{{Te le sonxicu in xaher koski te le wanji sesu harita in baytu.}}",
    "{{Te le no vole na randevu palayen, fe folo te le no irsal he ban mesaje.}}",
    "{{Bus le preata velosi, mas palayen le no sen in sesu baytu fe axam.}}",
    "{{Te le preata cel baytu de palayen xafe ki barix le esto.}}"
  ],
  "correct": 0,
  "explanation": "The passage uses {{le xa ata}} (intended to come) contrasted with {{mas}} and {{bala barix le xoru}} (heavy rain started while waiting for the bus), causing the friend to return home ({{ruata cel sesu ogar}}). Note: verify {{desidi}} vs. {{karar}} against resources/globasa/word-list.csv before shipping—use {{karar}} if {{desidi}} is not in the CSV."
}
```
*(Agent reminder: Notice the note in the explanation! Always verify every synonym like `karar` against `resources/globasa/word-list.csv` in Stage 2/4—never guess a Romance cognate!)*

#### Archetype 2 — True / False Paraphrase Verification
*Tests precision across multiple facts, temporal order (`lefe ki`/`xafe ki`), and state vs. event without reusing the passage's wording.*

```json
{
  "id": "example-arch-2",
  "type": "mcq",
  "passage": "Lefe ki darsu le xoru, alimyen le buka moy janela koski kamer le sen godomo termopul. Mas xafe un satu, vento le sencu bardi, ji un estudiyen hu da le side ner fe janela le klosi to.",
  "prompt": "Ke frase sen sati fol hin texto tem darsukamer?",
  "options": [
    "{{Un estudiyen le klosi janela xafe ki klima in kamer le sencu maxmo bardi.}}",
    "{{Alimyen le klosi moy janela lefe ki darsu le xoru koski kamer le sen bardi.}}",
    "{{Nilte le klosi janela dur total darsu, fe hataya ki vento le sen bardi.}}",
    "{{Alimyen le buka janela xafe un satu koski estudiyen le ganjon termopul.}}",
    "{{Estudiyen hu da le side teli fe janela le buka to denwatu hu darsu le fini.}}"
  ],
  "correct": 0,
  "explanation": "The teacher opened the windows before class ({{lefe ki darsu le xoru}}) because the room was too hot; after an hour the wind turned cold and a student sitting near a window closed it."
}
```

#### Archetype 3 — Logical Continuation (Discourse Cohesion)
*Tests understanding of pronouns, tense trajectory, and pragmatic consequence by choosing the single natural next sentence.*

```json
{
  "id": "example-arch-3",
  "type": "mcq",
  "passage": "Dur tiga din, Sam le dayergo cel na fini sesu projeto lefe ki kwanliyen ruata of xaher. Nundin fe soba, te nun le irsal finido raporti, ji te ganjon daymo pilodo.",
  "prompt": "Ke jumle maxim bon duregi hin hikaye tem Sam?",
  "options": [
    "{{Fe folo, te karar na rahatu dur total axam ji na somno lefe sesu pimpan satu.}}",
    "{{Fe folo, te musi na xoru sesu projeto nun koski te le nilwatu ergo fe to.}}",
    "{{Denwatu, kwanliyen le loga ki Sam no le irsal he ban raporti.}}",
    "{{Sam le no fini projeto, fe hataya ki te le no ganjon pilodo.}}",
    "{{Fe folo, Sam xa idi cel ofisikamer cel na xerca kwanliyen hu da le no awidi.}}"
  ],
  "correct": 0,
  "explanation": "{{Nun le irsal}} (has sent) confirms the work is finished, and {{daymo pilodo}} (very tired) makes resting early the only coherent continuation. (Verify {{raporti}} against resources/globasa/word-list.csv; substitute {{mesaje}} or {{kitabu}} if absent.)"
}
```

#### Archetype 4 — Pragmatic Dialogue Response
*Tests indirect questions (`kama`/`ku`), polite imperatives (`kam yu am`), conditionals (`eger ... ger`), and conversational logic.*

```json
{
  "id": "example-arch-4",
  "type": "mcq",
  "passage": "Ana: \"Kam yu jixi kama kitabudom xa resta bukado finfe satu 8 nundin? Mi haja na ewreka historili novela lefe misu eksame jaxadin.\" — Beni: \"___\"",
  "prompt": "Ke jawabu de Beni sen maxim nasibune in hin dialogo?",
  "options": [
    "{{To xa klosi fe satu 6 nundin, fe folo yu ingay na idi denloka nun.}}",
    "{{Si, mi le kari novela in dukan jaledin, mas mi no suki kafe.}}",
    "{{No, mi no jixi ku yu ogar keloka, mas misu eksame sen asan.}}",
    "{{Kitabudom le klosicu jaledin, fe folo yu xa abil na idi denloka fe satu 9.}}",
    "{{Am no wanji na koki supa, koski kitabudom sen daymo teli fe nahir.}}"
  ],
  "correct": 0,
  "explanation": "Ana asks whether ({{kama}}) the library stays open until 8 so she can find a book before tomorrow's exam. Only the first reply directly answers the closing time and gives actionable advice ({{ingay na idi}})."
}
```

#### Archetype 5 — Structural Paraphrase Equivalence (Same Meaning, Different Grammar)
*Forces mastery of Globasa's structural transformations (active ↔ passive `be-`, `fe na` ↔ `xafe ki`, `maxmo ... kom` ↔ `minmo ... kom`, `le du-... mas nun no` ↔ `no haji`) with zero grammatical jargon.*

```json
{
  "id": "example-arch-5",
  "type": "mcq",
  "passage": "Misu femsodar le dudanse moy safta denwatu hu te le ogar in deha, mas xorfe ki te le trasogar cel xaher, te no haji danse.",
  "prompt": "Ke frase hare sama mena kom hin texto tem femsodar?",
  "options": [
    "{{Lefe ki te le trasogar cel xaher, misu femsodar le pimpan danse, mas nun te le esto na danse.}}",
    "{{Misu femsodar le xoru na danse xafe ki te le trasogar cel xaher.}}",
    "{{Misu femsodar haji danse moy safta in xaher, preciso kom in deha.}}",
    "{{Misu femsodar le nilwatu danse in deha koski te le no hare watu.}}",
    "{{Misu femsodar xa danse in deha denwatu hu te xa awidi ex xaher.}}"
  ],
  "correct": 0,
  "explanation": "{{Le dudanse}} (used to dance) + {{no haji danse}} (no longer dances) equals dancing often before moving and having stopped now."
}
```

#### Archetype 6 — Clause-Level Contextual Cloze (Discourse Insertion)
*Tests whether a clause fits both the syntax (conjunction/resumptive pronoun/tense) AND the discourse logic of a mini-paragraph.*

```json
{
  "id": "example-arch-6",
  "type": "mcq",
  "passage": "Imi le plani na visita parke fe soba, mas barix le xoru abruto. ___, imi le karar na resta in baytu ji na koki termopul supa.",
  "prompt": "Ke klause maxim bon kompleto hin texto tem barix?",
  "options": [
    "{{Fe folo ki nilte le vole na anda in bardi barix}}",
    "{{Fe hataya ki sola le brila termopul in asman}}",
    "{{Lefe ki barix le xoru in parke jaledin}}",
    "{{Koski imi le hare day xiwon na pawbu in barix}}",
    "{{Denloka hu imi le ogar dur lima nyan}}"
  ],
  "correct": 0,
  "explanation": "Staying inside to cook hot soup is a consequence of not wanting to walk in cold rain, so {{Fe folo ki ...}} (as a consequence of ...) fits both causally and syntactically."
}
```

#### Archetype 7 — Minimal-Pair Semantic Parsing (Zero-Jargon Grammar Trap)
*Targets Globasa's sharpest syntactic distinctions (`hu da` vs. `hu ... da`, `sesu` vs. `tesu`, `denloka hu` vs. `hu denloka`, `sen X-do` vs. `be-X`, `le xa` vs. `xa le`) by asking **what actually happened** in plain Globasa.*

```json
{
  "id": "example-arch-7",
  "type": "mcq",
  "passage": "Manixu hu misu doste le sahay da jaledin le irsal hadya tas misu doste. Te le eskri karta yon sesu suli hanta.",
  "prompt": "Kete le gibe sahay, ji kete le irsal hadya?",
  "options": [
    "{{Misu doste le sahay manixu, ji manixu le irsal hadya tas misu doste.}}",
    "{{Manixu le sahay misu doste, ji misu doste le irsal hadya tas manixu.}}",
    "{{Misu doste le sahay manixu ji te le irsal hadya tas se.}}",
    "{{Manixu le sahay se, ji misu doste le eskri karta tas palayen.}}",
    "{{Nilte le sahay manixu, mas manixu le irsal hadya tas misu doste.}}"
  ],
  "correct": 0,
  "explanation": "In {{Manixu hu misu doste le sahay da}}, {{misu doste}} is the subject of {{sahay}} and resumptive {{da}} (the man) is the object. Therefore the friend helped the man, and the man sent the gift."
}
```

#### Archetype 8 — Monolingual Vocabulary-in-Context (Globasa-to-Globasa Restatement)
*Tests high-frequency or derived vocabulary (`xorsomno`, `kasirugi`, `walaganjon`, `nenmuhim`, `jixifil`, `sonxicu`) through context + Globasa paraphrase—no English translation needed in the options.*

```json
{
  "id": "example-arch-8",
  "type": "mcq",
  "passage": "Xafe ki tesu maxim bon doste le trasogar cel teli xaher, Nini le pimpan side solo in parke ji te le walaganjon tesu doste moy din.",
  "prompt": "Keto xomin maxim bon ku Nini le ganjon keto?",
  "options": [
    "{{Te le ganjon hazuni koski tesu doste no haji sen ner fe te.}}",
    "{{Te le ganjon hox koski te le ewreka neo doste in parke.}}",
    "{{Te le wanji name de tesu doste xafe dua din.}}",
    "{{Te le befobi na idi cel parke solo fe soba.}}",
    "{{Te le ganjon pilodo koski te le pawbu dur lungo watu.}}"
  ],
  "correct": 0,
  "explanation": "{{Walaganjon}} means 'to miss (someone/something no longer present)', which matches feeling sad because the friend is no longer nearby."
}
```

---

### 4.3 Distractor Engineering Playbook (How to Make Wrong Options Hard)

Bad distractors are absurd, grammatically broken gibberish, or use completely unrelated words. Build every set of 4 distractors using **systematic, plausible perturbations**:

1. **Role Reversal:** Swap subject and object (`patre` ↔ `matre`, `hu da` ↔ `hu ... da`, `sesu` ↔ `tesu`).
2. **Tense / Aspect Shift:** Turn a completed event (`le`/`nun le`) into a future (`xa`), unfulfilled plan (`le xa`), or ongoing habit (`du-`).
3. **Polarity / Quantifier Flip:** Swap `moy`/`ban`/`nil`, `haji`/`no haji`, `maxmo`/`minmo`, or move `no` across a clause boundary.
4. **Cause–Effect Inversion:** Keep all entities from the passage, but make the effect into the cause or swap `koski` with `fe hataya ki`.
5. **Lexical Near-Miss:** Use a real Globasa word from the same semantic field (`xerca` look for vs. `ewreka` find; `sen klosido` state vs. `beklosi` passive event; `denloka hu` subordinate vs. `hu denloka` relative).
6. **Balanced Length & Polish:** Keep all 5 options roughly similar in length and syntactic sophistication so the learner cannot spot the correct answer by picking the longest or most careful sentence.

---

## 5. Elevating Production Exercises (`translate` & `fill`) & Lesson Blueprint

While interpretive MCQs drive reading and inference, each 10-exercise concept must retain **≥ 3 production exercises** (`translate` + `fill`). Upgrade these to match Level 3–4 complexity as well.

### 5.1 Recommended 10-Exercise Lesson Mix

| Slots | Type | Target Design |
|---|---|---|
| Exercises 1–5 (or 1–6) | `mcq` | **At least 4–5 passage-based all-Globasa interpretive MCQs**, spanning **≥ 3 distinct archetypes** from Section 4.2. (At most 1 non-passage item if needed for paradigm recall on `correlatives`/`numbers`.) |
| Exercises 6–8 (or 7–8) | `translate` | Complex L3–L4 full sentences (mix `gl-en` and `en-gl`). Test the target grammar inside a realistic multi-clause sentence with 500-list vocabulary. |
| Exercises 9–10 | `fill` | **Contextual, multi-blank fills** (2 blanks preferred) inside L3–L4 sentences with an English `gloss`. Target paired grammatical dependencies: `hu ... da`, `le ... nun`, `maxmo ... kom`, `eger ... ger`, `fe na ...`, `be-... fal`, `denwatu hu ...`. |

### 5.2 Rules for High-Value `translate` Items
- Remember `js/normalize.js` tolerance rules (`ARCHITECTURE.md` §8.1):
  - Case, punctuation, English articles (`a`/`an`/`the`, unless contrasting both definite and indefinite), standard English contractions (`don't` = `do not`), UK/US spelling, and English singular-for-plural are already handled automatically.
  - Use `accept` **only** for genuinely different valid wordings (e.g., `he`/`she`/`they` for gender-neutral `te`, true lexical synonyms, or valid alternate clause order like fronted `Denloka hu ...`).
  - Never add an `accept` entry that normalizes identically to `answer` (the validator flags it).
- Do **not** wrap `answer` or `accept` strings in `{{...}}`.

### 5.3 Rules for High-Value `fill` Items
- Always include `"gloss"` with the full English meaning when `prompt` is a Globasa sentence.
- Make blanks test **grammar + vocabulary choices**, not trivial copied words.
- Avoid putting `{{...}}` around the `___` blanks or inside `blanks[].answer`. Pure Globasa fill prompts need no `{{...}}` markers at all (e.g., `"prompt": "Lefe ki bus le ___, Ana le xorjui ki te le wanji ___ tiketo."`).

---

## 6. Bonpala Repository Integration & Validation Contract

Follow these hard technical constraints from `ARCHITECTURE.md` so the app never breaks:

1. **Exact Exercise Count:** Every concept in `data/globasa/curriculum.js` **must have exactly 10 exercises**. Replace weak exercises in place rather than adding an 11th.
2. **Global Prompt Uniqueness:** `tools/globasa/validate_curriculum.mjs` rejects any duplicate `prompt` string anywhere in `data/globasa/curriculum.js`. When writing Globasa prompts like `"Keto sen sati fol hin texto?"`, always anchor them to the passage topic or character (e.g., `"Keto sen sati fol hin texto tem Ana ji harita?"`).
3. **Strict `{{...}}` Marker Contract (`ARCHITECTURE.md` §16.1):**
   - **Use `{{...}}` in:** `notes`, `blurb`, `explanation`, mixed-language `prompt`, and **all-Globasa `options`** (wrapped as one single pair: `"{{...}}"`).
   - **NEVER use `{{...}}` in:** `passage`, `answer`, `accept`, `blanks`, pure-Globasa `fill.prompt`, or `examples[0]`.
   - Never nest braces (`{{... {{...}} ...}}`) or leave unbalanced braces.
   - `tools/test_render.mjs` verifies that zero `{{` or `}}` markers leak into the rendered DOM.
4. **Handling `dyn` (Dynamic Questions):**
   - If you replace an existing exercise that has a `"dyn"` block with a new passage-based interpretive MCQ, **remove the `"dyn"` property completely** from that exercise object so stale placeholders or pools do not fail validation.
   - If you keep or author a `"dyn"` block, ensure `pool[0]` reproduces the exact default item and `explanation` uses matching placeholders.
5. **Protecting `read-*` Provenance:**
   - Do **not** modify `read-*` concepts with original LLM sentences; the validator parses `resources/globasa/stories/thirty-short-stories-in-globasa.md` and requires verbatim matches.
   - If adding brand-new concepts or a new advanced area (e.g., `"id": "immersion"`), update:
     - `areas` and `concepts` in `data/globasa/curriculum.js` (do NOT hand-edit static `totals` or `byId`—keep the bootstrap at the bottom),
     - optional `.area-<id>` accent color in `css/styles.css` (with `[data-theme="dark"]` override if dark),
     - the explicit concept/exercise total guard in `tools/globasa/validate_curriculum.mjs`,
     - prose counts in `README.md` and `ARCHITECTURE.md`.
6. **Never Hand-Edit `data/globasa/words.js`:** It is generated from `resources/globasa/word-list.csv` via `python3 tools/globasa/build_words.py`.
7. **Zero External Content Dependencies:** Use only bundled repository sources (`resources/`) for grammar and vocabulary content. Do not pull linguistic content from external sites, APIs, or model memory. This rule is about content provenance, not runtime implementation details.

---

## 7. Operational Prompt Template for Agent Runs

When executing a batch upgrade or authoring new concepts inside this repository, run the following structured workflow per concept:

```text
TASK: Upgrade concept "<CONCEPT_ID>" (or author new concept "<CONCEPT_ID>") in data/globasa/curriculum.js.

1. Read the concept's existing notes, refs, and relevant pages/files in:
   - data/globasa/grammar.js, data/globasa/tenses.js, resources/globasa/author-notes/
   - resources/globasa/grammar/*.md (if needed for edge cases)
2. Select complexity level from Section 3.4 (default: L3–L4; L4–L5 for relatives/vocabulary/nuances).
3. Select 15–25 distinct target words from resources/globasa/word-list.csv (prioritizing resources/globasa/500-maxim-pimpan-genulexi-ji-fikso.csv) relevant to realistic everyday/work/travel/social scenarios.
4. Author exactly 10 exercises:
   - 5–6 all-Globasa interpretive MCQs (each with a 2–4 sentence pure-Globasa `passage`, unique topic-anchored `prompt`, 5 paraphrased full-sentence Globasa `options` wrapped in `{{...}}`, and clear English `explanation` with `{{...}}` citations), using at least 3 distinct archetypes from Section 4.2.
   - 2–3 complex L3–L4 `translate` exercises (mix `gl-en` and `en-gl`).
   - 2 contextual multi-blank `fill` exercises with `gloss`.
5. Run the Stage 4 token-level lexicon linter (`node tools/check_lexicon.mjs --concept <id>`) and syntax validator (`node tools/check_syntax.mjs --concept <id>` or `--file draft.json --json`) on every generated Globasa string; fix 100% of flagged `S1` syntax errors and unknown tokens.
6. Run the Stage 5 blind back-translation & ambiguity audit on all 10 items.
7. Update data/globasa/curriculum.js (removing obsolete `dyn` blocks on replaced items) and run the full test suite in Section 8.
```

---

## 8. Final Verification Gate (Must Pass 100% Before Finishing)

Every change to `data/globasa/curriculum.js` must pass **both** the lexicon/syntax checks and every repository validator:

```bash
# 1. Syntax check all JS and tool MJS files
for f in js/*.js data/*.js tools/*.mjs; do node --check "$f"; done

# 2. Run token-level Globasa lexicon check and syntax validator
node tools/check_lexicon.mjs
node tools/check_syntax.mjs --concept <id>   # or --chal / --non-reading / --json
node tools/test_syntax.mjs

# 3. Run Bonpala's full automated test suite
node tools/globasa/validate_curriculum.mjs
node tools/test_normalize.mjs
node tools/test_render.mjs
node tools/test_diff.mjs
node tools/test_review.mjs
```

### Final Pre-Commit Quality Checklist

- [ ] Every Globasa word and derivation in new/edited items verified against `resources/globasa/word-list.csv` and official grammar.
- [ ] Passed the 15-Point Anti-Interference Audit (tense-before-negation, resumptive `da`/`dasu`, `sen`, `sesu`/`tesu`, `hu denloka`/`denloka hu`, `sen X-do`/`be-X`, `na` vs. `du-`, `ji` NP→VP).
- [ ] Zero metalinguistic jargon questions; all MCQs test reading comprehension, inference, paraphrase, or meaning-in-context.
- [ ] All interpretive MCQ `options` are 5 full Globasa sentences wrapped in `{{...}}`, balanced in length, and paraphrased (not copy-pasted from `passage`).
- [ ] Prompts are globally unique across all concepts in `data/globasa/curriculum.js`.
- [ ] Concept has exactly 10 exercises (≥3 MCQ, ≥3 production, ≥1 passage MCQ; target 5–6 interpretive MCQs + 2–3 translations + 2 multi-blank fills).
- [ ] No `{{...}}` markers inside `passage`, `answer`, `accept`, `blanks`, or `examples[0]`.
- [ ] `read-*` concepts untouched (or verbatim provenance preserved).
- [ ] All five repository test scripts pass with zero errors and no redundant-`accept` warnings.