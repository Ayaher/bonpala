# Globayu — Agent Instructions

Globayu is an offline-first, zero-build web app for practising constructed languages via modular Language Packs: **Globasa** (86 concepts × 10 exercises = 860 total across 9 areas; 9,527 dictionary entries) and **Baseyu** (53 concepts × 10 exercises = 530 total across 7 areas; 11,276 dictionary entries + grammar, verb-tense lab, word-class guide, and reader; optional Firebase Auth + Firestore cloud sync).

## Hard Runtime Constraints

- **No build step.** Do not introduce bundlers, transpilers, npm packages, TypeScript, ES module imports (`import`/`export`), local `fetch()`, or icon packs.
- **Classic scripts only.** Runtime files under `js/` and `data/` use ES5-style IIFEs (`"use strict"`, `var`, `function`) and attach a single `window.*` namespace so the app runs cleanly from both `file://` and `python3 -m http.server 8000`.
- **Developer tools** live in `tools/` (shared tests), `tools/globasa/` (Globasa-specific tools), and `tools/baseyu/` (Baseyu-specific tools), and may use Node ESM (`.mjs`) or Python 3 (`.py`).
- **Never hand-edit generated dictionaries.** Regenerate `data/globasa/words.js` via `python3 tools/globasa/build_words.py` and `data/baseyu/words.js` via `python3 tools/baseyu/build_words.py`.
- **Never put `fetch()` or `import` in `index.html`, `js/`, or `data/`.** Only the Firebase compat CDN scripts and on-demand Google Fonts stylesheets (`js/fonts.js`) are loaded externally.

## Repository Map & Script Load Order

Load order in `index.html` matters — each layer assumes earlier globals exist:

