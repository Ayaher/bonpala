#!/usr/bin/env node
/* Multi-language registry, per-language storage migration, view switching,
   and standalone single-language Baseyu extraction tests. */

import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

let total = 0;
let failed = 0;

function check(label, actual, expected) {
  total += 1;
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) {
    failed += 1;
    console.error(`FAIL ${label}: got ${a}; expected ${e}`);
  }
}

function makeSandbox(files, initialStorage = {}) {
  const store = { ...initialStorage };
  const localStorage = {
    getItem: (key) => (key in store ? store[key] : null),
    setItem: (key, value) => { store[key] = String(value); },
    removeItem: (key) => { delete store[key]; }
  };
  const sandbox = {
    window: {
      localStorage,
      matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
      addEventListener() {}
    },
    document: {
      title: "",
      querySelectorAll: () => [],
      addEventListener() {}
    },
    navigator: { platform: "Linux", userAgent: "Mozilla/5.0" },
    localStorage,
    console
  };
  vm.createContext(sandbox);
  for (const file of files) {
    vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), sandbox, { filename: file });
  }
  return { sandbox, win: sandbox.window, store };
}

const FULL_FILES = [
  "data/globasa/words.js",
  "data/globasa/curriculum.js",
  "data/globasa/grammar.js",
  "data/globasa/tenses.js",
  "data/baseyu/words.js",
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
  "js/syntax.js",
  "js/word-classes.js",
  "data/globasa/pack.js",
  "data/baseyu/syntax.js",
  "data/baseyu/pack.js",
  "js/views.js"
];

