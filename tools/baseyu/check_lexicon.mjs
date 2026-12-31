#!/usr/bin/env node
/* Token-level Baseyu lexicon check against resources/baseyu/word-list.csv,
   productive affix derivations, compounds, reduplications, and acronyms.
   Usage:
     node tools/baseyu/check_lexicon.mjs "Mi da baca kitab nu."
     node tools/baseyu/check_lexicon.mjs --stdin
     node tools/baseyu/check_lexicon.mjs --file draft.txt|draft.md|draft.json
     node tools/baseyu/check_lexicon.mjs --texts
     node tools/baseyu/check_lexicon.mjs --phrases
     Options: --json, --strict */
import fs from "node:fs";
import path from "node:path";
import {
  root,
  classify,
  tokens,
  extractCorpusText,
  REFERENCE_TEXT_FILES
} from "./lexicon-lib.mjs";
import { cleanTextMarkdown, extractBaseyuPhrases } from "./syntax-lib.mjs";

const args = process.argv.slice(2);
const options = { stdin: false, texts: false, phrases: false, json: false, strict: false, files: [], inputs: [] };
for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === "--stdin") options.stdin = true;
  else if (arg === "--texts") options.texts = true;
  else if (arg === "--phrases") options.phrases = true;
  else if (arg === "--json") options.json = true;
  else if (arg === "--strict") options.strict = true;
  else if (arg === "--file" && args[i + 1]) options.files.push(args[++i]);
  else if (arg === "--help" || arg === "-h") {
    console.log(`Usage:
  node tools/baseyu/check_lexicon.mjs "Mi da baca kitab nu."
  node tools/baseyu/check_lexicon.mjs --stdin
  node tools/baseyu/check_lexicon.mjs --file <path>
  node tools/baseyu/check_lexicon.mjs --texts
  node tools/baseyu/check_lexicon.mjs --phrases
Options: --json, --strict`);
    process.exit(0);
  } else {
    options.inputs.push(arg);
  }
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
  console.error("No input provided. Pass sentence(s), --stdin, --file, --texts, or --phrases.");
  process.exit(1);
}

let totalTokens = 0;
const unknown = new Map();
const derived = new Map();

for (const src of sources) {
  const list = tokens(src.text);
  // Track sentence-start positions by naive check so mid-sentence capitalized proper names are ignored.
  const sentences = src.text.split(/(?<=[.!?])\s+|\n+/);
  for (const sent of sentences) {
    const toks = tokens(sent);
    toks.forEach((tok, idx) => {
      totalTokens += 1;
      const isProperMid = idx > 0 && /^[A-Z]/.test(tok) && !/^\.[A-Z]{2,}\.$/.test(tok);
      const res = classify(tok);
      if (res.ok) {
        if (res.kind === "derived" || res.kind === "compound" || res.kind === "reduplication") {
          const k = tok.toLowerCase();
          if (!derived.has(k)) derived.set(k, res.reason);
        }
      } else if (!isProperMid) {
        const k = tok.toLowerCase();
        if (!unknown.has(k)) unknown.set(k, { token: tok, count: 0, source: src.label });
        unknown.get(k).count += 1;
      }
    });
  }
  void list;
}

if (options.json) {
  console.log(JSON.stringify({
    sources: sources.length,
    totalTokens,
    derivedCount: derived.size,
    unknownCount: unknown.size,
    derived: Array.from(derived.entries()).map(([token, reason]) => ({ token, reason })),
    unknown: Array.from(unknown.values()).sort((a, b) => b.count - a.count || a.token.localeCompare(b.token))
  }, null, 2));
} else {
  const status = unknown.size === 0 ? "Lexicon check passed" : "Lexicon check found unknown tokens";
  console.log(`${status} (${sources.length} source${sources.length === 1 ? "" : "s"}, ${totalTokens} tokens, ${derived.size} derived, ${unknown.size} unknown).`);
  if (derived.size && derived.size <= 40) {
    console.log(`Derived/compound forms accepted (${derived.size}):`);
    for (const [tok, reason] of Array.from(derived.entries()).sort()) {
      console.log(`  ${tok} (${reason})`);
    }
  }
  if (unknown.size) {
    console.log(`Unknown tokens (${unknown.size}):`);
    for (const item of Array.from(unknown.values()).sort((a, b) => b.count - a.count || a.token.localeCompare(b.token))) {
      console.log(`  ${item.token} (${item.count}x, first in ${item.source})`);
    }
  }
}

process.exit(unknown.size > 0 && (options.strict || !options.texts) ? 1 : (options.strict && unknown.size > 0 ? 1 : 0));
