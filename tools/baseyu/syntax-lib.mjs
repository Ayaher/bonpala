/* Node ESM wrapper around data/baseyu/syntax.js (single source of truth for browser + CLI).
   Loads data/baseyu/words.js and data/baseyu/syntax.js into a sandboxed vm context once per process. */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { root } from "./lexicon-lib.mjs";

const sandbox = { window: {} };
vm.createContext(sandbox);

for (const file of ["data/baseyu/words.js", "data/baseyu/syntax.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), sandbox, { filename: file });
}

const S = sandbox.window.BaseyuSyntax;
if (!S) throw new Error("Failed to load window.BaseyuSyntax from data/baseyu/syntax.js");

export const RULES = S.RULES;
export const RULE_MAP = new Map(Object.entries(S.RULE_MAP));
export const CSV_CLASS_OVERRIDES = S.CSV_CLASS_OVERRIDES;
export const buildIndex = S.buildIndex;
export const defaultIndex = S.defaultIndex;
export const inferWordInfo = S.inferWordInfo;
export const cleanTextMarkdown = S.cleanTextMarkdown;
export const extractBaseyuPhrases = S.extractBaseyuPhrases;
export const stripBaseyuMarkers = S.stripBaseyuMarkers;
export const splitSentences = S.splitSentences;
export const tokenizeSentence = S.tokenizeSentence;
export const validateSentence = S.validateSentence;
export const validateText = S.validateText;
export const buildRustSnippet = S.buildRustSnippet;
export const renderCheckedLinesHtml = S.renderCheckedLinesHtml;
