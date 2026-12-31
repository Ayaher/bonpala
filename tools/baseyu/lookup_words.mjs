#!/usr/bin/env node
/* Look up Baseyu words (including all homonyms and affix derivations) or search by English gloss.
   Usage:
     node tools/baseyu/lookup_words.mjs word [word ...]
     node tools/baseyu/lookup_words.mjs --eng <query> [--limit N] */
import { entriesByWord, classify, searchByEnglish } from "./lexicon-lib.mjs";

const args = process.argv.slice(2);
if (!args.length) {
  console.error("Usage:\n  node tools/baseyu/lookup_words.mjs word [word ...]\n  node tools/baseyu/lookup_words.mjs --eng <query> [--limit N]");
  process.exit(1);
}

let engMode = false;
let limit = 25;
const terms = [];
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === "--eng") engMode = true;
  else if (args[i] === "--limit" && args[i + 1]) { limit = Math.max(1, parseInt(args[++i], 10) || 25); }
  else terms.push(args[i]);
}

if (engMode) {
  const query = terms.join(" ").trim();
  if (!query) {
    console.error("Provide an English search term after --eng.");
    process.exit(1);
  }
  const results = searchByEnglish(query, limit);
  if (!results.length) {
    console.log(`MISSING  (no English match for "${query}")`);
    process.exit(1);
  }
  for (const e of results) {
    console.log(`OK       ${e.word}  |  ${e.wordClass}  |  ${e.category}  |  ${e.gloss}`);
  }
  process.exit(0);
}

let missing = 0;
for (const raw of terms) {
  const word = raw.trim();
  const low = word.toLowerCase();
  const exact = entriesByWord.get(low);
  if (exact && exact.length) {
    for (const e of exact) {
      console.log(`OK       ${e.word}  |  ${e.wordClass}  |  ${e.category}  |  ${e.gloss}`);
    }
    continue;
  }
  const info = classify(word);
  if (info.ok) {
    console.log(`DERIVED  ${word}  |  ${info.reason || info.kind}`);
  } else {
    missing += 1;
    console.log(`MISSING  ${word}`);
  }
}
process.exit(missing ? 1 : 0);
