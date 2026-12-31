#!/usr/bin/env node
/* Standalone CLI for validating Globasa sentence syntax against tools/syntax-lib.mjs.
   Usage:
     node tools/check_syntax.mjs "Mi no le yam pingo." ["Yu musi na idi."]
     node tools/check_syntax.mjs --stdin
     node tools/check_syntax.mjs --chal | --all | --non-reading | --curriculum
     node tools/check_syntax.mjs --concept <id> [--concept <id2>]
     node tools/check_syntax.mjs --item <id> [--item <id2>]
     node tools/check_syntax.mjs --file draft.json
     node tools/check_syntax.mjs --doxo
     node tools/check_syntax.mjs --canonical
     node tools/check_syntax.mjs --rules
   Flags: --json, --only-flagged, --strict (exit 1 on S2), --poetry, --no-lexicon */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { root, looksGlobasa, markerSpans, stripMarkers, tokens } from "./lexicon-lib.mjs";
import { RULES, cleanDoxoMarkdown, extractCanonicalSentences, stripGlobasaMarkers, validateText } from "./syntax-lib.mjs";

const args = process.argv.slice(2);
const opts = {
  positional: [],
  stdin: false,
  all: false,
  nonReading: false,
  chal: false,
  concepts: [],
  items: [],
  files: [],
  doxo: false,
  canonical: false,
  rules: false,
  json: false,
  onlyFlagged: false,
  strict: false,
  poetry: false,
  noLexicon: false,
  help: false
};

for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === "--stdin") opts.stdin = true;
  else if (arg === "--all" || arg === "--curriculum") opts.all = true;
  else if (arg === "--non-reading") opts.nonReading = true;
  else if (arg === "--chal") opts.chal = true;
  else if (arg === "--concept") {
    const v = args[++i];
    if (!v) { console.error("--concept requires an id"); process.exit(2); }
    opts.concepts.push(v);
  } else if (arg === "--item") {
    const v = args[++i];
    if (!v) { console.error("--item requires an id"); process.exit(2); }
    opts.items.push(v);
  } else if (arg === "--file") {
    const v = args[++i];
    if (!v) { console.error("--file requires a path"); process.exit(2); }
    opts.files.push(v);
  } else if (arg === "--doxo") opts.doxo = true;
  else if (arg === "--canonical") opts.canonical = true;
  else if (arg === "--rules") opts.rules = true;
  else if (arg === "--json") opts.json = true;
  else if (arg === "--only-flagged") opts.onlyFlagged = true;
  else if (arg === "--strict") opts.strict = true;
  else if (arg === "--poetry") opts.poetry = true;
  else if (arg === "--no-lexicon") opts.noLexicon = true;
  else if (arg === "--help" || arg === "-h") opts.help = true;
  else if (arg.startsWith("--")) {
    console.error(`Unknown flag: ${arg}`);
    process.exit(2);
  } else {
    opts.positional.push(arg);
  }
}

if (opts.help || (
  !opts.positional.length && !opts.stdin && !opts.all && !opts.nonReading &&
  !opts.chal && !opts.concepts.length && !opts.items.length && !opts.files.length &&
  !opts.doxo && !opts.canonical && !opts.rules
)) {
  console.log(`Globasa syntax validator CLI.

Usage:
  node tools/check_syntax.mjs "Mi le yam pingo." ["..."]   check standalone sentence(s)
  node tools/check_syntax.mjs --stdin                       check lines from stdin
  node tools/check_syntax.mjs --chal                        check chal-* concepts
  node tools/check_syntax.mjs --non-reading                 check non-reading concepts
  node tools/check_syntax.mjs --all | --curriculum          check all 86 concepts
  node tools/check_syntax.mjs --concept <id>                check specific concept(s)
  node tools/check_syntax.mjs --item <id>                   check specific exercise(s)
  node tools/check_syntax.mjs --file <draft.json>           check concept/exercise JSON
  node tools/globasa/check_syntax.mjs --doxo                        calibrate on resources/globasa/doxo/*.md
  node tools/check_syntax.mjs --canonical                   calibrate on 150-canonical-sentences.md
  node tools/check_syntax.mjs --rules                       list all syntax rules

Flags:
  --json          machine-readable JSON output
  --only-flagged  print only items/targets with diagnostics
  --strict        exit 1 on S2 diagnostics as well as S1
  --poetry        allow poetic SOV/OSV word order with "el"
  --no-lexicon    disable unknown-token (S2) checks`);
  process.exit(opts.help ? 0 : 2);
}

