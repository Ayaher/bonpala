#!/usr/bin/env node
/* Review worksheet and mechanical quality audit for Baseyu authored exercises.
   Usage:
     node tools/baseyu/review_challenges.mjs                 # chal-* concepts
     node tools/baseyu/review_challenges.mjs --concept by-tense
     node tools/baseyu/review_challenges.mjs --item chal-verbs-4
     node tools/baseyu/review_challenges.mjs --all           # every concept
     node tools/baseyu/review_challenges.mjs --only-flagged
     node tools/baseyu/review_challenges.mjs --json
     node tools/baseyu/review_challenges.mjs --strict        # exit 1 on S2 as well
*/
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
import { root, classify, tokens, markerSpans, stripMarkers } from "./lexicon-lib.mjs";
import { validateText } from "./syntax-lib.mjs";

const CURRICULUM = path.join(root, "data/baseyu/curriculum.js");
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(CURRICULUM, "utf8"), sandbox, { filename: "data/baseyu/curriculum.js" });
const curriculum = sandbox.window.BASEYU_CURRICULUM;

const args = process.argv.slice(2);
const options = {
  concepts: [], items: [], all: false, onlyFlagged: false, json: false,
  blind: false, hash: false, out: null, strict: false, help: false
};
for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === "--concept") options.concepts.push(args[++i]);
  else if (arg === "--item") options.items.push(args[++i]);
  else if (arg === "--all") options.all = true;
  else if (arg === "--only-flagged") options.onlyFlagged = true;
  else if (arg === "--json") options.json = true;
  else if (arg === "--blind") options.blind = true;
  else if (arg === "--hash") options.hash = true;
  else if (arg === "--out") options.out = args[++i];
  else if (arg === "--strict") options.strict = true;
  else if (arg === "--help" || arg === "-h") options.help = true;
  else {
    console.error(`Unknown argument: ${arg}`);
    options.help = true;
  }
}

if (options.help) {
  console.log(`Review worksheet for Baseyu authored exercises.
  --all                every concept (default: chal-*)
  --concept <id>       one concept id (repeatable)
  --item <id>          one exercise id (repeatable)
  --only-flagged       print only items with at least one flag
  --json               machine-readable output
  --blind              omit correct index and explanation
  --hash               include content hash
  --out <path>         write report to file
  --strict             exit 1 on S2 as well as S1`);
  process.exit(args.length ? 2 : 0);
}

const conceptById = new Map(curriculum.concepts.map((c) => [c.id, c]));
let concepts = curriculum.concepts;
if (options.concepts.length) {
  concepts = options.concepts.map((id) => {
    const c = conceptById.get(id);
    if (!c) {
      console.error(`No concept with id ${id}`);
      process.exit(2);
    }
    return c;
  });
} else if (!options.all) {
  concepts = concepts.filter((c) => c.id.startsWith("chal-"));
}

const exercises = [];
for (const concept of concepts) {
  for (const exercise of concept.exercises || []) exercises.push({ concept, exercise });
}

const selected = options.items.length
  ? exercises.filter(({ exercise }) => options.items.includes(exercise.id))
  : exercises;

