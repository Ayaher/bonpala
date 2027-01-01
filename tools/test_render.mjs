/* Renders every screen once and fails if an authoring marker survives into the
   markup — `{{Globasa}}` in data/globasa/curriculum.js or `globasa` in backticks in
   data/globasa/grammar.js / data/globasa/tenses.js. A leak means a view escaped authored text
   without going through prose()/inlineFormat(). */
import fs from "node:fs";
import vm from "node:vm";

const store = {};
const localStorage = {
  getItem: (key) => (key in store ? store[key] : null),
  setItem: (key, value) => { store[key] = String(value); },
  removeItem: (key) => { delete store[key]; }
};

const sandbox = {
  window: { localStorage },
  document: {
    title: "",
    /* navFor only highlights links; there is no DOM here. */
    querySelectorAll: () => []
  },
  localStorage,
  console
};
const context = vm.createContext(sandbox);

const FILES = [
  "data/globasa/words.js",
  "data/globasa/curriculum.js",
  "data/globasa/grammar.js",
  "data/globasa/tenses.js",
  "js/normalize.js",
  "js/diff.js",
  "js/storage.js",
  "js/themes.js",
  "js/fonts.js",
  "js/backgrounds.js",
  "js/exercise-engine.js",
  "js/review.js",
  "js/word-lookup.js",
  "js/text-reader.js",
  "js/syntax.js",
  "js/word-classes.js",
  "js/views.js"
];

for (const file of FILES) {
  vm.runInContext(fs.readFileSync(file, "utf8"), context, { filename: file });
}

const curriculum = sandbox.window.GLOBASA_CURRICULUM;
const views = sandbox.window.GlobasaViews;
const engine = sandbox.window.GlobasaEngine;

const failures = [];

