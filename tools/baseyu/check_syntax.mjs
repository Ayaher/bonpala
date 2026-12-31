#!/usr/bin/env node
/* Standalone CLI for validating Baseyu sentences, files, and corpora against tools/baseyu/syntax-lib.mjs.
   Usage:
     node tools/baseyu/check_syntax.mjs "Mi da baca kitab." ["Tu na faham."]
     node tools/baseyu/check_syntax.mjs --stdin
     node tools/baseyu/check_syntax.mjs --file draft.txt|draft.md|draft.json
     node tools/baseyu/check_syntax.mjs --texts
     node tools/baseyu/check_syntax.mjs --phrases
     node tools/baseyu/check_syntax.mjs --rules
     Options: --json, --strict (exit 1 on S2), --no-lexicon, --poetry */
import fs from "node:fs";
import path from "node:path";
import { root, extractCorpusText, REFERENCE_TEXT_FILES } from "./lexicon-lib.mjs";
import {
  RULES,
  cleanTextMarkdown,
  extractBaseyuPhrases,
  validateText,
  buildRustSnippet
} from "./syntax-lib.mjs";

const args = process.argv.slice(2);
const options = {
  stdin: false,
  texts: false,
  phrases: false,
  rules: false,
  json: false,
  strict: false,
  checkLexicon: true,
  poetry: false,
  files: [],
  inputs: []
};

for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === "--stdin") options.stdin = true;
  else if (arg === "--texts") options.texts = true;
  else if (arg === "--phrases") options.phrases = true;
  else if (arg === "--rules") options.rules = true;
  else if (arg === "--json") options.json = true;
  else if (arg === "--strict") options.strict = true;
  else if (arg === "--no-lexicon") options.checkLexicon = false;
  else if (arg === "--poetry") options.poetry = true;
  else if (arg === "--file" && args[i + 1]) options.files.push(args[++i]);
  else if (arg === "--help" || arg === "-h") {
    console.log(`Usage:
  node tools/baseyu/check_syntax.mjs "Mi da kula." ["..."]   check standalone sentence(s)
  node tools/baseyu/check_syntax.mjs --stdin                 check lines from stdin
  node tools/baseyu/check_syntax.mjs --file <path>           check .txt, .md, or .json
  node tools/baseyu/check_syntax.mjs --texts                 calibrate on resources/baseyu/texts/*.md
  node tools/baseyu/check_syntax.mjs --phrases               calibrate on baseyu-phrases.md
  node tools/baseyu/check_syntax.mjs --rules                 list all ${RULES.length} syntax rules
Options: --json, --strict, --no-lexicon, --poetry`);
    process.exit(0);
  } else {
    options.inputs.push(arg);
  }
}

if (options.rules) {
  if (options.json) {
    console.log(JSON.stringify(RULES, null, 2));
  } else {
    console.log(`Baseyu syntax & phonotactics rules (${RULES.length}):\n`);
    for (const r of RULES) {
      console.log(`  [${r.severity}] ${r.id.padEnd(32)} (${r.category})  ${r.description}`);
      console.log(`       Source: ${r.source}`);
    }
  }
  process.exit(0);
}

function collectStringsFromJson(val, out) {
  if (typeof val === "string") out.push(val);
  else if (Array.isArray(val)) for (const item of val) collectStringsFromJson(item, out);
  else if (val && typeof val === "object") for (const v of Object.values(val)) collectStringsFromJson(v, out);
}

const sources = [];
if (options.inputs.length) sources.push({ label: "input", text: options.inputs.join("\n") });
if (options.stdin) sources.push({ label: "stdin", text: fs.readFileSync(0, "utf8") });
for (const file of options.files) {
  const resolved = path.resolve(file);
  const raw = fs.readFileSync(resolved, "utf8");
  if (resolved.endsWith(".json")) {
    const strs = [];
    collectStringsFromJson(JSON.parse(raw), strs);
    sources.push({ label: file, text: strs.join("\n") });
  } else if (resolved.endsWith(".md")) {
    sources.push({ label: file, text: cleanTextMarkdown(raw) });
  } else {
    sources.push({ label: file, text: raw });
  }
}
if (options.texts) {
  for (const rel of REFERENCE_TEXT_FILES) {
    sources.push({ label: rel, text: cleanTextMarkdown(extractCorpusText(rel)) });
  }
}
if (options.phrases) {
  const raw = fs.readFileSync(path.join(root, "resources/baseyu/grammar/baseyu-phrases.md"), "utf8");
  sources.push({ label: "resources/baseyu/grammar/baseyu-phrases.md", text: extractBaseyuPhrases(raw).join("\n") });
}

if (!sources.length) {
  console.error("No input provided. Use --help for usage.");
  process.exit(1);
}

let totalS1 = 0;
let totalS2 = 0;
let totalSentences = 0;
const report = [];

for (const src of sources) {
  const res = validateText(src.text, {
    checkLexicon: options.checkLexicon,
    poetry: options.poetry
  });
  totalS1 += res.summary.S1;
  totalS2 += res.summary.S2;
  totalSentences += res.sentences.length;
  report.push({ label: src.label, ...res });
}

if (options.json) {
  console.log(JSON.stringify({
    sources: report.map((r) => ({ label: r.label, summary: r.summary, diagnostics: r.diagnostics })),
    totals: { sources: sources.length, sentences: totalSentences, S1: totalS1, S2: totalS2 }
  }, null, 2));
} else {
  for (const r of report) {
    if (!r.diagnostics.length) continue;
    console.log(`\n=== ${r.label} (S1=${r.summary.S1}, S2=${r.summary.S2}) ===`);
    for (const d of r.diagnostics) {
      const snip = buildRustSnippet(d);
      const sevLabel = d.severity === "S1" ? "error" : "warning";
      console.log(`${sevLabel}[${d.rule}]: ${d.message}`);
      console.log(`  --> ${r.label}:${snip.line}:${snip.col}`);
      console.log(`   ${snip.gutterPad} |`);
      console.log(`   ${snip.lineLabel} | ${snip.codeLine}`);
      console.log(`   ${snip.gutterPad} | ${snip.caretPad}${snip.carets}`);
      if (d.suggestion) console.log(`   = help: ${d.suggestion}`);
    }
  }
  console.log(`\nChecked ${sources.length} source${sources.length === 1 ? "" : "s"} (${totalSentences} segments): S1=${totalS1}, S2=${totalS2}`);
}

const fail = totalS1 > 0 || (options.strict && totalS2 > 0);
process.exit(fail ? 1 : 0);