/* 1. Multi-language registry */
{
  const { win } = makeSandbox(FULL_FILES);
  const L = win.AppLanguages;
  const Storage = win.GlobasaStorage;
  const Views = win.GlobasaViews;

  check("two languages registered", L.list().map((p) => p.id), ["globasa", "baseyu"]);
  check("hasMultiple is true", L.hasMultiple(), true);
  check("defaultId is globasa", L.defaultId(), "globasa");
  check("isValid globasa", L.isValid("globasa"), true);
  check("isValid baseyu", L.isValid("baseyu"), true);
  check("isValid unknown", L.isValid("klingon"), false);

  check("globasa nav shows home/grammar/dictionary/reader/settings",
    ["home", "grammar", "dictionary", "reader", "settings"].map((k) => L.navVisible(k, "globasa")),
    [true, true, true, true, true]
  );
  check("baseyu nav hides home/grammar, shows dictionary/reader/settings",
    ["home", "grammar", "dictionary", "reader", "settings"].map((k) => L.navVisible(k, "baseyu")),
    [false, false, true, true, true]
  );
  check("baseyu routeAllowed dashboard is false", L.routeAllowed("dashboard", "baseyu"), false);
  check("baseyu routeAllowed grammar is false", L.routeAllowed("grammar", "baseyu"), false);
  check("baseyu routeAllowed reader is true", L.routeAllowed("reader", "baseyu"), true);
  check("baseyu routeAllowed dictionary is true", L.routeAllowed("dictionary", "baseyu"), true);
  check("baseyu routeAllowed dictionary-classes is true", L.routeAllowed("dictionary-classes", "baseyu"), true);
  check("baseyu routeAllowed settings is true", L.routeAllowed("settings", "baseyu"), true);
  check("baseyu defaultRoute is #/dictionary", L.defaultRouteFor("baseyu"), "#/dictionary");

  /* Storage language switch + progress isolation */
  Storage.finishLesson("syn-svo", 9, 10);
  check("globasa concept saved", Storage.getConcept("syn-svo").bestScore, 9);
  check("globasa lastConcept saved", Storage.getLastConcept(), "syn-svo");

  Storage.setLanguage("baseyu");
  L.setActive("baseyu");
  check("storage language persisted as baseyu", Storage.getLanguage(), "baseyu");
  check("baseyu bucket isolated from globasa concept", Storage.getConcept("syn-svo"), null);
  check("baseyu bucket has null lastConcept", Storage.getLastConcept(), null);

  Storage.finishLesson("by-basics", 8, 10);
  Storage.setTheme("nord");
  Storage.resetLanguage("baseyu");
  check("resetLanguage clears active baseyu progress", Storage.getConcept("by-basics"), null);
  check("resetLanguage preserves theme setting", Storage.getTheme(), "nord");

  Storage.setLanguage("globasa");
  L.setActive("globasa");
  check("resetLanguage(baseyu) preserved globasa progress", Storage.getConcept("syn-svo").bestScore, 9);

  /* Views render cleanly in both languages */
  const dictState = { dict: { query: "", classFilter: "all", categoryFilter: "all", limit: 20, classesQuery: "" } };

  const glDict = Views.dictionary(dictState);
  check("globasa dictionary mentions Globasa", glDict.includes("Search in Globasa or English"), true);
  check("globasa dictionary has word-list.csv link", glDict.includes("word-list.csv"), true);
  const glSettings = Views.settings();
  check("globasa settings has Language panel", glSettings.includes('id="settings-language"'), true);
  check("globasa settings has Practice panel", glSettings.includes("Dynamic questions"), true);
  check("globasa settings has Reset Globasa progress", glSettings.includes("Reset Globasa progress"), true);
  const glFooter = Views.footerNote();
  check("globasa footer credits Menalari", glFooter.includes("Menalari"), true);

  L.setActive("baseyu");
  const byDict = Views.dictionary(dictState);
  check("baseyu dictionary mentions Baseyu", byDict.includes("Search in Baseyu or English"), true);
  check("baseyu dictionary mentions Baseyu Word List", byDict.includes("Baseyu Word List"), true);
  check("baseyu dictionary shows Baseyu entry counts", byDict.includes("11,276 results"), true);
  const byClasses = Views.dictionaryClasses(dictState);
  check("baseyu word classes guide mentions Baseyu", byClasses.includes("how it works in Baseyu"), true);
  check("baseyu word classes guide includes Modal verb", byClasses.includes("Modal verb"), true);
  check("baseyu word classes guide includes Prefix", byClasses.includes("Prefix"), true);
  const byWidget = Views.dictionaryWidget("dosta");
  check("baseyu widget finds dosta", byWidget.includes("dosta"), true);
  const bySettings = Views.settings();
  check("baseyu settings has Language panel", bySettings.includes('id="settings-language"'), true);
  check("baseyu settings hides Practice panel while home=false", bySettings.includes("Dynamic questions"), false);
  check("baseyu settings hides Progress panel while home=false", bySettings.includes("data-action=\"reset-progress\""), false);
  const byFooter = Views.footerNote();
  check("baseyu footer credits Baseyu", byFooter.includes("Baseyu"), true);
  check("baseyu footer omits Globasa Menalari", byFooter.includes("Menalari"), false);
  const byNotFound = Views.notFound("Missing");
  check("baseyu notFound points back to #/dictionary", byNotFound.includes('href="#/dictionary"'), true);
  const byReaderEdit = Views.reader({ reader: { text: "", mode: "edit", checkLexicon: true, poetry: false } });
  check("baseyu reader edit placeholder uses Baseyu", byReaderEdit.includes("Paste or type Baseyu text here"), true);
  const byReaderRead = Views.reader({ reader: { text: "Mi suki pagufikar.", mode: "read", checkLexicon: true, poetry: false } });
  check("baseyu reader read mode marks derived pagufikar", byReaderRead.includes('data-lookup-derived="pagufikar"'), true);
  const byReaderCheck = Views.reader({ reader: { text: "Mi da na kula.", mode: "check", checkLexicon: true, poetry: false } });
  check("baseyu reader check mode catches vp-na-after-tense", byReaderCheck.includes("vp-na-after-tense"), true);
  check("baseyu reader check mode shows Orthography & interference scope", byReaderCheck.includes("Orthography &amp; interference"), true);
  const pickerHtml = Views.languagePicker();
  check("languagePicker lists Globasa and Baseyu", pickerHtml.includes('data-lang-id="globasa"') && pickerHtml.includes('data-lang-id="baseyu"'), true);
}

