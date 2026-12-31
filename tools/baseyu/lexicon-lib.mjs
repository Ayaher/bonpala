/* Shared Baseyu lexicon helper for Node ESM tools under tools/baseyu/.
   Loads resources/baseyu/word-list.csv once and exposes homonym lookup,
   English gloss search, affix expansion/derivation, and tokenization. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

const CLASS_MAP = {
  ".m.": "n", "m.": "n", "m.m.": "n",
  ".as.": "adj", "as": "adj",
  ".v.": "v", "v.": "v", "v": "v",
  "m.v.": "v.mod",
  ".f.": "adv", "ad.v.": "adv",
  ".g.": "interj",
  ".pur.": "prep",
  ".tuk.": "det",
  ".par.": "particle",
  ".kj.": "conj",
  ".pm.": "pron", "mp.": "pron"
};

const CANONICAL_ORDER = [
  "n", "v", "v.mod", "adj", "adv", "pron", "det", "prep", "conj", "particle", "interj", "pfx", "sfx", "afx"
];
const ORDER_INDEX = Object.fromEntries(CANONICAL_ORDER.map((c, i) => [c, i]));

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"') {
        if (text[i + 1] === '"') { cell += '"'; i += 1; } else quoted = false;
      } else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") { row.push(cell); cell = ""; }
    else if (ch === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
    else if (ch !== "\r") cell += ch;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

function normalizeClass(rawCode, word) {
  const code = String(rawCode || "").trim();
  if (!code) return "other";
  const parts = [];
  for (const rawPart of code.split(",")) {
    const part = rawPart.trim();
    if (!part) continue;
    let label;
    if (part === ".aj.") {
      label = word.endsWith("-") ? "pfx" : word.startsWith("-") ? "sfx" : "afx";
    } else {
      label = CLASS_MAP[part] || part;
    }
    if (!parts.includes(label)) parts.push(label);
  }
  if (!parts.length) return "other";
  parts.sort((a, b) => (ORDER_INDEX[a] ?? 999) - (ORDER_INDEX[b] ?? 999) || a.localeCompare(b));
  return parts.join("; ");
}

function deriveCategory(word, rawClass, rawCategory, tags) {
  if (word.startsWith("-") || word.endsWith("-") || rawClass.trim() === ".aj." || rawCategory.trim().toLowerCase() === "affix") {
    return "affix";
  }
  if (tags.trim() === "Root Word") return "root";
  if (word[0] && word[0] === word[0].toUpperCase() && word[0] !== word[0].toLowerCase()) return "proper word";
  if (word.includes(" ")) return "phrase";
  if (word.includes("-")) return "compound";
  return "derived";
}

function expandAffix(rawHead, isPrefix) {
  const body = isPrefix ? rawHead.slice(0, -1) : rawHead.slice(1);
  const m = isPrefix ? /^([a-z]+)\(([a-z]+)\)$/.exec(body) : /^\(([a-z]+)\)([a-z]+)$/.exec(body);
  if (m) return isPrefix ? [m[1] + m[2], m[1]] : [m[1] + m[2], m[2]];
  return [body];
}

const rawRows = parseCsv(fs.readFileSync(path.join(root, "resources/baseyu/word-list.csv"), "utf8"));
const header = rawRows[0].map((h) => h.replace(/^\uFEFF/, "").trim());
const col = (name) => header.indexOf(name);
const cWord = col("Word");
const cClass = col("Class");
const cEng = col("TranslationEng");
const cCat = col("Category");
const cTags = col("Tags");

export const allEntries = [];
export const entriesByWord = new Map();
export const prefixes = [];
export const suffixes = [];
const seenP = new Set();
const seenS = new Set();

function addAffix(list, seen, raw, form) {
  const key = `${raw}\0${form}`;
  if (!form || seen.has(key)) return;
  seen.add(key);
  list.push({ raw, form });
}

for (const row of rawRows.slice(1)) {
  const word = (row[cWord] || "").trim();
  if (!word) continue;
  const rawClass = (row[cClass] || "").trim();
  const gloss = (row[cEng] || "").split(/\s+/).filter(Boolean).join(" ");
  if (!gloss) continue;
  const rawCat = (row[cCat] || "").trim();
  const tags = (row[cTags] || "").trim();
  const wordClass = normalizeClass(rawClass, word);
  const category = deriveCategory(word, rawClass, rawCat, tags);
  const entry = { word, rawClass, wordClass, gloss, category, isRoot: tags === "Root Word" };
  allEntries.push(entry);

  const low = word.toLowerCase();
  if (!entriesByWord.has(low)) entriesByWord.set(low, []);
  entriesByWord.get(low).push(entry);

  if (category === "affix" && !low.includes(" ")) {
    if (low.endsWith("-")) {
      for (const form of expandAffix(low, true)) addAffix(prefixes, seenP, low, form);
    } else if (low.startsWith("-")) {
      for (const form of expandAffix(low, false)) addAffix(suffixes, seenS, low, form);
    }
  }
}

/* Grammar Ch. 12 also lists adi(y)- alongside CSV ad(i)-. */
addAffix(prefixes, seenP, "adi(y)-", "adiy");
addAffix(prefixes, seenP, "adi(y)-", "adi");