| Script | Global | Responsibility |
|---|---|---|
| `data/globasa/words.js` | `window.GLOBASA_WORDS` | Generated Globasa dictionary (`[word, class, gloss, category]` arrays) |
| `data/globasa/curriculum.js` | `window.GLOBASA_CURRICULUM` | 86 Globasa concepts × 10 exercises; `byId` and `totals` rebuilt at load time |
| `data/globasa/grammar.js` | `window.GLOBASA_GRAMMAR` | Standalone Globasa grammar chapters and core rules |
| `data/globasa/tenses.js` | `window.GLOBASA_TENSES` | 15 Globasa verb-tense cards, tables, and traps |
| `data/baseyu/words.js` | `window.BASEYU_WORDS` | Generated Baseyu dictionary (`[word, class, gloss, category]` arrays, 11,276 entries) |
| `data/baseyu/curriculum.js` | `window.BASEYU_CURRICULUM` | 53 Baseyu concepts × 10 exercises across 7 areas; `byId` and `totals` rebuilt at load time |
| `data/baseyu/grammar.js` | `window.BASEYU_GRAMMAR` | Standalone Baseyu grammar chapters, core rules, and quick reference |
| `data/baseyu/tenses.js` | `window.BASEYU_TENSES` | 14 Baseyu verb-particle cards, tables, and traps |
| `data/baseyu/syntax.js` | `window.BaseyuSyntax` | Shared ES5 Baseyu syntax, phonotactics, and spelling validator (17 rules) powering Baseyu CLI tools and `#/reader` Check mode |
| Firebase 10.14.1 compat | `firebase` | Auth + Firestore SDK |
| `js/firebase-config.js` | `window.FirebaseService` | Firebase config placeholders and auth/doc helpers |
| `js/languages.js` | `window.AppLanguages` | Multi-language pack registry, active language, capabilities, route/nav gating |
| `js/normalize.js` | `window.GlobasaNormalize` | Strict and tolerant answer normalization contract |
| `js/diff.js` | `window.GlobasaDiff` | Word/character diff and closest-answer selection |
| `js/storage.js` | `window.GlobasaStorage` | `localStorage` (`globasa.progress.v1`, v2 per-language buckets) + debounced Firestore sync |
| `js/themes.js` | `window.GlobasaThemes` | Multi-theme registry (12 presets: 6 light, 6 dark), validation, and resolution |
| `js/fonts.js` | `window.GlobasaFonts` | Font presets (14 Google Fonts with local fallbacks + custom local font), on-demand CSS2 loader, sanitization, and resolution |
| `js/backgrounds.js` | `window.GlobasaBackgrounds` | Offline SVG background patterns (9 presets from Hero Patterns, CC BY 4.0: `empty`, `squares`, `hexagons`, `hideout`, `anchors-away`, `brick-wall`, `overlapping-circles`, `plus`, `leaf`) |
| `js/dialog.js` | `window.GlobasaDialog` | Reusable confirmation dialog (`info` / `danger` tones + optional typed-keyword gate) |
| `js/exercise-engine.js` | `window.GlobasaEngine` | Per-type evaluation, dynamic slot variants, session scoring |
| `js/review.js` | `window.GlobasaReview` | Spaced-repetition scheduler (`1, 3, 7, 16, 35, 75` day ladder) |
| `js/word-lookup.js` | `window.GlobasaWordLookup` | Inline word lookup popup (supports `setEntries()` on language switch) |
| `js/text-reader.js` | `window.GlobasaTextReader` | Pure tokenizer, affix-decomposition fallback, HTML annotator, and per-language drafts for `#/reader` |
| `js/syntax.js` | `window.GlobasaSyntax` | Shared ES5 Globasa syntax & spelling validator (21 rules) powering `#/reader` Check mode and Node CLI tools |
| `js/word-classes.js` | `window.GlobasaWordClasses` | Pack-aware dictionary word-class metadata, guide helpers, and `#class-tooltip` controller |
| `data/globasa/pack.js` | *(registers in `AppLanguages`)* | Globasa language pack manifest, attribution, capabilities, and data bindings |
| `data/baseyu/pack.js` | *(registers in `AppLanguages`)* | Baseyu language pack manifest, attribution, capabilities (`home: true, grammar: true, dictionary: true, reader: true, syntaxCheck: true`), `readerConfig`, and word-class definitions |
| `js/views.js` | `window.GlobasaViews` | HTML string renderers for every screen (reads active pack via `AppLanguages`) |
| `js/widget-keyboard.js` | `window.GlobasaWidgetKeyboard` | Mobile touch-only compact keyboard for `#dict-widget` and target-language writing exercises (`#exercise-kb-dock`) |
| `js/app.js` | *(IIFE)* | Hash router, language switcher/gating, auth/loading gate, event delegation, theme, chrome |

All styling lives in `css/styles.css` (design tokens at `:root` for default `light`/Parchment, explicit `[data-theme="<id>"]` overrides, polarity-level structural rules on `[data-color-scheme="dark"]`, breakpoints at `980px` and `700px`, print styles, `prefers-reduced-motion`).

## Routing, Rendering & Escaping

- **Hash routes** (handled by `parseRoute()` in `js/app.js`):
  `#/`, `#/area/:areaId`, `#/lesson/:conceptId`, `#/reading/:conceptId`, `#/exercise/:conceptId/:index`, `#/results/:conceptId`, `#/grammar`, `#/grammar/:chapterId`, `#/tenses` (alias for `#/grammar/tenses`), `#/dictionary`, `#/dictionary/classes`, `#/reader`, `#/reference`, `#/settings`.
- **Rendering:** `js/views.js` returns HTML strings into `#view`; interactions use delegated `data-action` / `submit` / `input` / `change` / `keydown` listeners in `js/app.js`.
- **Escaping (mandatory — never inject raw HTML from data):**
  - `Views.esc()` for raw text, attributes, and CSV words.
  - `Views.gloss()` for dictionary glosses (escapes first, then turns `_hint_` into `<em>`).
  - `Views.prose()` for `data/globasa/curriculum.js` text with `{{Globasa}}` markers (renders `<span class="gl">`).
  - `Views.inlineFormat()` for `data/globasa/grammar.js` and `data/globasa/tenses.js` (`**bold**` and `` `code` ``).