/* 2. Legacy v1 localStorage migration */
{
  const legacy = JSON.stringify({
    version: 1,
    concepts: { "syn-svo": { answers: { "syn-svo-1": { correct: true, attempts: 1 } }, bestScore: 10, lastScore: 10, runs: 1 } },
    lastConcept: "syn-svo",
    settings: { theme: "dark", wordLookup: false }
  });
  const { win } = makeSandbox(FULL_FILES, { "globasa.progress.v1": legacy });
  const Storage = win.GlobasaStorage;
  check("legacy migrates to globasa language", Storage.getLanguage(), "globasa");
  check("legacy preserves syn-svo under globasa", Storage.getConcept("syn-svo").bestScore, 10);
  check("legacy preserves lastConcept", Storage.getLastConcept(), "syn-svo");
  check("legacy preserves theme setting", Storage.getTheme(), "dark");
  check("legacy preserves wordLookup setting", Storage.getWordLookup(), false);
  Storage.setLanguage("baseyu");
  check("after switch, legacy syn-svo not in baseyu", Storage.getConcept("syn-svo"), null);
  Storage.setLanguage("globasa");
  check("after switch back, legacy syn-svo still in globasa", Storage.getConcept("syn-svo").bestScore, 10);
}

/* 3. Standalone Baseyu extraction (NO Globasa files loaded at all!) */
{
  const STANDALONE_BASEYU_FILES = [
    "data/baseyu/words.js",
    "js/languages.js",
    "js/storage.js",
    "js/themes.js",
    "js/fonts.js",
    "js/backgrounds.js",
    "js/word-lookup.js",
    "js/text-reader.js",
    "data/baseyu/syntax.js",
    "js/word-classes.js",
    "data/baseyu/pack.js",
    "js/views.js"
  ];
  const { win } = makeSandbox(STANDALONE_BASEYU_FILES);
  const L = win.AppLanguages;
  const Storage = win.GlobasaStorage;
  const Views = win.GlobasaViews;
  const dictState = { dict: { query: "", classFilter: "all", categoryFilter: "all", limit: 20, classesQuery: "" } };

  check("standalone hasMultiple is false", L.hasMultiple(), false);
  check("standalone active language is baseyu", L.getActiveId(), "baseyu");
  check("standalone storage defaults to baseyu", Storage.getLanguage(), "baseyu");
  check("standalone defaultRoute is #/dictionary", L.defaultRouteFor(), "#/dictionary");
  check("standalone dictionary renders Baseyu words", Views.dictionary(dictState).includes("11,276 results"), true);
  check("standalone word classes renders cleanly", Views.dictionaryClasses(dictState).includes("Modal verb"), true);
  check("standalone reader edit renders cleanly", Views.reader({ reader: { text: "", mode: "edit" } }).includes("Paste or type Baseyu text here"), true);
  check("standalone reader read annotates pagufikar", Views.reader({ reader: { text: "Mi suki pagufikar.", mode: "read" } }).includes('data-lookup-derived="pagufikar"'), true);
  check("standalone reader check catches vp-na-after-tense", Views.reader({ reader: { text: "Mi da na kula.", mode: "check", checkLexicon: true } }).includes("vp-na-after-tense"), true);
  check("standalone settings omits Language switcher panel", Views.settings().includes('id="settings-language"'), false);
  check("standalone notFound links to #/dictionary", Views.notFound("Nope").includes('href="#/dictionary"'), true);
}

if (failed > 0) {
  console.error(`\nLanguage tests FAILED: ${failed}/${total} checks failed.`);
  process.exit(1);
}
console.log(`Language tests passed (${total} checks: registry, isolation, migration, views, standalone Baseyu extraction).`);