if (opts.rules) {
  if (opts.json) {
    process.stdout.write(`${JSON.stringify(RULES, null, 2)}\n`);
  } else {
    console.log(`Globasa syntax rules (${RULES.length}):\n`);
    for (const r of RULES) {
      console.log(`  [${r.severity}] ${r.id.padEnd(36)} (${r.category})  ${r.description}`);
      console.log(`       source: ${r.source}`);
    }
  }
  process.exit(0);
}

/* ----------------------------------------------------- dyn substitution */

function substituteSlots(text, values) {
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

function applyDefaultDyn(exercise, text) {
  if (!exercise.dyn || typeof text !== "string") return text;
  if (exercise.dyn.kind === "definition") {
    return text.replace(/\{term\}/gi, exercise.dyn.pool[0][0]);
  }
  if (!exercise.dyn.slots) return text;
  const values = {};
  for (const [name, pool] of Object.entries(exercise.dyn.slots)) {
    values[name] = pool[0];
  }
  return text
    .split(/(\{\{.*?\}\})/)
    .map((part, i) => (i % 2 === 1 ? part : substituteSlots(part, values)))
    .join("");
}

function isSentenceLikeSpan(span) {
  const toks = tokens(span);
  return toks.length >= 2;
}

function isGlobasaTarget(text, force = false) {
  if (typeof text !== "string" || !text.trim()) return false;
  if (force) return true;
  if (looksGlobasa(text)) return true;
  return false;
}

/* Extract Globasa texts from a concept (examples, passage, prompt, options, answer, accept, completed fill). */
function extractExerciseFields(exercise, conceptId) {
  const isChal = String(conceptId || "").startsWith("chal-");
  const fields = [];
  const sub = (t) => applyDefaultDyn(exercise, t);

  if (exercise.passage) {
    const p = sub(exercise.passage);
    if (isGlobasaTarget(p, isChal)) fields.push(["passage", p, true]);
    else {
      for (const span of markerSpans(p)) {
        if (isSentenceLikeSpan(span)) fields.push(["passage {{…}}", span, true]);
      }
    }
  }

  if (exercise.type === "mcq") {
    const pr = sub(exercise.prompt);
    if (!markerSpans(pr).length && isGlobasaTarget(pr, false)) {
      fields.push(["prompt", pr, true]);
    } else {
      for (const span of markerSpans(pr)) {
        if (isSentenceLikeSpan(span)) fields.push(["prompt {{…}}", span, true]);
      }
    }
    (exercise.options || []).forEach((opt, idx) => {
      const o = sub(opt);
      const stripped = stripMarkers(o).trim();
      // Skip bare single-word vocabulary recall options (not sentences)
      if (!exercise.passage && tokens(stripped).length < 2) return;
      if (isChal || /^\{\{[\s\S]*\}\}$/.test(o.trim()) || isGlobasaTarget(o, false)) {
        if (tokens(stripped).length >= 2) fields.push([`option[${idx}]`, stripped, true]);
      } else {
        for (const span of markerSpans(o)) {
          if (isSentenceLikeSpan(span)) fields.push([`option[${idx}] {{…}}`, span, true]);
        }
      }
    });
  } else if (exercise.type === "translate") {
    if (exercise.direction === "en-gl") {
      if (exercise.answer) fields.push(["answer", sub(exercise.answer), true]);
      (exercise.accept || []).forEach((alt, idx) => {
        if (alt && String(alt).trim()) fields.push([`accept[${idx}]`, sub(alt), true]);
      });
    } else {
      const pr = sub(exercise.prompt);
      const spans = markerSpans(pr);
      if (spans.length) {
        for (const span of spans) {
          if (isSentenceLikeSpan(span)) fields.push(["prompt {{…}}", span, true]);
        }
      } else if (isGlobasaTarget(pr, false)) {
        fields.push(["prompt", pr, true]);
      }
    }
  } else if (exercise.type === "fill") {
    let completed = sub(String(exercise.prompt || ""));
    const blanks = Array.isArray(exercise.blanks) ? exercise.blanks : [];
    for (const blank of blanks) {
      const ans = sub(String(blank.answer || ""));
      completed = completed.replace("___", () => ans);
    }
    const plain = stripGlobasaMarkers(completed).trim();
    const colonIdx = plain.indexOf(":");
    const afterColon = colonIdx !== -1 ? plain.slice(colonIdx + 1).trim() : "";
    if (afterColon && !looksGlobasa(plain) && isGlobasaTarget(afterColon, false)) {
      fields.push(["fill(completed)", afterColon, true]);
    } else if (isGlobasaTarget(plain, false)) {
      fields.push(["fill(completed)", plain, true]);
    }
  }

  return fields;
}

function loadCurriculum() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(
    fs.readFileSync(path.join(root, "data/globasa/curriculum.js"), "utf8"),
    sandbox,
    { filename: "data/globasa/curriculum.js" }
  );
  return sandbox.window.GLOBASA_CURRICULUM;
}