- **Do not use `#id` links for in-page jumps** (they collide with hash routing). Use `data-scroll="target-id"`.

## Persistent Chrome & Key UI Conventions

Elements outside `#view` in `index.html` survive route changes:

- **Navigation & mobile bottom bar (`#topbar`):** Desktop (`> 700px`) shows a sticky horizontal topbar with text nav links + theme picker toggle (`.nav-icon` hidden). Mobile (`<= 700px`) turns the same `#topbar` into a full-width, bottom-docked, icon-only navigation bar (`--bottom-nav-h: 58px`) with 6 equal slots: the 5 nav destinations (with `.nav-label` visually hidden, `aria-label`, `title`, and `aria-current="page"`) plus `#theme-toggle` as the 6th icon. It auto-hides via `body.is-keyboard-open` when a mobile virtual keyboard opens (driven by `visualViewport` shrink or user-initiated input focus, never programmatic `focusAnswerControl()`). When signed out or loading (`#topbar.is-nav-hidden`), `#main-nav` is `hidden` and mobile renders only a discreet top-right floating `#theme-toggle` button. Keep `#main-nav` `hidden` in HTML and `is-nav-hidden` on `#topbar` until auth resolves. `#/` is labeled **Home** (`data-nav="home"`). Root sections (**Home**, **Grammar**, **Dictionary**, **Reader**, **Settings**) omit breadcrumbs; sub-sections show `Home / Area / Lesson` or `Grammar / Chapter`.
- **Multi-theme & font picker (`#theme-picker` & `#settings-appearance`):** 12 theme presets (6 light: `light`/Parchment, `paper`, `rose-dawn`, `solarized-light`, `matcha`, `gruvbox-light`; 6 dark: `dark`/Forest, `nord`, `gruvbox`, `catppuccin`, `midnight`, `bouquet`), registered in `js/themes.js` (`window.GlobasaThemes`), and 14 font presets loaded on demand from Google Fonts with local fallbacks (`default`/Reading Sans → `Source Sans 3`, `sans`/Clean Sans → `Inter` with `cv05`, `modern-sans` → `IBM Plex Sans`, `classic-sans` → `Cabin`, `humanist`/Hyperlegible → `Atkinson Hyperlegible Next`, `rounded` → `Nunito`, `geometric` → `Jost`, `editorial`/Editorial Serif → `Newsreader`, `book` → `Source Serif 4`, `reading-serif` → `Literata`, `old-style` → `Vollkorn`, `slab` → `Bitter`, `mono` → `JetBrains Mono` without ligatures, `typewriter`/Editorial Mono → `IBM Plex Mono`) plus sanitized custom local font input, registered in `js/fonts.js` (`window.GlobasaFonts`). `"auto"` is used only implicitly on first access (light OS → `light`/Parchment, dark OS → `dark`/Forest) with no **System (Auto)** button in the UI. Clicking `#theme-toggle` opens the persistent `#theme-picker` popover (`Themes` / `Font` / `Background` tabs, placed outside `#topbar` so mobile bottom bar `transform`/`backdrop-filter` does not clip `position: fixed`). Both `#theme-picker` and **Settings → Appearance** render through `Views.themeGrid()`, `Views.fontGrid()`, and `Views.backgroundGrid()`. `applyTheme()` sets `data-theme="<id>"` and `data-color-scheme="light"|"dark"` on `<html>` plus `#theme-color-meta`; `applyFont()` sets `data-font="<id>"` (and sanitized inline `--sans`/`--serif` only for `"custom"`); `applyBackground()` sets `data-bg="<id>"` (`body::after` renders the SVG mask tinted with a neutral `--ink`/`--accent` mix). Never write structural `[data-theme="dark"] .some-class` rules — use `[data-color-scheme="dark"]`.
- **Quick reference (`#/reference`):** Accessible only from **Grammar** (`#/grammar` hero button and chapter sidebar), not the topbar. Sets `navFor("grammar")`.
- **Dictionary word-class tooltips & guide (`#class-tooltip` & `#/dictionary/classes`):** `tools/globasa/build_words.py` and `tools/baseyu/build_words.py` map raw CSV class codes into consistent labels and record raw codes in `classCodes`. Dictionary rows render `.dict-class-trigger[data-word-class]` buttons managed by `js/word-classes.js` (`window.GlobasaWordClasses.attachTooltip()`), reading definitions from the active language pack and showing `#class-tooltip` on desktop hover (`110 ms` intent delay), keyboard focus, or tap/click. The **Word classes** subpage (`#/dictionary/classes`) lists every class grouped with its dictionary label, raw CSV code(s), word count (clicking filters `#/dictionary`), full name, and meaning.
- **Multi-language packs & switcher (`#lang-toggle`, `#mobile-lang-bar`, `#lang-picker`):** Brand name stays **Globayu** across languages. When multiple packs register in `window.AppLanguages`, desktop shows `#lang-toggle` beside the brand and mobile shows `.mobile-lang-bar` above `#view`; Settings also shows a **Language** panel. Unimplemented nav tabs are hidden via `AppLanguages.navVisible()` (setting `--nav-count` on `#topbar` so the mobile bottom bar distributes slots evenly). Both Globasa and Baseyu expose all 5 tabs (**Home**, **Grammar**, **Dictionary**, **Reader**, **Settings**). Routes stay unprefixed (`#/`, `#/grammar`, `#/dictionary`, `#/reader`, etc.) with `settings.language` persisted and optional `?lang=<id>` override on boot. Removing Globasa `<script>` tags from `index.html` leaves a standalone single-language Baseyu app with no language switcher shown.
- **Startup loading state:** `<main id="view">` starts with `.app-loading` spinner markup; `js/app.js` keeps it visible across `State.authReady` and `State.cloudReady` so signed-in users never see a blank dashboard before Firestore hydrates.
- **Cloud sync errors:** There is no spinning sync indicator in the header. Sync runs silently and displays the dismissible `#sync-error-popup` only on `status === "error"` (auto-hidden on `status === "synced"`, close button, `Escape`, or sign-out).
- **Floating dictionary widget (`#dict-widget`):** Visible only on `lesson`, `reading`, and `exercise` routes (`Ctrl`/`⌘` + `/`). Always opens empty (query and search input reset on open and close, both desktop and mobile). On `(pointer: coarse) and (hover: none)` devices when `settings.customKeyboard !== false`, `js/widget-keyboard.js` docks it as a bottom sheet with a compact `a–z`, `-`, `space`, `⌫`, `Clear` keyboard (`inputmode="none"`), a **Device**/**Compact** fallback toggle, hardware-keyboard auto-fallback, and `visualViewport` sizing (`--vv-bottom`/`--vv-height`).
- **Mobile Globasa exercise keyboard (`#exercise-kb-dock`):** On `(pointer: coarse) and (hover: none)` devices when `settings.customKeyboard !== false` (toggled in **Settings → Practice**, synced to Firestore, default `true`), `GlobasaWidgetKeyboard.attachExercise()` docks the same compact keyboard at the bottom of the viewport for Globasa writing exercises (`fill` and `translate` with `direction === "en-gl"`, flagged with `data-globasa-input="true"` and tested via `isGlobasaTextExercise()`), while English writing exercises (`translate` with `direction === "gl-en"`) keep the native keyboard. Includes **Device**/**Compact** toggling (an inline `#exercise-kb-inline-toggle` appears when collapsed or in native mode), a collapse chevron button, multi-blank stepping (`Next blank →`), hardware-keyboard auto-fallback, and automatic suspension while `#dict-widget` or `#theme-picker` is open. While visible, `body.has-exercise-kb` hides the mobile bottom nav and lifts `.dict-widget-toggle` and `.toast` using `--exercise-kb-h`.
- **Inline word lookup (`#word-lookup-popup`):** Enabled by default (`settings.wordLookup !== false`), toggled in **Settings → Practice**, synced to Firestore. Desktop triggers on mouse hover (`140 ms` intent delay) and dismisses on mouse exit from the word boundary (or popup); mobile triggers on tap; focused `.gl-lookup` spans also toggle with `Enter`/`Space`. Scope strictly to Globasa regions via `data-gl-lookup="all"` (complete-text reading view `.reading-text` and Globasa title span, passages except `bas-alphabet-6`, glossed fill lines/prompts, Challenge MCQ prompts) or `data-gl-lookup="inline"` (`span.gl` only). Never annotate `.options`, `.fill-gloss`, or `.feedback`. The **Reader** (`#/reader`) uses `data-gl-lookup-force="true"` so lookup stays enabled regardless of `settings.wordLookup`, persists its pasted draft locally under `globasa.reader.draft.v1` (not synced to Firestore), and falls back to affix decomposition (gold-underlined `.is-derived-lookup`, explicitly marked *"Not in dictionary · Possible breakdown"*). Its **Check** mode (`Edit | Read | Check`) is mutually exclusive from word lookup and runs `window.GlobasaSyntax` (`js/syntax.js`) for numbered lines, wavy inline marks, and Rust-style diagnostics. **Only one popup and one `.is-lookup-active` span may be open at a time.**
- **Dashboard & area cards:**
  - `.slot.is-started` uses a diagonal stripe texture; `.slot.is-challenge` always uses theme gold (striped when started, solid gold gradient when mastered) instead of area or green color.
  - `.area-track-head .area-dot` uses `margin-top: 0; transform: translateY(-2px);` for optical vertical centering against the serif title.
  - Each `.concept-card` on an area page is a full-card `<a class="concept-card" href="#/lesson/...">` (no nested anchor inside `<h3>`).
  - Lesson pages show only **Notes** and **Model sentences** in a single-column `.lesson-grid` (no Exercise map, Sources, or Scoring cards).

