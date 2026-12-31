#!/usr/bin/env node
/* Validate Baseyu authored curriculum, grammar, tenses, and dictionary data without a browser. */

import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validateText } from "./syntax-lib.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const sandbox = { window: {} };
vm.createContext(sandbox);

for (const file of [
  "data/baseyu/words.js",
  "data/baseyu/curriculum.js",
  "data/baseyu/grammar.js",
  "data/baseyu/tenses.js",
  "js/normalize.js"
]) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), sandbox, { filename: file });
}

const C = sandbox.window.BASEYU_CURRICULUM;
const W = sandbox.window.BASEYU_WORDS;
const N = sandbox.window.GlobasaNormalize;
const G = sandbox.window.BASEYU_GRAMMAR;
const T = sandbox.window.BASEYU_TENSES;

const errors = [];
const warnings = [];

function fail(message) {
  errors.push(message);
}

function warn(message) {
  warnings.push(message);
}

if (!C || !Array.isArray(C.concepts)) fail("curriculum did not load");
if (!W || W.count !== W.entries.length || W.count < 11000) fail(`dictionary count invalid: ${W && W.count}`);

function substitute(text, values) {
  return text.replace(/\{([a-z0-9]+)(?::([a-z0-9]+))?\}/gi, (whole, name, field) => {
    const value = values[name.toLowerCase()];
    if (value == null) return whole;
    if (typeof value === "string") return value;
    if (Array.isArray(value)) return field === "e" ? value[0] : value[1];
    const key = field || "g";
    if (value[key] != null) return value[key];
    return value.g != null ? value.g : "";
  });
}

function fillSlots(text, values) {
  if (typeof text !== "string") return text;
  return text.split(/(\{\{.*?\}\})/).map((part, i) => (i % 2 === 1 ? part : substitute(part, values))).join("");
}

function stripMarkers(text) {
  return typeof text === "string" ? text.replace(/\{\{(.*?)\}\}/g, "$1") : text;
}

function storyLoose(text) {
  return String(text == null ? "" : text).replace(/\s+/g, " ").trim();
}

function contiguousSpan(passage, sentences) {
  const target = storyLoose(stripMarkers(passage));
  for (let start = 0; start < sentences.length; start += 1) {
    let acc = "";
    for (let end = start; end < sentences.length; end += 1) {
      acc = acc ? `${acc} ${sentences[end]}` : sentences[end];
      if (acc === target) return [start, end];
      if (!target.startsWith(acc)) break;
    }
  }
  return null;
}

function markersOk(text) {
  if (typeof text !== "string") return true;
  let i = 0;
  while (i < text.length) {
    const open = text.indexOf("{{", i);
    const close = text.indexOf("}}", i);
    if (open === -1) return close === -1;
    if (close !== -1 && close < open) return false;
    const end = text.indexOf("}}", open + 2);
    if (end === -1) return false;
    if (text.slice(open + 2, end).includes("{{")) return false;
    i = end + 2;
  }
  return true;
}

function defaultValues(dyn) {
  const values = {};
  for (const [name, pool] of Object.entries(dyn.slots || {})) values[name] = pool[0];
  return values;
}

function defaultPrompt(exercise) {
  if (!exercise.dyn) return exercise.prompt;
  if (exercise.dyn.kind === "definition") return fillSlots(exercise.dyn.prompt, { term: exercise.dyn.pool[0][0] });
  return fillSlots(exercise.prompt, defaultValues(exercise.dyn));
}

function checkBaseyuText(label, text, { checkLexicon = true, allowS2 = false } = {}) {
  if (!text || typeof text !== "string") return;
  const { diagnostics } = validateText(text, { checkLexicon });
  for (const d of diagnostics) {
    if (d.severity === "S1") {
      fail(`${label}: [${d.rule}] ${d.message} ("${d.token || ""}") in "${text}"`);
    } else if (d.severity === "S2" && !allowS2) {
      fail(`${label}: [${d.rule}] ${d.message} ("${d.token || ""}") in "${text}"`);
    } else if (d.severity === "S2") {
      warn(`${label}: [${d.rule}] ${d.message} ("${d.token || ""}")`);
    }
  }
}