prefixes.sort((a, b) => b.form.length - a.form.length);
suffixes.sort((a, b) => b.form.length - a.form.length);

const GRAMMAR_EXTRA = new Set(["duara", "kunda"]);
const ACRONYM_RE = /^\.[A-Z]{2,}\.$/;

function hasNonAffix(low) {
  const list = entriesByWord.get(low);
  return Boolean(list && list.some((e) => e.category !== "affix"));
}

function deriveChain(low, depth = 0) {
  if (!low || depth > 2) return null;
  if (depth > 0 && low.length >= 2 && (hasNonAffix(low) || GRAMMAR_EXTRA.has(low))) {
    return [low];
  }
  if (low.length < 4) return null;
  for (const p of prefixes) {
    if (low.length >= p.form.length + 2 && low.startsWith(p.form)) {
      const sub = deriveChain(low.slice(p.form.length), depth + 1);
      if (sub) return [`prefix:${p.raw}`, ...sub];
    }
  }
  for (const s of suffixes) {
    if (low.length >= s.form.length + 2 && low.endsWith(s.form)) {
      const sub = deriveChain(low.slice(0, -s.form.length), depth + 1);
      if (sub) return [...sub, `suffix:${s.raw}`];
    }
  }
  return null;
}

export function classify(rawToken) {
  const tok = String(rawToken || "").trim();
  if (!tok) return { ok: false, kind: "empty" };
  if (ACRONYM_RE.test(tok)) return { ok: true, kind: "acronym", reason: "acronym" };

  const low = tok.toLowerCase();
  if (hasNonAffix(low)) return { ok: true, kind: "exact", entries: entriesByWord.get(low) };
  if (GRAMMAR_EXTRA.has(low)) return { ok: true, kind: "grammar", reason: "grammar-attested" };

  if (low.includes("-")) {
    const parts = low.split("-");
    if (parts.length >= 2 && parts.every((p) => p && classify(p).ok)) {
      const kind = parts.length === 2 && parts[0] === parts[1] ? "reduplication" : "compound";
      return { ok: true, kind, reason: `${kind}:${parts.join("+")}` };
    }
  }

  const chain = deriveChain(low, 0);
  if (chain) return { ok: true, kind: "derived", reason: chain.join(" + ") };

  return { ok: false, kind: "unknown" };
}

export function stripMarkers(text) {
  return String(text ?? "").replace(/\{\{(.+?)\}\}/g, "$1");
}

export function markerSpans(text) {
  const out = [];
  const re = /\{\{(.+?)\}\}/g;
  let m;
  while ((m = re.exec(String(text ?? ""))) !== null) out.push(m[1]);
  return out;
}

export function tokens(text) {
  const cleaned = stripMarkers(text);
  const re = /\.[A-Z]{2,}\.|[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:-[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g;
  return cleaned.match(re) || [];
}

function glossHasWord(glossLow, q) {
  return glossLow.split(/[^a-z0-9]+/).includes(q);
}

export function searchByEnglish(query, limit = 25) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return [];
  const hits = [];
  for (const entry of allEntries) {
    const gl = entry.gloss.toLowerCase();
    let rank = 99;
    if (gl === q) rank = 0;
    else if (gl.split(/[,;/]/).some((part) => part.trim() === q)) rank = 1;
    else if (glossHasWord(gl, q)) rank = 2;
    else if (gl.includes(q)) rank = 3;
    if (rank < 99) hits.push({ rank, entry });
  }
  hits.sort((a, b) => a.rank - b.rank || a.entry.word.localeCompare(b.entry.word));
  return hits.slice(0, limit).map((h) => h.entry);
}

/* Extract the Baseyu portion of bilingual or Baseyu-only corpus files in resources/baseyu/. */
export function extractCorpusText(relPath) {
  const raw = fs.readFileSync(path.join(root, relPath), "utf8");
  const lines = raw.replace(/\r\n/g, "\n").split("\n");
  if (relPath.endsWith("north-wind-and-the-sun.md")) {
    const idx = lines.findIndex((l) => l.trim() === "Vento Nor i Sole");
    return idx >= 0 ? lines.slice(idx + 1).join("\n") : raw;
  }
  if (relPath.endsWith("schleichers-fable.md")) {
    const idx = lines.findIndex((l) => l.trim() === "Baseyu:");
    return idx >= 0 ? lines.slice(idx + 1).join("\n") : raw;
  }
  if (relPath.endsWith("lords-prayer.md")) {
    const start = lines.findIndex((l) => l.trim() === "Puja de Bogu");
    const end = lines.findIndex((l) => l.trim() === "The Lord's Prayer");
    return lines.slice(start >= 0 ? start + 1 : 0, end >= 0 ? end : lines.length).join("\n");
  }
  return raw;
}

export const REFERENCE_TEXT_FILES = [
  "resources/baseyu/texts/ni-fabula.md",
  "resources/baseyu/texts/fikar.md",
  "resources/baseyu/texts/north-wind-and-the-sun.md",
  "resources/baseyu/texts/schleichers-fable.md",
  "resources/baseyu/texts/lords-prayer.md"
];