## Persistence, Scoring & Normalization

- **Storage (`js/storage.js`):** Key `globasa.progress.v1` in `localStorage`, synced to Firestore `users/{uid}` with a `1500 ms` debounce. Internally version 2 stores per-language progress buckets in `state.languages[langId]` (`{ concepts, lastConcept }`), migrating legacy v1 top-level `concepts`/`lastConcept` into `globasa` and mirroring the active bucket at top level for backward compatibility. Settings live globally in `state.settings` (`language`: active pack ID, `theme`, `font`, `customFont`, `background`, `dynamic`, `wordLookup`, `customKeyboard`). Use `resetLanguage(langId)` to clear a single language's progress without losing settings or other languages. Never rename concept/exercise IDs or storage keys without updating `migrate()`.
- **Sessions:** Runs live in memory only (`State.session`). Always read/evaluate rendered items through `Engine.instance(session, exercise)` so dynamic variants match what the user saw. Finalize a run via `allAnswered()` (never by comparing array index).
- **Normalization (`js/normalize.js`):** Fill-in blanks use strict matching (NFC, lowercase, strip `\p{P}`, collapse spaces, trim). Translations additionally tolerate articles (except contrastive `a … the …`), contractions, UK/US spelling, and singular English nouns for plural references. Keep `js/normalize.js`, `tools/validate_curriculum.mjs`, and `tools/test_normalize.mjs` aligned.