/* ----------------------------------------------------- execute checks */

const results = [];
const syntaxBaseOpts = {
  mode: opts.poetry ? "poetry" : "prose",
  checkLexicon: !opts.noLexicon
};

const addResult = (source, label, text, options = syntaxBaseOpts) => {
  const res = validateText(text, options);
  results.push({
    source,
    label,
    text,
    diagnostics: res.diagnostics,
    summary: res.summary
  });
};

// 1. Standalone positional sentences
if (opts.positional.length) {
  opts.positional.forEach((sent, idx) => {
    addResult(`arg[${idx}]`, `input[${idx}]`, sent, syntaxBaseOpts);
  });
}

// 2. Stdin
if (opts.stdin) {
  const input = fs.readFileSync(0, "utf8");
  const lines = input.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  lines.forEach((line, idx) => {
    addResult(`stdin:${idx + 1}`, `line[${idx + 1}]`, line, syntaxBaseOpts);
  });
}

// 3. Doxo corpus
if (opts.doxo) {
  const dir = path.join(root, "resources/globasa/doxo");
  if (!fs.existsSync(dir)) {
    console.error("resources/globasa/doxo directory not found.");
    process.exit(2);
  }
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).sort();
  for (const file of files) {
    const raw = fs.readFileSync(path.join(dir, file), "utf8");
    const cleaned = cleanDoxoMarkdown(raw);
    const isPoem = file.startsWith("poema-");
    addResult(`doxo/${file}`, file, cleaned, {
      mode: isPoem || opts.poetry ? "poetry" : "prose",
      checkLexicon: false
    });
  }
}

// 4. 150 Canonical Sentences
if (opts.canonical) {
  const file = path.join(root, "resources/globasa/author-notes/150-canonical-sentences.md");
  const raw = fs.readFileSync(file, "utf8");
  const lines = extractCanonicalSentences(raw);
  lines.forEach((line, idx) => {
    addResult("canonical", `line[${idx + 1}]`, line, {
      mode: opts.poetry ? "poetry" : "prose",
      checkLexicon: false
    });
  });
}

