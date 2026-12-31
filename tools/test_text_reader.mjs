#!/usr/bin/env node
/* Unit tests for js/text-reader.js: verbatim tokenization, multi-word & hyphenated
   lookup, affix decomposition fallback, HTML escaping, and local draft storage. */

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
  vm.runInContext(fs.readFileSync(path.join(root, "data/globasa/words.js"), "utf8"), sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, "js/word-lookup.js"), "utf8"), sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, "js/text-reader.js"), "utf8"), sandbox);
  return { sandbox, store };
}

let total = 0;
let failed = 0;

function check(label, actual, expected) {
  total += 1;
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) {
    failed += 1;
    console.error(`${label}: got ${a}; expected ${e}`);
  }
}

const { sandbox, store } = makeSandbox();
const TR = sandbox.window.GlobasaTextReader;
const index = TR.defaultIndex();

/* 1. Verbatim tokenization round-trip */
const complexSample = "  Mi le idi\tfe hataya ki te sen.\n\n\"Doste!\" — 123, bus-tiketo ji a-marka.\r\n";
const segs = TR.tokenizeText(complexSample, index);
check("tokenizeText preserves exact text verbatim", segs.map((s) => s.text).join(""), complexSample);

/* 2. Multi-word expression matching and boundaries */
const m1 = TR.tokenizeText("Mi le idi fe hataya ki te sen.", index);
check(
  "greedy multi-word matches 'fe hataya ki'",
  m1.filter((s) => s.type !== "text").map((s) => [s.type, s.key]),
  [
    ["match", "mi"],
    ["match", "le"],
    ["match", "idi"],
    ["match", "fe hataya ki"],
    ["match", "te"],
    ["match", "sen"]
  ]
);

const m2 = TR.tokenizeText("fe ban mara", index);
check("parenthetical expression matches 'fe ban mara'", m2.map((s) => [s.type, s.key]), [["match", "fe ban mara"]]);

const m3 = TR.tokenizeText("fe, folo", index);
check("multi-word does not bridge punctuation", m3.filter((s) => s.type !== "text").map((s) => s.key), ["fe", "folo"]);

const m4 = TR.tokenizeText("fe\nfolo", index);
check("multi-word does not bridge newlines", m4.filter((s) => s.type !== "text").map((s) => s.key), ["fe", "folo"]);

/* 3. Exact single words & hyphenated compounds */
check(
  "exact hyphenated entry a-marka matches whole",
  TR.tokenizeText("a-marka", index),
  [{ type: "match", text: "a-marka", key: "a-marka" }]
);

check(
  "hyphenated compound splits into exact parts",
  TR.tokenizeText("bus-tiketo", index),
  [
    { type: "match", text: "bus", key: "bus" },
    { type: "text", text: "-" },
    { type: "match", text: "tiketo", key: "tiketo" }
  ]
);

const mixedHyphen = TR.tokenizeText("medisyen-nendoste", index);
check(
  "hyphenated compound resolves exact + derived parts",
  mixedHyphen.map((s) => [s.type, s.text]),
  [
    ["match", "medisyen"],
    ["text", "-"],
    ["derived", "nendoste"]
  ]
);

const partialHyphen = TR.tokenizeText("bus-xyz123", index);
check(
  "hyphenated compound leaves unknown part plain text",
  partialHyphen.map((s) => [s.type, s.text]),
  [
    ["match", "bus"],
    ["text", "-xyz123"]
  ]
);

/* 4. Affix decomposition fallback */
const derivedCases = [
  ["bonpala", ["bon-", "pala"]],
  ["nendoste", ["nen-", "doste"]],
  ["ribasa", ["ri-", "basa"]],
  ["awfleycu", ["aw-", "fley", "-cu"]],
  ["daykitabu", ["day-", "kitabu"]],
  ["kefdom", ["kef", "-dom"]]
];
for (const [word, expectedParts] of derivedCases) {
  const parts = TR.decomposeWord(word, index);
  check(`decomposeWord(${word})`, parts ? parts.map((p) => p.text) : null, expectedParts);
}

/* Exact dictionary entries return null from decomposeWord */
check("decomposeWord returns null for exact entry doste", TR.decomposeWord("doste", index), null);