function normalizeText(text) {
  return stripMarkers(text)
    .toLowerCase()
    .replace(/[“”«»"']/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function sentences(text) {
  return stripMarkers(text).split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean);
}

function hashExercise(exercise) {
  return crypto.createHash("sha256").update(JSON.stringify(exercise)).digest("hex").slice(0, 12);
}

const ENGLISH_STOP = new Set([
  "the", "a", "an", "is", "are", "was", "were", "be", "been", "to", "of", "in", "on", "at",
  "for", "with", "that", "this", "these", "those", "it", "they", "them", "he", "she", "we",
  "you", "and", "or", "but", "not", "do", "does", "did", "will", "would", "should", "could",
  "can", "has", "have", "had", "from", "by", "as", "if", "when", "where", "who", "what", "which"
]);

function looksBaseyu(text) {
  const toks = tokens(text);
  if (!toks.length) return false;
  let known = 0;
  let engStop = 0;
  for (const tok of toks) {
    const low = tok.toLowerCase();
    if (ENGLISH_STOP.has(low)) engStop += 1;
    if (classify(tok).ok) known += 1;
  }
  return known / toks.length >= 0.75 && engStop / toks.length < 0.25;
}

const promptOwner = new Map();
for (const concept of curriculum.concepts) {
  for (const exercise of concept.exercises || []) {
    if (exercise.prompt && !promptOwner.has(exercise.prompt)) promptOwner.set(exercise.prompt, exercise.id);
  }
}

function auditExercise(concept, exercise) {
  const flags = [];
  const add = (severity, category, message) => flags.push({ severity, category, message });
  const isReading = concept.area === "reading";

  if (!exercise.id || !exercise.id.startsWith(`${concept.id}-`)) {
    add("S2", "structure", "exercise id does not start with concept id");
  }
  if (!exercise.explanation || !String(exercise.explanation).trim()) {
    add("S1", "structure", "missing explanation");
  }
  if (exercise.prompt && promptOwner.get(exercise.prompt) !== exercise.id) {
    add("S1", "structure", `duplicate prompt (also ${promptOwner.get(exercise.prompt)})`);
  }

  /* Check Baseyu strings via syntax-lib */
  const checkField = (label, text) => {
    if (!text || typeof text !== "string") return;
    const { diagnostics } = validateText(text, { checkLexicon: !isReading });
    for (const d of diagnostics) {
      add(d.severity, d.category || "syntax", `${label}: [${d.rule}] ${d.message} (${d.token || ""})`);
    }
  };

  if (exercise.passage) {
    if (/\{\{|\}\}/.test(exercise.passage)) add("S1", "markers", "passage contains {{...}} markers");
    if (!isReading) checkField("passage", exercise.passage);
  }

  if (exercise.type === "mcq") {
    if (!Array.isArray(exercise.options) || exercise.options.length !== 5) {
      add("S1", "structure", `MCQ has ${(exercise.options || []).length} options (needs 5)`);
    } else {
      const seen = new Set();
      const interpretive = Boolean(exercise.passage && exercise.passage.trim().length > 20);
      exercise.options.forEach((opt, idx) => {
        const clean = stripMarkers(opt).trim();
        if (!clean) add("S1", "structure", `option[${idx}] is empty`);
        if (seen.has(opt)) add("S1", "structure", `option[${idx}] duplicates another option`);
        seen.add(opt);
        if (interpretive) {
          if (!/[.!?]$/.test(clean)) add("S1", "structure", `option[${idx}] lacks terminal punctuation`);
          if (clean.split(/\s+/).length < 2) add("S1", "structure", `option[${idx}] is a single word`);
        }
        const asksForError = /\bungrammatical\b|\bincorrect\b|\bwrong\b|\bviolates?\b/i.test(exercise.prompt || "");
        if (!asksForError && looksBaseyu(opt) && opt.trim().split(/\s+/).length >= 3 && !isReading && idx === exercise.correct) {
          checkField(`option[${idx}]`, stripMarkers(opt));
        }
      });
      if (!Number.isInteger(exercise.correct) || exercise.correct < 0 || exercise.correct > 4) {
        add("S1", "structure", "correct index is not 0..4");
      } else {
        const key = stripMarkers(exercise.options[exercise.correct]).trim();
        const lengths = exercise.options.map((o) => stripMarkers(o).trim().length);
        const sorted = [...lengths].sort((a, b) => b - a);
        if (sorted[0] === lengths[exercise.correct] && sorted[0] > sorted[1] * 1.35) {
          add("S2", "key", "key is the longest option by more than 35%");
        }
        if (exercise.passage) {
          const passageSentences = new Set(sentences(exercise.passage).map(normalizeText));
          if (passageSentences.has(normalizeText(key))) {
            add("S2", "key", "key copies a passage sentence verbatim");
          }
        }
      }
    }
  } else if (exercise.type === "translate") {
    if (!["en-by", "by-en"].includes(exercise.direction)) add("S1", "structure", `bad direction ${exercise.direction}`);
    if (!exercise.answer || !String(exercise.answer).trim()) add("S1", "structure", "missing answer");
    if (!Array.isArray(exercise.accept)) add("S1", "structure", "accept is not an array");
    if (exercise.direction === "en-by") {
      checkField("answer", exercise.answer);
      (exercise.accept || []).forEach((alt, idx) => checkField(`accept[${idx}]`, alt));
    }
  } else if (exercise.type === "fill") {
    const placeholders = String(exercise.prompt || "").split("___").length - 1;
    if (!Array.isArray(exercise.blanks) || exercise.blanks.length !== placeholders) {
      add("S1", "structure", `${placeholders} placeholders but ${(exercise.blanks || []).length} blanks`);
    } else {
      let filled = exercise.prompt;
      for (const b of exercise.blanks) filled = filled.replace("___", () => b.answer);
      checkField("filled", filled);
    }
    if (!exercise.gloss) add("S2", "structure", "fill prompt has no gloss");
  }

  /* Check {{...}} cited Baseyu spans in English prose */
  for (const [label, text] of [["prompt", exercise.prompt], ["explanation", exercise.explanation]]) {
    if (!text || typeof text !== "string" || isReading) continue;
    for (const span of markerSpans(text)) {
      if (span.startsWith("-") || span.endsWith("-") || span.includes("(")) continue;
      for (const tok of tokens(span)) {
        if (tok.length < 2) continue;
        if (!classify(tok).ok && tok[0] === tok[0].toLowerCase()) {
          add("S3", "lexicon", `${label} cites unlisted token "${tok}" in {{${span}}}`);
        }
      }
    }
  }

  return flags;
}

const rows = [];
const counts = { S1: 0, S2: 0, S3: 0, flagged: 0, total: 0 };

for (const { concept, exercise } of selected) {
  const flags = auditExercise(concept, exercise);
  counts.total += 1;
  if (flags.length) counts.flagged += 1;
  for (const f of flags) counts[f.severity] = (counts[f.severity] || 0) + 1;
  if (options.onlyFlagged && !flags.length) continue;
  const entry = {
    concept: concept.id,
    area: concept.area,
    id: exercise.id,
    type: exercise.type,
    flags
  };
  if (options.hash) entry.hash = hashExercise(exercise);
  if (!options.blind) entry.explanation = exercise.explanation;
  rows.push(entry);
}

let output;
if (options.json) {
  output = JSON.stringify({ counts, items: rows }, null, 2);
} else {
  const lines = [
    `Baseyu Exercise Audit — ${counts.total} items (${counts.flagged} flagged: S1=${counts.S1}, S2=${counts.S2}, S3=${counts.S3})`
  ];
  for (const r of rows) {
    if (!r.flags.length) continue;
    lines.push(`\n[${r.concept}] ${r.id} (${r.type})`);
    for (const f of r.flags) lines.push(`  [${f.severity}] (${f.category}) ${f.message}`);
  }
  output = lines.join("\n");
}

if (options.out) fs.writeFileSync(options.out, output + "\n", "utf8");
else console.log(output);

const strictFail = counts.S1 > 0 || (options.strict && counts.S2 > 0);
if (strictFail && (!options.all || options.strict)) process.exit(1);