const conceptIds = new Set();
const exerciseIds = new Set();
const prompts = new Map();
const areaIds = new Set(C.areas.map((area) => area.id));
let exerciseCount = 0;
const byArea = {};
const byType = {};

for (const concept of C.concepts) {
  if (conceptIds.has(concept.id)) fail(`duplicate concept id: ${concept.id}`);
  conceptIds.add(concept.id);

  for (const [label, value] of [
    ["blurb", concept.blurb],
    ["notes", (concept.notes || []).join(" ")],
    ["examples", (concept.examples || []).map((pair) => pair.join(" ")).join(" ")]
  ]) {
    if (!markersOk(value)) fail(`${concept.id}: unbalanced Baseyu markers in ${label}`);
  }

  if (!areaIds.has(concept.area)) fail(`${concept.id}: unknown area ${concept.area}`);
  for (const field of ["title", "blurb"]) {
    if (!concept[field] || typeof concept[field] !== "string") fail(`${concept.id}: missing ${field}`);
  }
  if (!Array.isArray(concept.notes) || concept.notes.length < 2) fail(`${concept.id}: needs at least two notes`);
  if (!Array.isArray(concept.examples) || concept.examples.length < 2) fail(`${concept.id}: needs at least two examples`);
  if (!Array.isArray(concept.refs) || concept.refs.length < 1) fail(`${concept.id}: needs at least one ref`);

  const isReading = concept.area === "reading";
  for (const [idx, pair] of (concept.examples || []).entries()) {
    if (!Array.isArray(pair) || pair.length !== 2 || typeof pair[0] !== "string" || typeof pair[1] !== "string") {
      fail(`${concept.id}: example[${idx}] must be a [Baseyu, English] pair`);
      continue;
    }
    if (/\{\{|\}\}/.test(pair[0])) fail(`${concept.id}: example[${idx}][0] must not contain {{...}} markers`);
    checkBaseyuText(`${concept.id}:example[${idx}]`, pair[0], { checkLexicon: !isReading, allowS2: isReading });
  }

  if (!Array.isArray(concept.exercises) || concept.exercises.length !== 10) {
    fail(`${concept.id}: expected exactly 10 exercises, found ${concept.exercises ? concept.exercises.length : 0}`);
    continue;
  }

  const localPrompts = new Set();
  const localTypes = { mcq: 0, translate: 0, fill: 0 };

  for (const exercise of concept.exercises) {
    exerciseCount += 1;
    byArea[concept.area] = (byArea[concept.area] || 0) + 1;
    if (exerciseIds.has(exercise.id)) fail(`duplicate exercise id: ${exercise.id}`);
    exerciseIds.add(exercise.id);
    if (!exercise.id.startsWith(concept.id + "-")) warn(`${exercise.id}: id does not start with concept id`);
    if (!exercise.prompt || typeof exercise.prompt !== "string") fail(`${exercise.id}: missing prompt`);
    const shownPrompt = defaultPrompt(exercise);
    if (localPrompts.has(shownPrompt)) fail(`${concept.id}: duplicate prompt ${shownPrompt}`);
    localPrompts.add(shownPrompt);
    if (prompts.has(shownPrompt)) fail(`duplicate prompt across concepts: ${exercise.id} and ${prompts.get(shownPrompt)}`);
    prompts.set(shownPrompt, exercise.id);
    if (/\{[a-z0-9]+(?::[a-z0-9]+)?\}/i.test(stripMarkers(shownPrompt))) {
      fail(`${exercise.id}: unresolved placeholder in the default prompt`);
    }
    if (!exercise.explanation || typeof exercise.explanation !== "string") fail(`${exercise.id}: missing explanation`);
    if (!["mcq", "translate", "fill"].includes(exercise.type)) fail(`${exercise.id}: bad type ${exercise.type}`);
    localTypes[exercise.type] = (localTypes[exercise.type] || 0) + 1;
    byType[exercise.type] = (byType[exercise.type] || 0) + 1;

    for (const [label, value] of [
      ["prompt", exercise.prompt],
      ["explanation", exercise.explanation],
      ["gloss", exercise.gloss],
      ["options", (exercise.options || []).join(" ")]
    ]) {
      if (typeof value !== "string") continue;
      if (!markersOk(value)) fail(`${exercise.id}: unbalanced markers in ${label}`);
    }

    if (exercise.passage) {
      if (/\{\{|\}\}/.test(exercise.passage)) fail(`${exercise.id}: passage must not contain {{...}} markers`);
      if (!isReading) checkBaseyuText(`${exercise.id}:passage`, exercise.passage, { checkLexicon: true });
    }

    if (exercise.type === "mcq") {
      if (!Array.isArray(exercise.options) || exercise.options.length !== 5) {
        fail(`${exercise.id}: MCQ must have exactly 5 options`);
      } else {
        if (new Set(exercise.options).size !== 5) fail(`${exercise.id}: duplicate MCQ options`);
        const interpretive = Boolean(exercise.passage && exercise.passage.trim().length > 20);
        exercise.options.forEach((option, index) => {
          const text = stripMarkers(option).trim();
          if (!text) fail(`${exercise.id}: empty option ${index}`);
          if (interpretive) {
            if (!/[.!?]$/.test(text)) fail(`${exercise.id}: option ${index} is not a full sentence (no terminal punctuation)`);
            if (text.split(/\s+/).length < 2) fail(`${exercise.id}: option ${index} is a single word`);
          }
        });
        if (!Number.isInteger(exercise.correct) || exercise.correct < 0 || exercise.correct > 4) {
          fail(`${exercise.id}: correct index must be 0..4`);
        }
      }
    } else if (exercise.type === "translate") {
      if (!["en-by", "by-en"].includes(exercise.direction)) fail(`${exercise.id}: bad direction ${exercise.direction}`);
      if (!exercise.answer || !exercise.answer.trim()) fail(`${exercise.id}: missing answer`);
      if (/\{\{|\}\}/.test(exercise.answer || "")) fail(`${exercise.id}: answer must not contain {{...}} markers`);
      if (!Array.isArray(exercise.accept)) fail(`${exercise.id}: accept must be an array`);
      for (const alternative of exercise.accept || []) {
        if (!alternative || !alternative.trim()) fail(`${exercise.id}: empty accepted alternative`);
        if (/\{\{|\}\}/.test(alternative)) fail(`${exercise.id}: accept must not contain {{...}} markers`);
        if (N.normalize(alternative) === N.normalize(exercise.answer) && alternative !== exercise.answer) {
          warn(`${exercise.id}: accepted alternative normalizes to the answer`);
        }
      }
      if (exercise.direction === "en-by") {
        checkBaseyuText(`${exercise.id}:answer`, exercise.answer, { checkLexicon: !isReading, allowS2: isReading });
        (exercise.accept || []).forEach((alt, idx) => {
          checkBaseyuText(`${exercise.id}:accept[${idx}]`, alt, { checkLexicon: !isReading, allowS2: isReading });
        });
      }
    } else if (exercise.type === "fill") {
      if (/\{\{|\}\}/.test(exercise.prompt || "")) fail(`${exercise.id}: fill prompt must not contain {{...}} markers`);
      const placeholders = exercise.prompt.split("___").length - 1;
      if (placeholders < 1) fail(`${exercise.id}: fill prompt needs at least one ___ placeholder`);
      if (!Array.isArray(exercise.blanks) || exercise.blanks.length !== placeholders) {
        fail(`${exercise.id}: ${placeholders} placeholders but ${exercise.blanks ? exercise.blanks.length : 0} blanks`);
      }
      let filled = exercise.prompt;
      for (const blank of exercise.blanks || []) {
        if (!blank.answer || !blank.answer.trim()) fail(`${exercise.id}: empty blank answer`);
        if (/\{\{|\}\}/.test(blank.answer || "")) fail(`${exercise.id}: blank answer must not contain {{...}} markers`);
        if (!Array.isArray(blank.accept)) fail(`${exercise.id}: blank accept must be an array`);
        filled = filled.replace("___", () => blank.answer);
      }
      checkBaseyuText(`${exercise.id}:filled`, filled, { checkLexicon: !isReading, allowS2: isReading });
      if (exercise.gloss != null) {
        if (typeof exercise.gloss !== "string" || !exercise.gloss.trim()) fail(`${exercise.id}: empty gloss`);
        else if (!/[.!?]$/.test(exercise.gloss.trim())) warn(`${exercise.id}: gloss should end with punctuation`);
      }
    }
  }

  if (localTypes.mcq < 3) fail(`${concept.id}: needs at least three MCQs`);
  if (localTypes.translate + localTypes.fill < 3) fail(`${concept.id}: needs at least three production exercises`);
}