## Curriculum & Content Rules

- Edit only the `areas` and `concepts` arrays in `data/globasa/curriculum.js` (keep valid JSON syntax; do not add static `byId`/`totals`).
- Every concept must have **exactly 10 exercises**, unique concept/exercise IDs, globally unique prompts, ≥2 notes, ≥2 examples, ≥1 ref, ≥3 MCQs, ≥3 production items (translate/fill), and ≥1 passage MCQ (`passage` > 20 chars).
- Every MCQ has exactly **5 unique options**: full sentences with terminal punctuation for passage items; bare answer forms (no question restatement) for recall items.
- Use `{{…}}` **only** for Globasa words inside English prose — never in `answer`, `accept`, `blanks`, `passage`, or standalone pure-Globasa lines. Keep `dyn` slot `pool[0]` reproducing the authored default byte-for-byte.
- Challenge concepts (`chal-*`) must pass `tools/globasa/check_lexicon.mjs` against `resources/globasa/word-list.csv`.
- **Syntax validation for authored Globasa:** Before adding or editing Globasa sentences in `data/globasa/curriculum.js`, validate candidate lines with `node tools/globasa/check_syntax.mjs "…"` (or `--stdin` / `--file draft.json`), then re-check every edited concept with `node tools/globasa/check_syntax.mjs --concept <id>` and `node tools/globasa/check_lexicon.mjs --concept <id>`. Use `tools/globasa/check_syntax.mjs --rules` to inspect all 21 rules (calibrated against `resources/globasa/doxo/*.md` and `resources/globasa/author-notes/150-canonical-sentences.md`).
- Reading concepts (`read-sNN-*`) must match verbatim excerpts and sentence pairs from `resources/globasa/stories/thirty-short-stories-in-globasa.md`.