/* False-positive rejection */
const rejectCases = ["Sam", "Johan", "Lena", "into", "exam", "undo", "hello", "xyzabc"];
for (const word of rejectCases) {
  check(`decomposeWord rejects false positive ${word}`, TR.decomposeWord(word, index), null);
}

/* 5. Word counter */
check("countWords counts empty string as 0", TR.countWords(""), 0);
check("countWords counts sample sentence", TR.countWords("Mi le idi bus-tiketo!"), 4);

/* 6. HTML rendering & escaping */
const html = TR.renderAnnotatedHtml(
  "Mi lubi nendoste.\nLine 2 <script>alert(\"x\")</script> & Sam.\n\nDoste!",
  index
);
check("renderAnnotatedHtml wraps paragraphs", html.includes("<p>") && html.includes("</p><p>"), true);
check("renderAnnotatedHtml converts single newline to <br>", html.includes("<br>"), true);
check("renderAnnotatedHtml escapes script tag", html.includes("<script>"), false);
check("renderAnnotatedHtml emits escaped script text", html.includes("&lt;script&gt;"), true);
check("renderAnnotatedHtml escapes ampersand", html.includes("&amp;"), true);
check("renderAnnotatedHtml emits data-lookup for exact match", html.includes('data-lookup="doste"'), true);
check(
  "renderAnnotatedHtml emits is-derived-lookup and data-lookup-derived",
  html.includes('class="gl-lookup is-derived-lookup" tabindex="0" role="button" data-lookup-derived="nendoste"'),
  true
);
check("renderAnnotatedHtml keeps unmatched name plain text", html.includes("Sam.") && !html.includes('data-lookup="sam"'), true);
check("renderAnnotatedHtml returns empty string for empty input", TR.renderAnnotatedHtml("", index), "");

/* 7. Draft persistence */
check("loadDraft defaults to empty string", TR.loadDraft(), "");
TR.saveDraft("Mi yam roti.");
check("saveDraft persists under DRAFT_KEY", store[TR.DRAFT_KEY], "Mi yam roti.");
check("loadDraft returns saved draft", TR.loadDraft(), "Mi yam roti.");
TR.clearDraft();
check("clearDraft removes saved draft", TR.loadDraft(), "");
check("clearDraft deletes DRAFT_KEY", TR.DRAFT_KEY in store, false);

/* 8. Baseyu parenthetical affix decomposition */
const bySandbox = { window: {}, console };
vm.createContext(bySandbox);
vm.runInContext(fs.readFileSync(path.join(root, "data/baseyu/words.js"), "utf8"), bySandbox);
vm.runInContext(fs.readFileSync(path.join(root, "js/word-lookup.js"), "utf8"), bySandbox);
vm.runInContext(fs.readFileSync(path.join(root, "js/text-reader.js"), "utf8"), bySandbox);
const byIndex = bySandbox.window.GlobasaTextReader.buildReaderIndex(bySandbox.window.BASEYU_WORDS.entries);
const paguParts = bySandbox.window.GlobasaTextReader.decomposeWord("pagufikar", byIndex);
check("Baseyu pagufikar decomposes with pag(u)- prefix", paguParts && paguParts.map((p) => p.text), ["pag(u)-", "fikar"]);
const zaParts = bySandbox.window.GlobasaTextReader.decomposeWord("dostaza", byIndex);
check("Baseyu dostaza decomposes with -(i)za suffix", zaParts && zaParts.map((p) => p.text), ["dosta", "-(i)za"]);
const aneParts = bySandbox.window.GlobasaTextReader.decomposeWord("kantane", byIndex);
check("Baseyu kantane decomposes with -(a)ne suffix", aneParts && aneParts.map((p) => p.text), ["kanta", "-(a)ne"]);
const byHtml = bySandbox.window.GlobasaTextReader.renderAnnotatedHtml("Mi suki pagufikar.", byIndex);
check("Baseyu annotated HTML marks pagufikar as derived", byHtml.includes('data-lookup-derived="pagufikar"'), true);

if (failed) {
  console.error(`\n${failed} text reader test(s) failed.`);
  process.exit(1);
}
console.log(`Text reader tests passed (${total} checks).`);