let multiBlankCount = 0;
for (const concept of C.concepts) {
  const hasPassage = concept.exercises.some((ex) => ex.type === "mcq" && ex.passage && ex.passage.trim().length > 20);
  if (!hasPassage) fail(`${concept.id}: needs at least one passage-based interpretive MCQ`);
  for (const exercise of concept.exercises) {
    if (exercise.type === "fill" && exercise.blanks.length > 1) multiBlankCount += 1;
  }
}
if (multiBlankCount < 1) fail("curriculum needs at least one multi-blank fill exercise");
if (Object.keys(C.byId).length !== C.concepts.length) fail("byId is out of sync with concepts");
for (const concept of C.concepts) {
  if (C.byId[concept.id] !== concept) fail(`${concept.id}: byId does not point at the concept object`);
}

/* Reading area integrity checks */
const readingConcepts = C.concepts.filter((c) => c.area === "reading");
if (!C.areas.some((a) => a.id === "reading")) fail("reading area is missing");
for (const concept of C.concepts) {
  const isReadId = /^read-by-\d{2}-/.test(concept.id);
  if (concept.area === "reading" && !isReadId) fail(`${concept.id}: reading concept id must start with read-by-NN-`);
  if (concept.area !== "reading" && isReadId) fail(`${concept.id}: read-by-NN- id must belong to reading area`);
}

