#!/usr/bin/env node
/* Token-level Globasa lexicon check against resources/word-list.csv.
   Usage:
     node tools/check_lexicon.mjs                    # checks chal-* concepts in data/curriculum.js
     node tools/check_lexicon.mjs --concept <id>     # checks specific concept id(s) (repeatable)
     node tools/check_lexicon.mjs --non-reading      # checks all concepts outside the reading area
     node tools/check_lexicon.mjs --all              # checks every concept in data/curriculum.js
     node tools/check_lexicon.mjs file.json [...]    # checks concept objects in JSON files
   A token passes if it is an exact word-list entry, a hyphenated compound of valid
   parts, or an official affix derivation (prefix- or suffix-based). */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { root, classify, tokens, looksGlobasa, markerSpans, prefixes, suffixes } from "./lexicon-lib.mjs";

const PREFIX_SET = new Set(prefixes);
const SUFFIX_SET = new Set(suffixes);
const problems = [];
const derived = new Map();

function isKnownAffix(rawSpan) {
  const trimmed = String(rawSpan || "").trim().toLowerCase();
  if (trimmed.startsWith("-") && SUFFIX_SET.has(trimmed.slice(1))) return true;
  if (trimmed.endsWith("-") && PREFIX_SET.has(trimmed.slice(0, -1))) return true;
  return false;
}

function stripSlots(text) {
  /* Only strip single-brace {slot} placeholders outside {{Globasa}} markers. */
  return String(text || "")
    .split(/(\{\{.*?\}\})/)
    .map((part, i) => (i % 2 === 1 ? part : part.replace(/\{[a-z0-9]+(?::[a-z0-9]+)?\}/gi, " ")))
    .join("");
}

function checkText(label, text, { required = false } = {}) {
  const cleaned = stripSlots(text);
  const list = tokens(cleaned);
  if (!list.length) {
    if (required) problems.push(`${label}: no Globasa tokens`);
    return;
  }
  for (const token of list) {
    const kind = classify(token);
    if (!kind) problems.push(`${label}: unknown token "${token}"`);
    else if (kind !== "root" && kind !== "name" && !derived.has(token)) derived.set(token, kind);
  }
}

function checkMarkers(label, text) {
  for (const span of markerSpans(text)) {
    const trimmed = span.trim();
    /* Skip standalone affix citations like {{-gi}}, {{du-}}, or short lists like {{-gi or -cu}}. */
    if (isKnownAffix(trimmed)) continue;
    const cleaned = trimmed.replace(/(?:^|[\s,/])(-[a-z]+|[a-z]+-)(?=$|[\s,/])/gi, (whole, aff) =>
      isKnownAffix(aff) ? whole.replace(aff, " ") : whole
    );
    if (!tokens(cleaned).length) continue;
    checkText(`${label} {{…}}`, cleaned, { required: true });
  }
}

function checkConcept(concept) {
  const base = concept.id;
  const isChal = base.startsWith("chal-");
  if (concept.blurb) {
    if (isChal || (!markerSpans(concept.blurb).length && looksGlobasa(concept.blurb))) {
      checkText(`${base}.blurb`, concept.blurb);
    } else {
      checkMarkers(`${base}.blurb`, concept.blurb);
    }
  }
  for (const [index, note] of (concept.notes || []).entries()) {
    checkMarkers(`${base}.notes[${index}]`, note);
  }
  for (const [index, pair] of (concept.examples || []).entries()) {
    checkText(`${base}.examples[${index}][0]`, pair[0], { required: true });
    checkMarkers(`${base}.examples[${index}][1]`, pair[1]);
  }
  for (const exercise of concept.exercises || []) {
    const id = exercise.id;
    checkMarkers(`${id}.explanation`, exercise.explanation);
    if (exercise.passage) {
      if (isChal || looksGlobasa(exercise.passage)) {
        checkText(`${id}.passage`, exercise.passage, { required: true });
      } else {
        checkMarkers(`${id}.passage`, exercise.passage);
      }
    }
    if (exercise.type === "mcq") {
      if (!markerSpans(exercise.prompt).length && looksGlobasa(exercise.prompt)) {
        checkText(`${id}.prompt`, exercise.prompt);
      } else {
        checkMarkers(`${id}.prompt`, exercise.prompt);
      }
      for (const [index, option] of (exercise.options || []).entries()) {
        if (isChal || /^\{\{[\s\S]*\}\}$/.test(String(option || "").trim()) || looksGlobasa(option)) {
          checkText(`${id}.options[${index}]`, option, { required: true });
        } else {
          checkMarkers(`${id}.options[${index}]`, option);
        }
      }
    } else if (exercise.type === "translate") {
      if (exercise.direction === "en-gl") {
        checkText(`${id}.answer`, exercise.answer, { required: true });
        for (const [index, alt] of (exercise.accept || []).entries()) {
          if (String(alt || "").trim()) checkText(`${id}.accept[${index}]`, alt, { required: true });
        }
      } else {
        const spans = markerSpans(exercise.prompt);
        if (spans.length) {
          checkMarkers(`${id}.prompt`, exercise.prompt);
        } else if (looksGlobasa(exercise.prompt)) {
          checkText(`${id}.prompt`, exercise.prompt, { required: true });
        }
      }
    } else if (exercise.type === "fill") {
      const cleaned = stripSlots(String(exercise.prompt || "").replace(/___+/g, " "));
      const spans = markerSpans(cleaned);
      if (spans.length) {
        checkMarkers(`${id}.prompt`, cleaned);
      } else if (looksGlobasa(cleaned)) {
        checkText(`${id}.prompt`, cleaned, { required: true });
      }
      for (const [index, blank] of (exercise.blanks || []).entries()) {
        const ans = stripSlots(String(blank.answer || "")).trim();
        if (ans.length > 1 && !isKnownAffix(ans)) checkText(`${id}.blanks[${index}]`, ans, { required: true });
        for (const [altIndex, alt] of (blank.accept || []).entries()) {
          const altTrim = stripSlots(String(alt || "")).trim();
          if (altTrim.length > 1 && !isKnownAffix(altTrim)) checkText(`${id}.blanks[${index}].accept[${altIndex}]`, altTrim, { required: true });
        }
      }
    }
  }
}

