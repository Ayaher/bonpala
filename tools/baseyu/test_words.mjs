#!/usr/bin/env node
/* Focused tests for Baseyu dictionary (data/baseyu/words.js) and pack word-class coverage (data/baseyu/pack.js). */

import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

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

function makeSandbox() {
  const sandbox = { window: {}, console };
  vm.createContext(sandbox);
  for (const file of [
    "data/baseyu/words.js",
    "js/languages.js",
    "js/word-classes.js",
    "data/baseyu/pack.js"
  ]) {
    vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), sandbox, { filename: file });
  }
  return sandbox;
}

const sb = makeSandbox();
const W = sb.window.BASEYU_WORDS;
const L = sb.window.AppLanguages;
const WC = sb.window.GlobasaWordClasses;
const pack = L.get("baseyu");

/* 1. Basic payload integrity */
check("BASEYU_WORDS count matches entries length", W.count, W.entries.length);
check("BASEYU_WORDS has > 11,200 entries", W.count > 11200, true);
check("baseyu pack registered", Boolean(pack), true);
check("baseyu pack has wordClasses config", Boolean(pack && pack.wordClasses), true);

let emptyWords = 0;
let emptyGlosses = 0;
let untrimmed = 0;
const seenTriples = new Set();
let duplicates = 0;

for (const entry of W.entries) {
  const [word, cls, gloss, cat] = entry;
  if (!word) emptyWords += 1;
  if (!gloss) emptyGlosses += 1;
  if (word !== word.trim() || gloss !== gloss.trim()) untrimmed += 1;
  const triple = `${word}\0${cls}\0${gloss}`;
  if (seenTriples.has(triple)) duplicates += 1;
  seenTriples.add(triple);
  if (!cls || !cat) {
    failed += 1;
    console.error(`FAIL entry missing class/category: ${JSON.stringify(entry)}`);
  }
}

check("zero empty words", emptyWords, 0);
check("zero empty glosses", emptyGlosses, 0);
check("zero untrimmed words or glosses", untrimmed, 0);
check("zero exact (word, class, gloss) duplicates", duplicates, 0);

/* 2. Zero leaked raw CSV codes / typos */
const forbiddenClasses = [
  ".m.", ".as.", ".v.", ".f.", ".aj.", ".g.", ".pur.", ".tuk.", ".par.", ".kj.", ".pm.",
  "as", "as,", "m.", "m.m.", "v.", "v,", "mp.", "ad.v.", "m.v.", "other"
];
for (const bad of forbiddenClasses) {
  check(`no leaked raw class "${bad}"`, bad in W.classes, false);
}

/* 3. Specific normalization & category spot checks */
const findEntries = (word) => W.entries.filter((e) => e[0] === word);
check("mi mapped to pron", findEntries("mi").map((e) => e[1]), ["pron"]);
check("kude mapped to v.mod", findEntries("kude").map((e) => e[1]), ["v.mod"]);
check("wude mapped to v.mod", findEntries("wude").map((e) => e[1]), ["v.mod"]);
check("raumo mapped to adv", findEntries("raumo").map((e) => e[1]), ["adv"]);
check("resikelu mapped to n and v", findEntries("resikelu").map((e) => e[1]), ["n", "v"]);
check("estokedo mapped to adj", findEntries("estokedo").map((e) => e[1]), ["adj"]);
check("atas mapped to adj; prep", findEntries("atas").map((e) => e[1]), ["adj; prep"]);
check("nije mapped to adj; prep", findEntries("nije").map((e) => e[1]), ["adj; prep"]);
check("-(a)bil mapped to sfx / affix", findEntries("-(a)bil").map((e) => [e[1], e[3]]), [["sfx", "affix"]]);
check("pag(u)- mapped to pfx / affix", findEntries("pag(u)-").map((e) => [e[1], e[3]]), [["pfx", "affix"]]);
check("dosta category is root", findEntries("dosta").some((e) => e[3] === "root"), true);
check("Afrika category is proper word", findEntries("Afrika").map((e) => e[3]), ["proper word"]);
check("kuzin-kitab category is compound", findEntries("kuzin-kitab").map((e) => e[3]), ["compound"]);

/* 4. 100% explicit word-class coverage and unique full names */
const cfg = pack.wordClasses;
const validGroups = new Set(cfg.groups.map((g) => g.id));
const classKeys = Object.keys(W.classes);
const fullNames = new Set();

for (const key of classKeys) {
  const def = cfg.definitions[key];
  check(`explicit Baseyu definition exists for "${key}"`, Boolean(def), true);
  if (!def) continue;
  check(`non-empty name for "${key}"`, typeof def.name === "string" && def.name.trim().length > 0, true);
  check(`unique name for "${key}" (${def.name})`, fullNames.has(def.name), false);
  fullNames.add(def.name);
  check(`substantive meaning for "${key}"`, typeof def.meaning === "string" && def.meaning.trim().length >= 25, true);
  check(`valid group for "${key}"`, validGroups.has(def.group), true);

  const info = WC.describe(key, W, cfg);
  check(`csvCodes populated for "${key}"`, Array.isArray(info.csvCodes) && info.csvCodes.length > 0, true);
  check(`count matches payload for "${key}"`, info.count, W.classes[key]);
}

/* 5. Category labels cover every category */
for (const cat of Object.keys(W.categories)) {
  const label = WC.categoryLabel(cat, cfg);
  check(`category label non-empty for "${cat}"`, typeof label === "string" && label.trim().length > 0, true);
  check(`explicit category label exists for "${cat}"`, Object.prototype.hasOwnProperty.call(cfg.categoryLabels, cat), true);
}

/* 6. Grouped guide covers all classes */
const grouped = WC.grouped(W, cfg);
const groupedCount = grouped.reduce((sum, g) => sum + g.items.length, 0);
check("grouped guide contains every Baseyu class", groupedCount, classKeys.length);

if (failed > 0) {
  console.error(`\nBaseyu word tests FAILED: ${failed}/${total} checks failed.`);
  process.exit(1);
}
console.log(`Baseyu word tests passed (${total} checks, ${W.count.toLocaleString()} entries, ${classKeys.length} classes, ${Object.keys(W.categories).length} categories).`);