for (const concept of readingConcepts) {
  if (!Array.isArray(concept.story) || concept.story.length < 3) {
    fail(`${concept.id}: reading concept needs a non-empty story array`);
    continue;
  }
  const storyLines = concept.story.map((s) => storyLoose(s));
  const storySet = new Set(storyLines);
  const storyText = storyLines.join(" ");
  concept.story.forEach((line, idx) => {
    if (typeof line !== "string" || !line.trim()) fail(`${concept.id}: story[${idx}] must be a non-empty string`);
    if (/\{\{|\}\}/.test(line)) fail(`${concept.id}: story[${idx}] must not contain {{...}} markers`);
  });

  const passageMcqs = concept.exercises.filter((e) => e.type === "mcq" && e.passage && e.passage.trim().length > 20);
  const recallMcqs = concept.exercises.filter((e) => e.type === "mcq" && !(e.passage && e.passage.trim().length > 20));
  const byEn = concept.exercises.filter((e) => e.type === "translate" && e.direction === "by-en");
  const enBy = concept.exercises.filter((e) => e.type === "translate" && e.direction === "en-by");
  const fills = concept.exercises.filter((e) => e.type === "fill");

  if (passageMcqs.length !== 4) fail(`${concept.id}: expected 4 passage MCQs, found ${passageMcqs.length}`);
  if (recallMcqs.length !== 1) fail(`${concept.id}: expected 1 vocabulary MCQ, found ${recallMcqs.length}`);
  if (byEn.length !== 2) fail(`${concept.id}: expected 2 by-en translations, found ${byEn.length}`);
  if (enBy.length !== 1) fail(`${concept.id}: expected 1 en-by translation, found ${enBy.length}`);
  if (fills.length !== 2) fail(`${concept.id}: expected 2 fills, found ${fills.length}`);

  for (const ex of passageMcqs) {
    const span = contiguousSpan(ex.passage, storyLines);
    if (!span) fail(`${ex.id}: passage is not a contiguous span of concept.story`);
    else if (span[1] - span[0] > 3) fail(`${ex.id}: passage spans more than 4 sentences`);
  }

  const recall = recallMcqs[0];
  if (recall) {
    const quoted = [...String(recall.prompt).matchAll(/\{\{(.*?)\}\}/g)].map((m) => m[1]);
    if (!quoted.length) fail(`${recall.id}: vocabulary prompt must quote target word in {{...}}`);
    else {
      const word = quoted[quoted.length - 1];
      if (!storyText.toLowerCase().includes(String(word).toLowerCase())) {
        fail(`${recall.id}: "{{${word}}}" does not occur in story`);
      }
    }
  }

  for (const ex of concept.exercises) {
    if (ex.type === "fill") {
      let filled = ex.prompt;
      for (const b of ex.blanks) filled = filled.replace("___", () => b.answer);
      if (!storySet.has(storyLoose(filled))) fail(`${ex.id}: completed fill does not match a sentence in story`);
    } else if (ex.type === "translate") {
      if (ex.direction === "by-en") {
        const promptClean = storyLoose(stripMarkers(ex.prompt));
        if (!storyLines.some((line) => promptClean.includes(line))) {
          fail(`${ex.id}: by-en prompt does not quote a verbatim sentence from story`);
        }
      } else {
        if (!storySet.has(storyLoose(ex.answer))) {
          fail(`${ex.id}: en-by answer does not match a verbatim sentence from story`);
        }
      }
    }
  }
}