function loadCurriculum() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, "data/curriculum.js"), "utf8"), sandbox, { filename: "data/curriculum.js" });
  return sandbox.window.GLOBASA_CURRICULUM;
}

function loadConcepts() {
  const args = process.argv.slice(2);
  const conceptIds = [];
  const files = [];
  let all = false;
  let nonReading = false;

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--concept") {
      const next = args[++i];
      if (!next) {
        console.error("--concept requires an id");
        process.exit(2);
      }
      conceptIds.push(next);
    } else if (arg === "--all") {
      all = true;
    } else if (arg === "--non-reading") {
      nonReading = true;
    } else if (arg.startsWith("--")) {
      console.error(`Unknown flag: ${arg}`);
      process.exit(2);
    } else {
      files.push(arg);
    }
  }

  const concepts = [];
  if (conceptIds.length || all || nonReading) {
    const curriculum = loadCurriculum();
    if (all) {
      concepts.push(...curriculum.concepts);
    } else if (nonReading) {
      for (const concept of curriculum.concepts) {
        if (concept.area !== "reading") concepts.push(concept);
      }
    }
    for (const id of conceptIds) {
      const found = curriculum.byId[id];
      if (!found) {
        console.error(`No concept with id ${id}`);
        process.exit(2);
      }
      if (!concepts.includes(found)) concepts.push(found);
    }
  }

  if (files.length) {
    for (const file of files) {
      const parsed = JSON.parse(fs.readFileSync(path.resolve(file), "utf8"));
      if (Array.isArray(parsed)) concepts.push(...parsed);
      else if (Array.isArray(parsed.concepts)) concepts.push(...parsed.concepts);
      else concepts.push(parsed);
    }
  }

  if (!conceptIds.length && !all && !nonReading && !files.length) {
    const curriculum = loadCurriculum();
    for (const concept of curriculum.concepts) {
      if (concept.id.startsWith("chal-")) concepts.push(concept);
    }
  }
  return concepts;
}

const concepts = loadConcepts();
if (!concepts.length) {
  console.error("No concepts found to check.");
  process.exit(1);
}
for (const concept of concepts) checkConcept(concept);

if (problems.length) {
  console.error(`Lexicon check failed (${problems.length} problem${problems.length === 1 ? "" : "s"}):`);
  for (const problem of problems.slice(0, 200)) console.error(`  ${problem}`);
  if (problems.length > 200) console.error(`  … and ${problems.length - 200} more`);
  process.exit(1);
}

const derivedList = [...derived.entries()].sort(([a], [b]) => a.localeCompare(b));
console.log(`Lexicon check passed (${concepts.length} concept${concepts.length === 1 ? "" : "s"}, 0 unknown tokens).`);
if (derivedList.length) {
  console.log(`Derived forms accepted for review (${derivedList.length}):`);
  for (const [form, kind] of derivedList) console.log(`  ${form} (${kind})`);
}
