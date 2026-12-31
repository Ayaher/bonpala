/* Node ESM wrapper around js/syntax.js (single source of truth for browser + CLI).
   Loads data/globasa/words.js and js/syntax.js into a sandboxed vm context once per process. */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { root } from "./lexicon-lib.mjs";

const sandbox = { window: {} };
vm.createContext(sandbox);

for (const file of ["data/globasa/words.js", "js/syntax.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), sandbox, { filename: file });
}

const S = sandbox.window.GlobasaSyntax;
if (!S) throw new Error("Failed to load window.GlobasaSyntax from js/syntax.js");

export const RULES = S.RULES;
export const RULE_MAP = new Map(Object.entries(S.RULE_MAP));
export const buildIndex = S.buildIndex;
export const defaultIndex = S.defaultIndex;
export const inferWordInfo = S.inferWordInfo;
export const cleanDoxoMarkdown = S.cleanDoxoMarkdown;
export const extractCanonicalSentences = S.extractCanonicalSentences;
export const stripGlobasaMarkers = S.stripGlobasaMarkers;
export const splitSentences = S.splitSentences;
export const tokenizeSentence = S.tokenizeSentence;
export const validateSentence = S.validateSentence;
export const validateText = S.validateText;
export const buildRustSnippet = S.buildRustSnippet;
export const renderCheckedLinesHtml = S.renderCheckedLinesHtml;