## Verification

Run these checks after code, style, or content edits:

```bash
for f in js/*.js data/*/*.js; do node --check "$f" || exit 1; done
node tools/globasa/validate_curriculum.mjs
node tools/globasa/check_lexicon.mjs
node tools/globasa/test_syntax.mjs
node tools/baseyu/validate_curriculum.mjs
node tools/baseyu/review_challenges.mjs --strict
node tools/baseyu/test_words.mjs
node tools/baseyu/test_syntax.mjs
node tools/test_languages.mjs
node tools/test_normalize.mjs
node tools/test_review.mjs
node tools/test_diff.mjs
node tools/test_render.mjs
node tools/test_widget_keyboard.mjs
node tools/test_word_lookup.mjs
node tools/test_word_classes.mjs
node tools/test_text_reader.mjs
node tools/test_themes.mjs
node tools/test_fonts.mjs
node tools/test_backgrounds.mjs
node tools/test_dialog.mjs
```

Also smoke-test both light/dark themes and desktop (`> 700px`) / mobile (`<= 700px`) layouts when changing CSS or interactive chrome.

## Deeper References

- [ARCHITECTURE.md](./ARCHITECTURE.md) — full data schemas, extension recipes, and checklists.
- [resources/globasa/bonpala_agent_specification_advanced_globasa_exercise_generation.md](./resources/globasa/bonpala_agent_specification_advanced_globasa_exercise_generation.md) — authoring spec for Challenge concepts.
- [resources/globasa/index.md](./resources/globasa/index.md) — local (git-ignored) Globasa references: live-synced Complete Globasa Grammar Markdown (update via `python3 tools/globasa/sync_grammar.py`), author notes, stories, lexicon.
- [resources/baseyu/index.md](./resources/baseyu/index.md) — local (git-ignored) Baseyu references: Word List CSV and Markdown conversions of official PDFs (update via `python3 tools/baseyu/convert_pdfs.py`). Validate curriculum/grammar/tenses via `node tools/baseyu/validate_curriculum.mjs` and audit challenges via `node tools/baseyu/review_challenges.mjs --strict`.
- Keep `AGENTS.md`, `.github/copilot-instructions.md`, and `ARCHITECTURE.md` in sync when changing architecture, globals, routes, or invariants.