const areaIdSet = new Set();
for (const area of C.areas) {
  if (areaIdSet.has(area.id)) fail(`duplicate area id: ${area.id}`);
  areaIdSet.add(area.id);
  if (!C.concepts.some((c) => c.area === area.id)) fail(`area ${area.id} has no concepts`);
}

if (C.totals.exercises !== exerciseCount) fail(`totals.exercises is ${C.totals.exercises}, expected ${exerciseCount}`);
if (C.totals.concepts !== C.concepts.length) fail(`totals.concepts is ${C.totals.concepts}, expected ${C.concepts.length}`);

/* Grammar summary validation */
if (!G || !Array.isArray(G.sections) || !Array.isArray(G.coreRules)) fail("grammar summary did not load");
else {
  if (!G.title || !G.subtitle || !G.intro) fail("grammar summary: missing title/subtitle/intro");
  if (G.coreRules.length < 5) fail("grammar summary: needs at least five core rules");
  for (const rule of G.coreRules) {
    if (!rule.title || !rule.text) fail("grammar summary: core rule missing title/text");
    if (!Array.isArray(rule.examples) || rule.examples.length !== 5) {
      fail(`grammar summary core rule "${rule.title}": must have exactly 5 examples`);
    }
    for (const [idx, example] of (rule.examples || []).entries()) {
      if (!Array.isArray(example) || example.length !== 2 || typeof example[0] !== "string" || typeof example[1] !== "string") {
        fail(`grammar summary core rule "${rule.title}": example[${idx}] must be a string pair`);
      } else {
        checkBaseyuText(`grammar:core:${rule.title}[${idx}]`, example[0], { checkLexicon: true });
      }
    }
  }
  const sectionIds = new Set();
  for (const section of G.sections) {
    if (!section.id || sectionIds.has(section.id)) fail(`grammar summary: duplicate/missing section id ${section.id}`);
    sectionIds.add(section.id);
    for (const field of ["title", "source", "lead"]) {
      if (!section[field] || typeof section[field] !== "string") fail(`grammar summary ${section.id}: missing ${field}`);
    }
    if (!Array.isArray(section.rules) || !Array.isArray(section.tables)) {
      fail(`grammar summary ${section.id}: rules/tables must be arrays`);
    }
    for (const rule of section.rules || []) {
      if (!rule.title || !rule.text) fail(`grammar summary ${section.id}: rule missing title/text`);
      if (!Array.isArray(rule.examples) || rule.examples.length !== 5) {
        fail(`grammar summary ${section.id}: rule "${rule.title}" must have exactly 5 examples`);
      }
      for (const [idx, example] of (rule.examples || []).entries()) {
        if (!Array.isArray(example) || example.length !== 2 || typeof example[0] !== "string" || typeof example[1] !== "string") {
          fail(`grammar summary ${section.id}: example must be a string pair`);
        } else {
          checkBaseyuText(`grammar:${section.id}:${rule.title}[${idx}]`, example[0], { checkLexicon: true });
        }
      }
    }
    for (const table of section.tables || []) {
      if (!Array.isArray(table.head) || !table.head.length) fail(`grammar summary ${section.id}: table missing head`);
      if (!Array.isArray(table.rows)) fail(`grammar summary ${section.id}: table missing rows`);
      for (const row of table.rows || []) {
        if (row.length !== table.head.length) fail(`grammar summary ${section.id}: table row width mismatch`);
      }
    }
    for (const link of section.links || []) {
      if (!link.label || !link.href) fail(`grammar summary ${section.id}: link missing label/href`);
      const m = String(link.href || "").match(/^#\/lesson\/([a-z0-9-]+)$/);
      if (m && !conceptIds.has(m[1])) fail(`grammar summary ${section.id}: broken lesson link ${link.href}`);
    }
  }
  if (sectionIds.size < 5) fail("grammar summary: too few sections");
  if (!G.quickReference || !Array.isArray(G.quickReference.tables) || !G.quickReference.tables.length) {
    fail("grammar summary: missing quickReference.tables");
  }
}

/* Tenses validation */
if (!T || !Array.isArray(T.groups) || !Array.isArray(T.principles)) fail("tense reference did not load");
else {
  if (!T.title || !T.subtitle || !T.intro) fail("tense reference: missing title/subtitle/intro");
  if (T.principles.length < 3) fail("tense reference: needs at least three principles");
  const cardIds = new Set();
  let cardTotal = 0;
  for (const group of T.groups) {
    if (!group.id || !group.title || !group.lead) fail("tense reference: group missing id/title/lead");
    if (!Array.isArray(group.cards) || !group.cards.length) fail(`tense reference ${group.id}: no cards`);
    for (const card of group.cards || []) {
      cardTotal += 1;
      if (!card.id || cardIds.has(card.id)) fail(`tense reference: duplicate/missing card id ${card.id}`);
      cardIds.add(card.id);
      for (const field of ["name", "marker", "formula", "summary", "detail", "watch"]) {
        if (!card[field] || typeof card[field] !== "string") fail(`tense reference ${card.id}: missing ${field}`);
      }
      if (!Array.isArray(card.examples) || card.examples.length !== 5) {
        fail(`tense reference ${card.id}: must have exactly 5 examples`);
      }
      for (const [idx, example] of (card.examples || []).entries()) {
        if (!Array.isArray(example) || example.length !== 2 || typeof example[0] !== "string" || typeof example[1] !== "string") {
          fail(`tense reference ${card.id}: example must be a string pair`);
        } else {
          checkBaseyuText(`tenses:${card.id}[${idx}]`, example[0], { checkLexicon: true });
        }
      }
      if (card.practice) fail(`tense reference ${card.id}: practice links must not be present`);
    }
  }
  if (cardTotal < 10) fail(`tense reference: expected at least 10 cards, found ${cardTotal}`);
  for (const tableKey of ["order", "choosing"]) {
    const table = T[tableKey];
    if (!table || !table.title || !table.lead || !Array.isArray(table.head) || !Array.isArray(table.rows)) {
      fail(`tense reference ${tableKey}: missing title/lead/head/rows`);
    } else {
      for (const row of table.rows) {
        if (row.length !== table.head.length) fail(`tense reference ${tableKey}: row width mismatch`);
      }
    }
  }
  if (!Array.isArray(T.traps) || T.traps.length < 3) fail("tense reference: needs at least three traps");
}

console.log(`Areas: ${C.areas.length}`);
console.log(`Concepts: ${C.concepts.length}`);
console.log(`Exercises: ${exerciseCount}`);
console.log("By area:", byArea);
console.log("By type:", byType);
console.log(`Dictionary entries: ${W.count.toLocaleString()}`);
if (warnings.length) {
  console.log(`\nWarnings (${warnings.length}):`);
  warnings.forEach((w) => console.log("  - " + w));
}
if (errors.length) {
  console.error(`\nErrors (${errors.length}):`);
  errors.slice(0, 60).forEach((e) => console.error("  - " + e));
  if (errors.length > 60) console.error(`  ... and ${errors.length - 60} more errors`);
  process.exit(1);
}
console.log("\nBaseyu curriculum, grammar, and tenses validation passed.");