function check(label, html) {
  if (!html) {
    failures.push(`${label}: rendered nothing`);
    return;
  }
  /* Braces or backticks anywhere in the markup — text or attributes — mean a
     marker reached the browser. */
  const braces = html.match(/.{0,50}\{\{.{0,50}/);
  if (braces) failures.push(`${label}: unrendered marker — ${braces[0]}`);
  const ticks = html.match(/.{0,50}`.{0,50}/);
  if (ticks) failures.push(`${label}: unrendered backtick — ${ticks[0]}`);
  if (html.includes('class="eyebrow"')) failures.push(`${label}: unexpected eyebrow element`);
}

const dictState = { dict: { query: "", classFilter: "all", categoryFilter: "all", limit: 40, classesQuery: "" } };
const dashboardHtml = views.dashboard({});
check("dashboard", dashboardHtml);
const grammarHtml = views.grammar();
const settingsHtml = views.settings();
const referenceHtml = views.reference();
const dictionaryHtml = views.dictionary(dictState);
const dictionaryClassesHtml = views.dictionaryClasses(dictState);
check("grammar", grammarHtml);
check("settings", settingsHtml);
check("reference", referenceHtml);
check("dictionary", dictionaryHtml);
check("dictionary-classes", dictionaryClassesHtml);
if (!dictionaryHtml.includes('href="#/dictionary/classes"')) {
  failures.push("dictionary: missing link to #/dictionary/classes");
}
if (!dictionaryHtml.includes('data-word-class=')) {
  failures.push("dictionary: missing data-word-class tooltip triggers");
}
if (!dictionaryHtml.includes('<option value="v.ambi motion">Ambitransitive verb of motion</option>')) {
  failures.push("dictionary: #dict-class select should display full class names");
}
if (!dictionaryHtml.includes('<option value="proper word">Proper word</option>') || !dictionaryHtml.includes('<option value="derived">Derived</option>')) {
  failures.push("dictionary: #dict-category select should display normalized category labels");
}
if (!dictionaryHtml.includes('data-word-class="prep phrase">Prepositional phrase</button>')) {
  failures.push("dictionary: table class column should display full class names");
}
if (!dictionaryHtml.includes('<span class="dict-cat">Phrase</span>') || dictionaryHtml.includes('<span class="dict-cat">phrase</span>')) {
  failures.push("dictionary: table category column should display normalized category labels");
}
const widgetMasHtml = views.dictionaryWidget("mas");
if (!widgetMasHtml.includes('<span class="dw-class">Conjunction</span>') || widgetMasHtml.includes('<span class="dw-class">conj</span>')) {
  failures.push("dictionaryWidget: class badge should display full class names");
}
if (!dictionaryClassesHtml.includes('data-tip-title="Class"') || !dictionaryClassesHtml.includes('data-tip-title="Full name"') || !dictionaryClassesHtml.includes('data-tip-title="Meaning"')) {
  failures.push("dictionary-classes: missing column header tooltips");
}
if (!dictionaryHtml.includes('data-action="clear-search" data-target="dict-search" aria-label="Clear search" hidden')) {
  failures.push("dictionary: search clear button should be rendered hidden when query is empty");
}
if (!dictionaryClassesHtml.includes('data-action="clear-search" data-target="dict-classes-search" aria-label="Clear search" hidden')) {
  failures.push("dictionary-classes: search clear button should be rendered hidden when query is empty");
}
const filledDictState = { dict: { query: "treme", classFilter: "all", categoryFilter: "all", limit: 40, classesQuery: "verb" } };
const filledDictHtml = views.dictionary(filledDictState);
const filledClassesHtml = views.dictionaryClasses(filledDictState);
if (!filledDictHtml.includes('data-action="clear-search" data-target="dict-search" aria-label="Clear search">')) {
  failures.push("dictionary: search clear button should be visible when query is non-empty");
}
if (!filledClassesHtml.includes('data-action="clear-search" data-target="dict-classes-search" aria-label="Clear search">')) {
  failures.push("dictionary-classes: search clear button should be visible when query is non-empty");
}
if (!dictionaryClassesHtml.includes('<div class="crumbs"><a href="#/dictionary">Dictionary</a><span class="sep">/</span><span>Word classes</span></div>')) {
  failures.push("dictionary-classes: breadcrumb should be Dictionary / Word classes");
}
if (!dictionaryClassesHtml.includes('class="secondary btn-back" href="#/dictionary"') || !dictionaryClassesHtml.includes('btn-back-icon')) {
  failures.push("dictionary-classes: standalone back button should use secondary btn-back with icon");
}
for (const cls of Object.keys(sandbox.window.GLOBASA_WORDS.classes)) {
  const escaped = cls
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
  if (!dictionaryClassesHtml.includes(`data-class="${escaped}"`)) {
    failures.push(`dictionary-classes: missing word class row for "${cls}"`);
  }
}
const readerEditHtml = views.reader({ reader: { text: "", mode: "edit" } });
check("reader/edit", readerEditHtml);
if (!readerEditHtml.includes('id="reader-input"') || !readerEditHtml.includes('id="reader-read-btn"') || !readerEditHtml.includes('id="reader-check-btn"') || !readerEditHtml.includes('id="reader-copy-btn"') || !readerEditHtml.includes('id="reader-editor-gutter"')) {
  failures.push("reader/edit: input, gutter, read button, check button, or copy button missing");
}
const readerReadHtml = views.reader({
  reader: { text: 'Mi lubi nendoste.\n<script>alert("x")</script>', mode: "read" }
});
check("reader/read", readerReadHtml);
if (!readerReadHtml.includes('data-gl-lookup-force="true"')) {
  failures.push("reader/read: missing data-gl-lookup-force container");
}
if (!readerReadHtml.includes("is-derived-lookup")) {
  failures.push("reader/read: missing derived lookup span");
}
if (readerReadHtml.includes("<script>") || !readerReadHtml.includes("&lt;script&gt;")) {
  failures.push("reader/read: failed to escape raw HTML");
}
const readerCheckHtml = views.reader({
  reader: { text: 'Mi no le yam pingo.\nTe le zorblax.\n<script>alert(1)</script>', mode: "check", checkLexicon: true, poetry: false }
});
check("reader/check", readerCheckHtml);
if (!readerCheckHtml.includes('id="reader-check-box"') || !readerCheckHtml.includes("reader-diag-mark") || !readerCheckHtml.includes("reader-diag-card")) {
  failures.push("reader/check: missing check box, inline mark, or diagnostic card");
}
if (!readerCheckHtml.includes("vp-no-before-tense") || !readerCheckHtml.includes("lexical-unknown-token") || !readerCheckHtml.includes("^^^^")) {
  failures.push("reader/check: missing expected Rust-style diagnostic output");
}
if (!readerCheckHtml.includes("reader-scope-checklist") || !readerCheckHtml.includes("reader-scope-item is-error") || !readerCheckHtml.includes("reader-scope-item is-warn")) {
  failures.push("reader/check: missing scope checklist status badges");
}
if (!readerCheckHtml.includes("reader-opt-tip") || !readerCheckHtml.includes('id="reader-tip-spelling"') || !readerCheckHtml.includes('id="reader-tip-poetry"')) {
  failures.push("reader/check: missing option tooltips");
}
if (!readerCheckHtml.includes("diag-header") || !readerCheckHtml.includes("diag-pill")) {
  failures.push("reader/check: missing redesigned diagnostic header or severity pill");
}
if (readerCheckHtml.includes("= source:")) {
  failures.push("reader/check: should not render removed source footer");
}
if (readerCheckHtml.includes("Switch to Read mode to look up words")) {
  failures.push("reader/check: should not contain removed helper line");
}
if (readerCheckHtml.includes("data-gl-lookup-force")) {
  failures.push("reader/check: must not enable word lookup in Check mode");
}
if (readerCheckHtml.includes("<script>") || !readerCheckHtml.includes("&lt;script&gt;")) {
  failures.push("reader/check: failed to escape raw HTML");
}
const readerCheckCleanHtml = views.reader({
  reader: { text: "Mi le yam pingo.", mode: "check", checkLexicon: true, poetry: false }
});
check("reader/check/clean", readerCheckCleanHtml);
if (!readerCheckCleanHtml.includes("reader-scope-checklist") || (readerCheckCleanHtml.match(/reader-scope-item is-ok/g) || []).length !== 5 || readerCheckCleanHtml.includes("reader-diag-card")) {
  failures.push("reader/check/clean: expected 5 passing scope checklist items and no diagnostic cards");
}
if (readerCheckCleanHtml.includes("Switch to Read mode to look up words")) {
  failures.push("reader/check/clean: should not contain removed helper line");
}
const readerCheckNoSpellHtml = views.reader({
  reader: { text: "Mi le yam pingo.", mode: "check", checkLexicon: false, poetry: false }
});
check("reader/check/no-spelling", readerCheckNoSpellHtml);
if (!readerCheckNoSpellHtml.includes("reader-scope-item is-off") || (readerCheckNoSpellHtml.match(/reader-scope-item is-ok/g) || []).length !== 4) {
  failures.push("reader/check/no-spelling: expected 4 ok scopes and 1 off scope (Spelling)");
}

function assertNoDashboardLabel(label, html) {
  if (/dashboard/i.test(html)) {
    failures.push(`${label}: still contains "dashboard"`);
  }
}

function assertNoGrammarPageRef(label, html) {
  if (/Grammar pp?\./.test(html)) {
    failures.push(`${label}: still contains grammar page reference`);
  }
}

for (const [label, rootHtml, heading] of [
  ["dashboard", dashboardHtml, "Practise Globasa"],
  ["grammar", grammarHtml, "Grammar"],
  ["dictionary", dictionaryHtml, "Dictionary"],
  ["reader/edit", readerEditHtml, "Reader"],
  ["reader/read", readerReadHtml, "Reader"],
  ["reader/check", readerCheckHtml, "Reader"],
  ["settings", settingsHtml, "Settings"]
]) {
  assertNoDashboardLabel(label, rootHtml);
  if (rootHtml.includes('class="crumbs"')) {
    failures.push(`${label}: root section must not render breadcrumbs`);
  }
  if (!/<header class="page-header\b/.test(rootHtml)) {
    failures.push(`${label}: root section should render <header class="page-header ...">`);
  }
  if (!rootHtml.includes(`<h1>${heading}</h1>`)) {
    failures.push(`${label}: expected plain <h1>${heading}</h1> without <em>`);
  }
}
if (settingsHtml.includes("lesson-header")) {
  failures.push("settings: should use open .page-header instead of .lesson-header card");
}
if (!/<p class="lead">[^]*https:\/\/xwexi\.globasa\.net\/eng\/gramati[^]*<\/p>/.test(grammarHtml)) {
  failures.push("grammar: lead paragraph should include link to Complete Globasa Grammar");
}
if (grammarHtml.includes('class="grammar-intro"') || grammarHtml.includes('class="grammar-credit"')) {
  failures.push("grammar: should not render removed grammar-intro or grammar-credit blocks");
}
for (const [label, subHtml] of [
  ["dictionary", dictionaryHtml],
  ["dictionary-classes", dictionaryClassesHtml],
  ["reference", referenceHtml],
  ["grammar/core", views.grammar("core")]
]) {
  if (!/<header class="page-header\b/.test(subHtml)) {
    failures.push(`${label}: should render <header class="page-header ...">`);
  }
  if (!subHtml.includes('<p class="lead">')) {
    failures.push(`${label}: header subtitle should use .lead`);
  }
  if (subHtml.includes("reference-intro")) {
    failures.push(`${label}: should not use removed .reference-intro class`);
  }
}

assertNoDashboardLabel("dictionary-classes", dictionaryClassesHtml);
assertNoDashboardLabel("reference", referenceHtml);
assertNoGrammarPageRef("reference", referenceHtml);
if (!referenceHtml.includes('<div class="crumbs"><a href="#/grammar">Grammar</a><span class="sep">/</span><span>Quick reference</span></div>')) {
  failures.push("reference: breadcrumb should be Grammar / Quick reference");
}
if (!referenceHtml.includes('class="secondary btn-back" href="#/grammar"') || !referenceHtml.includes('btn-back-icon')) {
  failures.push("reference: standalone back button should use secondary btn-back with icon");
}
if (referenceHtml.includes('<h2>Word classes</h2>') || referenceHtml.includes('class="class-list"')) {
  failures.push("reference: Word classes card should be removed");
}

assertNoDashboardLabel("grammar", grammarHtml);
assertNoGrammarPageRef("grammar", grammarHtml);
if (grammarHtml.includes("Page numbers refer to")) {
  failures.push("grammar: intro still mentions page numbers");
}

const reviewExpiredHtml = views.reviewExpired();
const notFoundHtml = views.notFound();
assertNoDashboardLabel("reviewExpired", reviewExpiredHtml);
assertNoDashboardLabel("notFound", notFoundHtml);
if (!reviewExpiredHtml.includes('class="ghost btn-back" href="#/"') || !reviewExpiredHtml.includes('btn-back-icon')) {
  failures.push("reviewExpired: paired back button should use ghost btn-back with icon");
}

const grammarData = sandbox.window.GLOBASA_GRAMMAR;
const grammarChapterIds = ["core"].concat(grammarData.sections.map((section) => section.id)).concat(["tenses"]);
for (const chapterId of grammarChapterIds) {
  const chHtml = views.grammar(chapterId);
  check(`grammar/${chapterId}`, chHtml);
  assertNoDashboardLabel(`grammar/${chapterId}`, chHtml);
  assertNoGrammarPageRef(`grammar/${chapterId}`, chHtml);
  if (!chHtml.includes('<div class="crumbs"><a href="#/grammar">Grammar</a><span class="sep">/</span><span>')) {
    failures.push(`grammar/${chapterId}: breadcrumb should start with Grammar`);
  }
  if (!chHtml.includes('class="secondary btn-back" href="#/grammar"') || !chHtml.includes('btn-back-icon')) {
    failures.push(`grammar/${chapterId}: standalone back button should use secondary btn-back with icon`);
  }
  if (!chHtml.includes('<h2 class="grammar-toc-sub">On this page</h2>')) {
    failures.push(`grammar/${chapterId}: missing "On this page" sidebar section`);
  }
  if (!chHtml.includes('data-scroll="g-chapter-top"')) {
    failures.push(`grammar/${chapterId}: sidebar chapter links should scroll to g-chapter-top`);
  }
  const scrollTargets = [...chHtml.matchAll(/data-scroll="([^"]+)"/g)].map((m) => m[1]);
  for (const targetId of new Set(scrollTargets)) {
    if (!chHtml.includes(`id="${targetId}"`)) {
      failures.push(`grammar/${chapterId}: data-scroll target "${targetId}" is missing from chapter HTML`);
    }
  }
}
if (!grammarHtml.includes('href="#/grammar/core"') || !grammarHtml.includes('href="#/grammar/tenses"')) {
  failures.push("grammar: chapter index links are missing");
}
if (grammarHtml.includes('href="#/grammar/study"') || grammarHtml.toLowerCase().includes("seven-step")) {
  failures.push("grammar: redundant seven-step study path should be removed");
}
if (!views.grammar("study").includes("That grammar chapter does not exist.")) {
  failures.push("grammar/study: removed study chapter should render not found");
}
const soundsHtml = views.grammar("sounds");
if (!soundsHtml.includes('class="grammar-rules-grid"') || !soundsHtml.includes('class="grammar-rule"')) {
  failures.push("grammar/sounds: rules should render inside .grammar-rules-grid cards");
}
if (grammarHtml.includes('id="g-sounds"')) {
  failures.push("grammar: chapter content should not be inlined on the index");
}
const tenseHtml = views.grammar("tenses");
if (!tenseHtml.includes('id="g-tenses"') || !tenseHtml.includes('id="tense-group-simple"')) {
  failures.push("grammar/tenses: tense chapter content is missing");
}
if (tenseHtml.includes("tense-practice") || tenseHtml.includes("Practise this pattern") || tenseHtml.includes('href="#/lesson/')) {
  failures.push("grammar/tenses: practice shortcuts and lesson links should be removed");
}
if (tenseHtml.includes('class="grammar-source"') || tenseHtml.includes('class="grammar-mini-link"')) {
  failures.push("grammar/tenses: kicker labels and mini Top links should be removed");
}
if (tenseHtml.includes('<h2 class="grammar-toc-sub">Tables</h2>') || !tenseHtml.includes('<a href="#/reference">Quick reference</a></nav>')) {
  failures.push("grammar/tenses: Quick reference should be the last item under Chapters without a Tables heading");
}
if (views.grammarChapterTitle("tenses") !== "Verb tenses") {
  failures.push("grammarChapterTitle: tense chapter title is missing or outdated");
}
if (views.grammarChapterTitle("verbforms") !== "Mood, voice, and negation") {
  failures.push("grammarChapterTitle: verbforms title should be Mood, voice, and negation");
}
const expectedGrammarOrder = ["core", "sounds", "words", "verbs", "pronouns", "function", "correlatives", "numbers", "tenses", "verbforms", "wordorder", "relatives", "formation", "traps"];
let prevOrderPos = -1;
for (const id of expectedGrammarOrder) {
  const pos = grammarHtml.indexOf(`href="#/grammar/${id}"`);
  if (pos < 0 || pos <= prevOrderPos) {
    failures.push(`grammar: chapter "${id}" is missing or out of expected order`);
  }
  prevOrderPos = pos;
}
const trapsHtml = views.grammar("traps");
if (!trapsHtml.includes('href="#/grammar/formation">← Word formation</a>') || trapsHtml.includes('aria-label="Chapter navigation"><a class="secondary" href="#/grammar/formation">← Word formation</a><a')) {
  failures.push("grammar/traps: should be the final chapter with no next link");
}
if (!settingsHtml.includes('id="dynamic-toggle"') ||
  !settingsHtml.includes('id="custom-keyboard-toggle"') ||
  !settingsHtml.includes('id="settings-appearance"') ||
  !settingsHtml.includes('data-action="select-theme"') ||
  !settingsHtml.includes('data-action="reset-progress"') ||
  !settingsHtml.includes('data-action="sign-out"')) {
  failures.push("settings: practice, appearance, progress, or sign-out control is missing");
}
if (!/<input type="checkbox" id="custom-keyboard-toggle" checked>/.test(settingsHtml)) {
  failures.push("settings: #custom-keyboard-toggle should be checked by default");
}
sandbox.window.GlobasaStorage.setCustomKeyboard(false);
const settingsKbOffHtml = views.settings();
sandbox.window.GlobasaStorage.setCustomKeyboard(true);
if (/<input type="checkbox" id="custom-keyboard-toggle" checked>/.test(settingsKbOffHtml) ||
  !settingsKbOffHtml.includes('id="custom-keyboard-toggle"')) {
  failures.push("settings: #custom-keyboard-toggle should render unchecked when disabled");
}
if (settingsHtml.includes('data-theme-id="auto"') || settingsHtml.includes("theme-auto-btn")) {
  failures.push("settings: System (Auto) button must not be rendered");
}
const themes = sandbox.window.GlobasaThemes;
for (const theme of themes.THEMES) {
  if (!settingsHtml.includes(`data-theme-id="${theme.id}"`)) {
    failures.push(`settings: missing theme swatch for "${theme.id}"`);
  }
}
const themePickerHtml = views.themePicker("auto", themes.get("light"));
check("theme-picker", themePickerHtml);
if (!themePickerHtml.includes('id="theme-picker-title"') || !themePickerHtml.includes('id="theme-picker-close"')) {
  failures.push("theme-picker: header or close control is missing");
}
if (themePickerHtml.includes('data-theme-id="auto"') || themePickerHtml.includes("theme-auto-btn")) {
  failures.push("theme-picker: System (Auto) button must not be rendered");
}
if (!/<button class="theme-swatch is-active"[^>]*data-theme-id="light"/.test(themePickerHtml)) {
  failures.push("theme-picker: auto-resolved light theme should highlight the Parchment swatch");
}
const fonts = sandbox.window.GlobasaFonts;
if (!settingsHtml.includes('id="settings-font-host"') ||
  !settingsHtml.includes('data-action="select-font"') ||
  !settingsHtml.includes('data-form="custom-font"')) {
  failures.push("settings: font family host, preset button, or custom font form is missing");
}
for (const font of fonts.FONTS) {
  if (!settingsHtml.includes(`data-font-id="${font.id}"`)) {
    failures.push(`settings: missing font preset "${font.id}"`);
  }
}
const fontPickerHtml = views.themePicker("auto", themes.get("light"), { tab: "font", font: "mono", customFont: "" });
check("theme-picker/font", fontPickerHtml);
if (!fontPickerHtml.includes('data-action="select-font"') || !fontPickerHtml.includes('data-form="custom-font"')) {
  failures.push("theme-picker/font: preset buttons or custom font form missing");
}
const fontGridUnlockedHtml = views.fontGrid("default", "");
check("font-grid/default", fontGridUnlockedHtml);
if (!fontGridUnlockedHtml.includes('class="secondary font-custom-apply"') ||
  fontGridUnlockedHtml.includes("is-locked") ||
  fontGridUnlockedHtml.includes("readonly")) {
  failures.push("font-grid/default: unlocked state should show editable input and Use local button");
}
const fontGridLockedHtml = views.fontGrid("custom", "Roboto Mono");
check("font-grid/custom", fontGridLockedHtml);
if (!fontGridLockedHtml.includes("font-custom-field is-locked") ||
  !fontGridLockedHtml.includes("readonly") ||
  !fontGridLockedHtml.includes("font-local-badge") ||
  !fontGridLockedHtml.includes('value="Roboto Mono"') ||
  !fontGridLockedHtml.includes('data-action="clear-custom-font"') ||
  fontGridLockedHtml.includes("font-custom-apply")) {
  failures.push("font-grid/custom: locked local font state is missing expected badge, readonly input, or clear control");
}
const backgrounds = sandbox.window.GlobasaBackgrounds;
if (!settingsHtml.includes('id="settings-bg-host"') ||
  !settingsHtml.includes('data-action="select-bg"') ||
  !settingsHtml.includes("heropatterns.com")) {
  failures.push("settings: background host, preset button, or Hero Patterns credit is missing");
}
for (const bg of backgrounds.BACKGROUNDS) {
  if (!settingsHtml.includes(`data-bg-id="${bg.id}"`)) {
    failures.push(`settings: missing background preset "${bg.id}"`);
  }
}
const bgPickerHtml = views.themePicker("auto", themes.get("light"), { tab: "background", background: "hexagons" });
check("theme-picker/background", bgPickerHtml);
if (!/<button class="bg-preset is-active"[^>]*data-bg-id="hexagons"/.test(bgPickerHtml)) {
  failures.push("theme-picker/background: hexagons preset should be marked is-active");
}
const sThemeIdx = settingsHtml.indexOf('id="settings-theme-host"');
const sBgIdx = settingsHtml.indexOf('id="settings-bg-host"');
const sFontIdx = settingsHtml.indexOf('id="settings-font-host"');
if (!(sThemeIdx > 0 && sThemeIdx < sFontIdx && sFontIdx < sBgIdx)) {
  failures.push("settings: Appearance order must be Theme -> Font Family -> Background");
}
for (const subtitle of [
  "Choose a colour theme for the whole app.",
  "Choose a typeface preset or apply a font installed on your device.",
  "Add a subtle pattern behind cards, tinted to match your active theme."
]) {
  if (settingsHtml.includes(subtitle)) {
    failures.push(`settings: removed subtitle still present — "${subtitle}"`);
  }
}
if (/localstorage/i.test(settingsHtml)) {
  failures.push("settings: must not expose the term localStorage in user-facing copy");
}
if (!settingsHtml.includes('id="settings-reset-appearance"') ||
  !settingsHtml.includes('data-action="reset-appearance"')) {
  failures.push("settings: reset appearance button is missing");
}
if (!/<button class="theme-picker-reset"[^>]*data-action="reset-appearance" disabled>/.test(themePickerHtml)) {
  failures.push("theme-picker: reset button should be disabled when all appearance settings are default");
}
if (!/<button class="theme-picker-reset"[^>]*data-action="reset-appearance">/.test(bgPickerHtml)) {
  failures.push("theme-picker/background: reset button should be enabled when background is non-default");
}
const pThemeIdx = themePickerHtml.indexOf('data-tab="theme"');
const pBgIdx = themePickerHtml.indexOf('data-tab="background"');
const pFontIdx = themePickerHtml.indexOf('data-tab="font"');
if (!(pThemeIdx > 0 && pThemeIdx < pFontIdx && pFontIdx < pBgIdx)) {
  failures.push("theme-picker: tab order must be Theme -> Font Family -> Background");
}

for (const area of curriculum.areas) {
  const areaHtml = views.areaPage(area.id);
  check(`area/${area.id}`, areaHtml);
  assertNoDashboardLabel(`area/${area.id}`, areaHtml);
  assertNoGrammarPageRef(`area/${area.id}`, areaHtml);
  if (!areaHtml.includes(`<div class="crumbs"><a href="#/">Home</a><span class="sep">/</span><span>`)) {
    failures.push(`area/${area.id}: breadcrumb should start with Home`);
  }
}

if (!dashboardHtml.includes('href="#/area/foundations"')) {
  failures.push("dashboard: compact area links are missing");
}
if (!/class="slot is-[a-z]+ is-challenge"/.test(dashboardHtml)) {
  failures.push("dashboard: challenge slot is missing");
}
if (dashboardHtml.includes("challenge-tag") || dashboardHtml.includes("slot-star")) {
  failures.push("dashboard: challenge chip or slot star should not be rendered");
}
if (!dashboardHtml.includes('<span class="card-label">Review</span>')) {
  failures.push("dashboard: idle review card label is missing");
}

const challengeConcept = curriculum.byId["chal-foundations"];
const foundationArea = views.areaPage("foundations");
if (!views.isChallenge(challengeConcept)) failures.push("isChallenge: chal-foundations was not detected");
if (views.isChallenge(curriculum.byId["read-s14-tyojan-de-bwaw"])) {
  failures.push("isChallenge: a story that mentions challenge was detected");
}
if (!/class="concept-card [^"]*is-challenge/.test(foundationArea)) {
  failures.push("area/foundations: challenge card styling is missing");
}
if (!foundationArea.includes('<svg class="challenge-watermark"') || !foundationArea.includes('<svg class="challenge-dot"')) {
  failures.push("area/foundations: challenge SVG star watermark or header dot is missing");
}
if (!foundationArea.includes('class="secondary btn-back" href="#/"') || !foundationArea.includes('btn-back-icon')) {
  failures.push("area/foundations: standalone back button should use secondary btn-back with icon");
}
if (foundationArea.includes("challenge-tag")) {
  failures.push("area/foundations: challenge chip should not be rendered");
}
if (foundationArea.includes("10 exercises")) {
  failures.push("area/foundations: concept cards should not show '10 exercises'");
}

const transitiveLessonHtml = views.lesson("wc-transitive");
const expectedTransitiveCrumb = '<div class="crumbs"><a href="#/">Home</a><span class="sep">/</span><a href="#/area/word-classes">Word categorization</a><span class="sep">/</span><span>Transitive verbs</span></div>';
if (!transitiveLessonHtml.includes(expectedTransitiveCrumb)) {
  failures.push("lesson/wc-transitive: breadcrumb should be Home / Word categorization / Transitive verbs");
}
if (!transitiveLessonHtml.includes('class="ghost btn-back" href="#/" aria-keyshortcuts="Escape"') || !transitiveLessonHtml.includes('btn-back-icon')) {
  failures.push("lesson/wc-transitive: paired back button should use ghost btn-back with icon");
}
if (transitiveLessonHtml.includes("10 exercises")) {
  failures.push("lesson/wc-transitive: lesson header should not show '10 exercises'");
}

const firstConcept = curriculum.concepts[0];
const secondConcept = curriculum.concepts[1];
const lastConcept = curriculum.concepts[curriculum.concepts.length - 1];
if (!views.nextConcept(firstConcept.id) || views.nextConcept(firstConcept.id).id !== secondConcept.id) {
  failures.push("nextConcept: did not follow the curriculum order");
}
if (views.nextConcept(lastConcept.id) !== null) {
  failures.push("nextConcept: returned a concept after the last lesson");
}

sandbox.window.GlobasaStorage.finishLesson(firstConcept.id, 10, 10);
const activeDashboardHtml = views.dashboard({});
check("dashboard/active", activeDashboardHtml);
if (!activeDashboardHtml.includes('<span class="card-label">Review</span>')) {
  failures.push("dashboard/active: review card label is missing");
}
if (!activeDashboardHtml.includes('<span class="card-label">Last lesson</span>')) {
  failures.push("dashboard/active: last lesson card label is missing");
}
const masteredResults = views.results(firstConcept.id, null);
if (!masteredResults.includes(`href="#/lesson/${secondConcept.id}"`)) {
  failures.push("results: mastered lesson has no next-concept link");
}
if (!masteredResults.includes('aria-keyshortcuts="n"')) {
  failures.push("results: next-concept shortcut is missing");
}
if (!masteredResults.includes('aria-keyshortcuts="h"')) {
  failures.push("results: Home shortcut (H) is missing");
}
if (!masteredResults.includes('class="ghost btn-back" href="#/" aria-keyshortcuts="h"') || !masteredResults.includes('btn-back-icon')) {
  failures.push("results: paired back button should use ghost btn-back with icon");
}
assertNoDashboardLabel("results/mastered", masteredResults);
if (!masteredResults.includes(`<a href="#/area/${firstConcept.area}">`)) {
  failures.push("results: breadcrumb should include area link");
}

let screens = 0;
let readingScreens = 0;
for (const concept of curriculum.concepts) {
  const item = curriculum.byId[concept.id];
  const lessonHtml = views.lesson(concept.id);
  check(`lesson/${concept.id}`, lessonHtml);
  assertNoDashboardLabel(`lesson/${concept.id}`, lessonHtml);
  assertNoGrammarPageRef(`lesson/${concept.id}`, lessonHtml);

  if (concept.area === "reading") {
    if (!views.hasReadingText(item)) failures.push(`hasReadingText: ${concept.id} returned false`);
    const readHtml = views.reading(concept.id);
    screens += 1;
    readingScreens += 1;
    check(`reading/${concept.id}`, readHtml);
    assertNoDashboardLabel(`reading/${concept.id}`, readHtml);
    if (!readHtml.includes(`<a href="#/area/${concept.area}">`)) {
      failures.push(`reading/${concept.id}: breadcrumb should include area link`);
    }
    if (!readHtml.includes('class="reading-text" data-gl-lookup="all"')) {
      failures.push(`reading/${concept.id}: missing lookup-enabled .reading-text container`);
    }
    if (!readHtml.includes('data-action="start-questions"') || !readHtml.includes(">Next<")) {
      failures.push(`reading/${concept.id}: missing Next button`);
    }
    if (!readHtml.includes(`href="#/lesson/${concept.id}"`)) {
      failures.push(`reading/${concept.id}: missing back-to-lesson link`);
    }
    if (!readHtml.includes(`class="ghost btn-back" href="#/lesson/${concept.id}"`) || !readHtml.includes('btn-back-icon')) {
      failures.push(`reading/${concept.id}: paired back button should use ghost btn-back with icon`);
    }
    const enTitleInLookup = /data-gl-lookup="[^"]*"[^>]*>[^<]*reading-title-en/.test(readHtml) ||
      /data-gl-lookup="[^"]*">[^<]*<span class="reading-title-en">/.test(readHtml);
    if (enTitleInLookup) {
      failures.push(`reading/${concept.id}: .reading-title-en must not be inside data-gl-lookup`);
    }
  } else if (views.hasReadingText(item)) {
    failures.push(`hasReadingText: non-reading concept ${concept.id} returned true`);
  }

  concept.exercises.forEach((exercise, index) => {
    screens += 1;
    const exHtml = views.exercise(concept.id, index, engine.createSession(item, index));
    check(`exercise/${exercise.id}`, exHtml);
    assertNoDashboardLabel(`exercise/${exercise.id}`, exHtml);
    const renderedPreview = engine.instance(engine.createSession(item, index), exercise);
    const expectGlKb = renderedPreview.type === "fill" || (renderedPreview.type === "translate" && renderedPreview.direction === "en-gl");
    if (expectGlKb) {
      if (!exHtml.includes('data-globasa-input="true"') || !exHtml.includes('id="exercise-kb-inline-toggle"')) {
        failures.push(`exercise/${exercise.id}: Globasa writing exercise missing data-globasa-input or inline keyboard toggle`);
      }
    } else if (exHtml.includes('data-globasa-input="true"') || exHtml.includes('id="exercise-kb-inline-toggle"')) {
      failures.push(`exercise/${exercise.id}: non-Globasa writing exercise must not expose custom Globasa keyboard hooks`);
    }
    if (!exHtml.includes(`<a href="#/area/${concept.area}">`)) {
      failures.push(`exercise/${exercise.id}: breadcrumb should include area link`);
    }
    if (!exHtml.includes(`class="ghost btn-back" href="#/lesson/${concept.id}"`) || !exHtml.includes('btn-back-icon')) {
      failures.push(`exercise/${exercise.id}: paired back button should use ghost btn-back with icon`);
    }

    /* Answer it wrong so the feedback branch — correct answer, diff, explanation
       — is checked too. */
    const session = engine.createSession(item, index);
    const rendered = engine.instance(session, exercise);
    session.response = rendered.type === "mcq" ? (rendered.correct + 1) % rendered.options.length : "definitely wrong";
    session.feedback = engine.evaluate(rendered, session.response);
    session.submitted = true;
    session.results[rendered.id] = session.feedback.correct;
    const fbHtml = views.exercise(concept.id, index, session);
    check(`feedback/${exercise.id}`, fbHtml);
    assertNoDashboardLabel(`feedback/${exercise.id}`, fbHtml);
    if (fbHtml.includes('id="exercise-kb-inline-toggle"')) {
      failures.push(`feedback/${exercise.id}: submitted exercise must not render inline keyboard toggle`);
    }
  });
}

if (!views.reading(firstConcept.id).includes("Page not found")) {
  failures.push("reading: non-reading concept did not return Page not found");
}
const sampleReading = curriculum.concepts.find((concept) => concept.area === "reading");
sandbox.window.GlobasaStorage.setWordLookup(true);
const readingHintOn = views.reading(sampleReading.id);
sandbox.window.GlobasaStorage.setWordLookup(false);
const readingHintOff = views.reading(sampleReading.id);
sandbox.window.GlobasaStorage.setWordLookup(true);
if (!readingHintOn.includes("Hover or tap any Globasa word for its definition.")) {
  failures.push("reading: word-lookup hint missing when enabled");
}
if (readingHintOff.includes("Hover or tap any Globasa word for its definition.")) {
  failures.push("reading: word-lookup hint shown when disabled");
}

/* Verify all four lesson-card status pill variants on an area page. */
const statusAreaId = curriculum.areas[0].id;
const statusConcepts = curriculum.concepts.filter((c) => c.area === statusAreaId);
sandbox.window.GlobasaStorage.reset();
if (statusConcepts.length >= 4) {
  const [cNew, cProg, cDone, cBest] = statusConcepts;
  /* cNew: untouched */
  /* cProg: 1 answered */
  sandbox.window.GlobasaStorage.recordAnswer(cProg.id, cProg.exercises[0].id, true);
  /* cDone: all answered, bestScore < 10 */
  cDone.exercises.forEach((ex, i) => {
    sandbox.window.GlobasaStorage.recordAnswer(cDone.id, ex.id, i < 9);
  });
  sandbox.window.GlobasaStorage.finishLesson(cDone.id, 9, cDone.exercises.length);
  /* cBest: all answered, bestScore === 10 */
  cBest.exercises.forEach((ex) => {
    sandbox.window.GlobasaStorage.recordAnswer(cBest.id, ex.id, true);
  });
  sandbox.window.GlobasaStorage.finishLesson(cBest.id, 10, cBest.exercises.length);

  const statusAreaHtml = views.areaPage(statusAreaId);
  check(`area/${statusAreaId}/statuses`, statusAreaHtml);
  if (!statusAreaHtml.includes('<span class="status-pill">New</span>')) {
    failures.push(`area/${statusAreaId}/statuses: missing New status pill`);
  }
  if (!/<span class="status-pill progress"><span class="status-pill-dot" aria-hidden="true"><\/span>In progress<\/span>/.test(statusAreaHtml)) {
    failures.push(`area/${statusAreaId}/statuses: missing In progress status pill with dot`);
  }
  if (!/<span class="status-pill done"><svg class="status-pill-icon"[^>]*>.*?<\/svg>Complete<\/span>/.test(statusAreaHtml)) {
    failures.push(`area/${statusAreaId}/statuses: missing Complete status pill with icon`);
  }
  if (!/<span class="status-pill best"><svg class="status-pill-icon"[^>]*>.*?<\/svg>Mastered<\/span>/.test(statusAreaHtml)) {
    failures.push(`area/${statusAreaId}/statuses: missing Mastered status pill with icon`);
  }
} else {
  failures.push(`area/${statusAreaId}/statuses: expected at least 4 concepts`);
}
sandbox.window.GlobasaStorage.reset();

/* Baseyu full-pack render sweep: verifies zero marker leaks and pack-aware labels across every Baseyu screen. */
{
  const byStore = {};
  const byLocalStorage = {
    getItem: (key) => (key in byStore ? byStore[key] : null),
    setItem: (key, value) => { byStore[key] = String(value); },
    removeItem: (key) => { delete byStore[key]; }
  };
  const bySandbox = {
    window: { localStorage: byLocalStorage },
    document: { title: "", querySelectorAll: () => [] },
    navigator: { platform: "Linux", userAgent: "Mozilla/5.0" },
    localStorage: byLocalStorage,
    console
  };
  const byCtx = vm.createContext(bySandbox);
  for (const file of [
    "data/baseyu/words.js",
    "data/baseyu/curriculum.js",
    "data/baseyu/grammar.js",
    "data/baseyu/tenses.js",
    "js/languages.js",
    "js/normalize.js",
    "js/diff.js",
    "js/storage.js",
    "js/themes.js",
    "js/fonts.js",
    "js/backgrounds.js",
    "js/exercise-engine.js",
    "js/review.js",
    "js/word-lookup.js",
    "js/text-reader.js",
    "data/baseyu/syntax.js",
    "js/word-classes.js",
    "data/baseyu/pack.js",
    "js/views.js"
  ]) {
    vm.runInContext(fs.readFileSync(file, "utf8"), byCtx, { filename: file });
  }
  const byC = bySandbox.window.BASEYU_CURRICULUM;
  const byG = bySandbox.window.BASEYU_GRAMMAR;
  const byViews = bySandbox.window.GlobasaViews;
  const byEngine = bySandbox.window.GlobasaEngine;

  check("baseyu/dashboard", byViews.dashboard({}));
  check("baseyu/grammar", byViews.grammar());
  check("baseyu/grammar/core", byViews.grammar("core"));
  check("baseyu/grammar/tenses", byViews.grammar("tenses"));
  for (const sec of byG.sections) check(`baseyu/grammar/${sec.id}`, byViews.grammar(sec.id));
  check("baseyu/reference", byViews.reference());
  for (const area of byC.areas) check(`baseyu/area/${area.id}`, byViews.areaPage(area.id));
  for (const concept of byC.concepts) {
    check(`baseyu/lesson/${concept.id}`, byViews.lesson(concept.id));
    if (concept.area === "reading") {
      const readHtml = byViews.reading(concept.id);
      check(`baseyu/reading/${concept.id}`, readHtml);
      if (!readHtml.includes("Hover or tap any Baseyu word for its definition.")) {
        failures.push(`baseyu/reading/${concept.id}: missing Baseyu word-lookup hint`);
      }
    }
    const item = byC.byId[concept.id];
    concept.exercises.forEach((exercise, index) => {
      const exHtml = byViews.exercise(concept.id, index, byEngine.createSession(item, index));
      check(`baseyu/exercise/${exercise.id}`, exHtml);
      if (exercise.type === "translate") {
        const expectedDir = exercise.direction === "en-by" ? "English → Baseyu" : "Baseyu → English";
        if (!exHtml.includes(expectedDir)) {
          failures.push(`baseyu/exercise/${exercise.id}: missing direction label "${expectedDir}"`);
        }
      }
      const session = byEngine.createSession(item, index);
      const rendered = byEngine.instance(session, exercise);
      session.response = rendered.type === "mcq" ? (rendered.correct + 1) % rendered.options.length : "definitely wrong";
      session.feedback = byEngine.evaluate(rendered, session.response);
      session.submitted = true;
      session.results[rendered.id] = session.feedback.correct;
      check(`baseyu/feedback/${exercise.id}`, byViews.exercise(concept.id, index, session));
    });
  }
  const pureTargetGlHtml = views.exercise("bas-nouns", 0, engine.createSession(curriculum.byId["bas-nouns"], 0));
  if (!pureTargetGlHtml.includes('class="option-text is-target-only"')) {
    failures.push("bas-nouns-1: pure Globasa MCQ options should carry .is-target-only");
  }
  const mixedByHtml = byViews.exercise("by-alphabet", 3, byEngine.createSession(byC.byId["by-alphabet"], 3));
  if (mixedByHtml.includes('class="option-text is-target-only"')) {
    failures.push("by-alphabet-4: mixed English + Baseyu MCQ options must not carry .is-target-only");
  }
  const pureByHtml = byViews.exercise("by-alphabet", 0, byEngine.createSession(byC.byId["by-alphabet"], 0));
  if (!pureByHtml.includes('class="option-text is-target-only"')) {
    failures.push("by-alphabet-1: pure Baseyu MCQ options should carry .is-target-only");
  }
}

if (failures.length) {
  console.error(`Render tests failed (${failures.length}):`);
  failures.slice(0, 25).forEach((line) => console.error("  " + line));
  process.exit(1);
}

console.log(`Render tests passed (${screens * 2 - readingScreens + 5 + curriculum.areas.length + grammarChapterIds.length} Globasa screens + full Baseyu pack sweep: ${curriculum.concepts.length} Globasa lessons, 53 Baseyu lessons).`);