// 5. Curriculum & draft files
const curriculumMode = opts.all || opts.nonReading || opts.chal || opts.concepts.length || opts.items.length;
if (curriculumMode || opts.files.length) {
  const concepts = [];
  if (curriculumMode) {
    const curriculum = loadCurriculum();
    if (opts.all) concepts.push(...curriculum.concepts);
    else if (opts.nonReading) {
      for (const c of curriculum.concepts) if (c.area !== "reading") concepts.push(c);
    } else if (opts.chal) {
      for (const c of curriculum.concepts) if (c.id.startsWith("chal-")) concepts.push(c);
    }
    for (const id of opts.concepts) {
      const c = curriculum.byId[id];
      if (!c) { console.error(`No concept with id ${id}`); process.exit(2); }
      if (!concepts.includes(c)) concepts.push(c);
    }
    if (opts.items.length && !opts.all && !opts.nonReading && !opts.chal && !opts.concepts.length) {
      for (const c of curriculum.concepts) concepts.push(c);
    }
  }
  for (const file of opts.files) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(file), "utf8"));
    if (Array.isArray(parsed)) concepts.push(...parsed);
    else if (Array.isArray(parsed.concepts)) concepts.push(...parsed.concepts);
    else if (parsed.exercises) concepts.push(parsed);
    else concepts.push({ id: path.basename(file), exercises: [parsed] });
  }

  const itemFilter = opts.items.length ? new Set(opts.items) : null;
  const lexOpt = opts.noLexicon ? false : (!opts.doxo && !opts.canonical && Boolean(opts.files.length));

  for (const concept of concepts) {
    // Check examples when not filtering to specific items
    if (!itemFilter) {
      (concept.examples || []).forEach((pair, idx) => {
        if (pair && pair[0]) {
          addResult(concept.id, `${concept.id}.examples[${idx}][0]`, pair[0], {
            mode: opts.poetry ? "poetry" : "prose",
            checkLexicon: lexOpt
          });
        }
      });
    }
    for (const exercise of concept.exercises || []) {
      if (itemFilter && !itemFilter.has(exercise.id)) continue;
      // Skip alphabet-pronunciation fill/passage that is just letters/IPA
      if (exercise.id === "bas-alphabet-6") continue;
      const fields = extractExerciseFields(exercise, concept.id);
      for (const [label, text] of fields) {
        addResult(concept.id, `${exercise.id}.${label}`, text, {
          mode: opts.poetry ? "poetry" : "prose",
          checkLexicon: lexOpt
        });
      }
    }
  }
}

/* ------------------------------------------------------------- output */

const totals = { S1: 0, S2: 0, S3: 0, targets: results.length, flaggedTargets: 0 };
const byRule = new Map();

for (const r of results) {
  if (r.diagnostics.length) totals.flaggedTargets += 1;
  for (const d of r.diagnostics) {
    totals[d.severity] = (totals[d.severity] || 0) + 1;
    byRule.set(d.rule, (byRule.get(d.rule) || 0) + 1);
  }
}

const visible = opts.onlyFlagged ? results.filter((r) => r.diagnostics.length) : results;

if (opts.json) {
  const payload = {
    summary: {
      targets: totals.targets,
      flaggedTargets: totals.flaggedTargets,
      S1: totals.S1,
      S2: totals.S2,
      S3: totals.S3,
      ok: totals.S1 === 0 && (!opts.strict || totals.S2 === 0),
      byRule: Object.fromEntries([...byRule.entries()].sort((a, b) => b[1] - a[1]))
    },
    results: visible
  };
  process.stdout.write(`${JSON.stringify(payload, null, 2)}\n`);
} else {
  for (const r of visible) {
    if (!r.diagnostics.length) {
      if (!opts.onlyFlagged) console.log(`OK   ${r.label}`);
      continue;
    }
    console.log(`\n${r.label}  (S1=${r.summary.S1} S2=${r.summary.S2} S3=${r.summary.S3})`);
    for (const d of r.diagnostics) {
      console.log(`  [${d.severity}] ${d.rule}: ${d.message}`);
      if (d.sentence && d.sentence.length <= 220) console.log(`       "${d.sentence}"`);
      else if (d.span) console.log(`       span: "${d.span}"`);
    }
  }
  console.log(`\n${"=".repeat(72)}`);
  console.log(`Targets: ${totals.targets}  |  Flagged: ${totals.flaggedTargets}  |  S1=${totals.S1}  S2=${totals.S2}  S3=${totals.S3}`);
  if (byRule.size) {
    console.log(`By rule: ${[...byRule.entries()].sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}=${v}`).join("  ")}`);
  }
}

const failed = totals.S1 > 0 || (opts.strict && totals.S2 > 0);
process.exit(failed ? 1 : 0);
