#!/usr/bin/env node
/* Focused tests for inline Globasa word lookup indexing, tokenization, and default setting. */

import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function makeSandbox(initialStore = {}) {
  const store = { ...initialStore };
  const localStorage = {
    getItem: (key) => (key in store ? store[key] : null),
    setItem: (key, value) => { store[key] = String(value); },
    removeItem: (key) => { delete store[key]; }
  };
  const sandbox = {
    window: { localStorage },
    localStorage,
    console
  };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, "data/words.js"), "utf8"), sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, "js/storage.js"), "utf8"), sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, "js/word-lookup.js"), "utf8"), sandbox);
  return sandbox;
}

let failed = 0;

function check(label, actual, expected) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) {
    failed += 1;
    console.error(`${label}: got ${a}; expected ${e}`);
  }
}

/* 1. Storage default, legacy migration, persistence, and reset */
const s1 = makeSandbox();
check("wordLookup defaults to true on empty state", s1.window.GlobasaStorage.getWordLookup(), true);
s1.window.GlobasaStorage.setWordLookup(false);
check("wordLookup persists false", s1.window.GlobasaStorage.getWordLookup(), false);
const saved = JSON.parse(s1.localStorage.getItem("globasa.progress.v1"));
check("wordLookup saved in settings", saved.settings.wordLookup, false);
s1.window.GlobasaStorage.reset();
check("wordLookup resets to true", s1.window.GlobasaStorage.getWordLookup(), true);

const legacy = makeSandbox({
  "globasa.progress.v1": JSON.stringify({
    version: 1,
    concepts: {},
    lastConcept: null,
    settings: { theme: "dark" }
  })
});
check("wordLookup defaults to true for legacy saved state", legacy.window.GlobasaStorage.getWordLookup(), true);

/* 2. Dictionary indexing (Globasa headwords only, expressions, parenthetical prefixes, homonyms) */
const L = s1.window.GlobasaWordLookup;
const index = L.buildIndex(s1.window.GLOBASA_WORDS.entries);

check("single word doste indexed", Boolean(index.byWord.doste && index.byWord.doste.length === 1), true);
check("multi-word expression fe folo indexed", Boolean(index.byWord["fe folo"]), true);
check("multi-word expression xafe ki indexed", Boolean(index.byWord["xafe ki"]), true);
check("multi-word expression fe hataya ki indexed", Boolean(index.byWord["fe hataya ki"]), true);
check("parenthetical prefix '(fe) ban mara' indexed with prefix", Boolean(index.byWord["fe ban mara"]), true);
check("parenthetical prefix '(fe) ban mara' indexed without prefix", Boolean(index.byWord["ban mara"]), true);
check("homonym sofi has multiple entries", (index.byWord.sofi || []).length > 1, true);
check("homonym sari has multiple entries", (index.byWord.sari || []).length > 1, true);
check("English-only word 'friend' is NOT indexed", Boolean(index.byWord.friend), false);
check("English-only word 'kitchen' is NOT indexed", Boolean(index.byWord.kitchen), false);

/* 3. Tokenization */
const t1 = L.tokenizeText("Mi le idi fe hataya ki te sen.", index);
check(
  "greedy longest expression matches 'fe hataya ki'",
  t1.filter((s) => s.type === "match").map((s) => s.key),
  ["mi", "le", "idi", "fe hataya ki", "te", "sen"]
);
check("tokenize preserves exact original text", t1.map((s) => s.text).join(""), "Mi le idi fe hataya ki te sen.");

const t2 = L.tokenizeText("fe, folo", index);
check(
  "does not bridge multi-word expression across punctuation",
  t2.filter((s) => s.type === "match").map((s) => s.key),
  ["fe", "folo"]
);
check("punctuation preserved between split matches", t2.map((s) => s.text).join(""), "fe, folo");

const t3 = L.tokenizeText("bus-tiketo", index);
check(
  "hyphenated compound falls back to parts",
  t3,
  [
    { type: "match", text: "bus", key: "bus" },
    { type: "text", text: "-" },
    { type: "match", text: "tiketo", key: "tiketo" }
  ]
);

const t4 = L.tokenizeText("Sam ji Johan", index);
check(
  "unmatched proper names stay plain text",
  t4,
  [
    { type: "text", text: "Sam " },
    { type: "match", text: "ji", key: "ji" },
    { type: "text", text: " Johan" }
  ]
);

const t5 = L.tokenizeText("Doste!", index);
check(
  "capitalization and trailing punctuation preserved",
  t5,
  [
    { type: "match", text: "Doste", key: "doste" },
    { type: "text", text: "!" }
  ]
);

if (failed) {
  console.error(`\n${failed} word lookup test(s) failed.`);
  process.exit(1);
}
console.log("Word lookup tests passed (22 checks).");
