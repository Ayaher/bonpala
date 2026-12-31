/* Shared Globasa lexicon helpers for the repository's Node tools.
   Loads resources/globasa/word-list.csv once and exposes token classification,
   word-class codes, and the Globasa-token helpers used by the validators. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

export function parseCsv(text) {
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

const csv = parseCsv(fs.readFileSync(path.join(root, "resources/globasa/word-list.csv"), "utf8"));
export const words = new Set();
export const prefixes = [];
export const suffixes = [];
export const dictionary = new Map();

for (const row of csv.slice(1)) {
  const entry = String(row[0] || "").trim().toLowerCase();
  if (!entry) continue;
  dictionary.set(entry, {
    category: String(row[1] || "").trim(),
    wordClass: String(row[2] || "").trim(),
    gloss: String(row[3] || "").trim()
  });
  if (entry.startsWith("-")) suffixes.push(entry.slice(1));
  else if (entry.endsWith("-")) prefixes.push(entry.slice(0, -1));
  else words.add(entry);
}
/* Longest affixes first so the most specific split wins. */
prefixes.sort((a, b) => b.length - a.length);
suffixes.sort((a, b) => b.length - a.length);

export const NAMES = new Set([
  "ana", "beni", "bela", "sam", "tim", "nini", "johan", "oliver", "tom", "musa", "lena", "omar"
]);

const memo = new Map();
export function classify(token, depth = 0) {
  if (!token) return null;
  if (NAMES.has(token)) return "name";
  if (words.has(token)) return "root";
  if (depth > 6) return null;
  if (memo.has(token)) return memo.get(token);
  memo.set(token, null);
  if (token.includes("-")) {
    const parts = token.split("-").filter(Boolean);
    if (parts.length > 1 && parts.every((part) => classify(part, depth + 1))) {
      memo.set(token, "compound");
      return "compound";
    }
  }
  for (const prefix of prefixes) {
    if (token.length > prefix.length + 1 && token.startsWith(prefix) && classify(token.slice(prefix.length), depth + 1)) {
      const result = `prefix:${prefix}`;
      memo.set(token, result);
      return result;
    }
  }
  for (const suffix of suffixes) {
    if (token.length > suffix.length + 1 && token.endsWith(suffix) && classify(token.slice(0, -suffix.length), depth + 1)) {
      const result = `suffix:${suffix}`;
      memo.set(token, result);
      return result;
    }
  }
  return null;
}

const GLOBASA_TOKEN = /[a-z]+(?:-[a-z]+)*/g;
export function tokens(text) {
  return String(text || "").replace(/\{\{|\}\}/g, " ").toLowerCase().match(GLOBASA_TOKEN) || [];
}

export function stripMarkers(text) {
  return String(text || "").replace(/\{\{|\}\}/g, " ");
}

export function markerSpans(text) {
  const spans = [];
  const re = /\{\{(.*?)\}\}/g;
  let match;
  while ((match = re.exec(String(text || "")))) spans.push(match[1]);
  return spans;
}

export const ENGLISH_HINTS = new Set(["the", "a", "an", "which", "what", "who", "when", "where", "why", "how",
  "sentence", "means", "mean", "according", "passage", "text", "correct", "answer", "choose", "best",
  "translate", "into", "english", "globasa", "does", "do", "is", "are", "was", "were", "in", "of", "to"]);

export function looksGlobasa(text) {
  const list = tokens(text);
  if (!list.length) return false;
  const known = list.filter((token) => classify(token)).length;
  return known / list.length >= 0.6;
}

/* Word-class codes: "b.oro.jotay" -> ["b", "b.oro", "b.oro.jotay"];
   "d; m" -> ["d", "m"]; "tabel: d" -> ["tabel", "d"]; "su s" -> ["su"]. */
export function classCodes(word) {
  const entry = dictionary.get(String(word || "").toLowerCase());
  if (!entry) return [];
  const codes = new Set();
  for (const part of entry.wordClass.split(";")) {
    const trimmed = part.trim().toLowerCase();
    if (!trimmed) continue;
    if (trimmed.startsWith("tabel:")) {
      codes.add("tabel");
      for (const sub of trimmed.slice(6).trim().split(/[\s,.]+/)) if (sub) codes.add(sub);
    } else if (trimmed.startsWith("su")) {
      codes.add("su");
    } else if (trimmed.startsWith("pn")) {
      codes.add("pn");
    } else {
      const bits = trimmed.split(".");
      for (let i = 1; i <= bits.length; i += 1) codes.add(bits.slice(0, i).join("."));
    }
  }
  return [...codes];
}

export function isNoun(word) {
  const codes = classCodes(word);
  return codes.some((code) => code === "b" || code.startsWith("b."));
}

export function isNumeral(word) {
  return classCodes(word).includes("num");
}

export function isAdjectiveOrAdverb(word) {
  return classCodes(word).includes("t");
}

export function isAdverb(word) {
  return classCodes(word).includes("m");
}

export function isDeterminer(word) {
  return classCodes(word).includes("d");
}

export function isPreposition(word) {
  return classCodes(word).includes("p");
}

export function isConjunction(word) {
  return classCodes(word).includes("l");
}

export function isPronoun(word) {
  return classCodes(word).includes("pn") || classCodes(word).includes("su");
}

export function glossOf(word) {
  const entry = dictionary.get(String(word || "").toLowerCase());
  return entry ? entry.gloss : "";
}

/* ------------------------------------------------ POS & morphology inference */

/* Upstream word-list.csv nouns mistagged as determiner ("d"). */
export const CSV_DETERMINER_TYPOS = new Set([
  "duacalundao",
  "dunyaesfer",
  "ergodahun",
  "estoixara",
  "gongawtahta",
  "kolorpensil",
  "trafikolumin"
]);

/* Upstream word-list.csv meal compounds mistagged as noun-only `b` (cf. sobayam, axamyam, lefeyam, xafeyam = b.oj). */
export const CSV_VERB_OVERRIDES = new Set(["midiyam"]);

export const TENSE_MOOD_PARTICLES = new Set([
  "nun", "le", "xa", "jale", "jaxa", "ger", "am", "na", "u"
]);

export const CORE_DETERMINERS = new Set([
  "hin", "den", "ban", "moy", "nil", "alo", "ke", "sama", "moyun", "moydua", "solun",
  "bannumer", "hinnumer", "dennumer", "kenumer", "moynumer", "nilnumer", "alonumer", "samanumer", "daydennumer",
  "nilkwanti"
]);

export const POSSESSIVE_ADJS = new Set([
  "misu", "yusu", "tesu", "tosu", "imisu", "uyusu", "etesu", "otosu", "sesu", "dasu", "rensu",
  "hinsu", "densu", "bansu", "moysu", "nilsu", "alosu", "samasu", "kesu"
]);

export const PRONOUNS = new Set([
  "mi", "yu", "te", "to", "imi", "uyu", "ete", "oto", "da", "se", "ren",
  "mante", "femte", "manete", "femete",
  "hinte", "hinto", "hinete", "hinoto",
  "dente", "dento", "denete", "denoto",
  "bante", "banto", "banete", "banoto",
  "moyte", "moyto", "moyete", "moyoto",
  "nilte", "nilto", "nilete", "niloto",
  "alote", "aloto", "aloete", "alooto",
  "samate", "samato", "samaete", "samaoto",
  "kete", "keto", "keete", "keoto"
]);

export const AUXILIARY_VERBS = new Set(["abil", "musi", "ingay", "nenabil"]);

export const COPULA_VERBS = new Set([
  "sen", "sencu", "okocu", "kwasisen", "orecu", "nasacu", "pifucu", "xetocu", "hisicu", "ganjoncu", "xorsen"
]);

export const FOCUS_ADVERBS = new Set([
  "no", "si", "sol", "pia", "hata", "haji", "uje", "dupul", "sipul", "noro", "oro"
]);

export const DEGREE_ADVERBS = new Set([
  "daymo", "godomo", "daydaymo", "maxmo", "minmo", "daymaxmo", "dayminmo",
  "maxim", "minim", "maximummo",
  "multimo", "xosumo", "lilmo", "kufimo", "totalmo", "denmo", "hinmo", "kemo",
  "banmo", "moymo", "nilmo", "alomo", "samamo", "daydenmo", "relativomo"
]);

export const QUESTION_WORDS = new Set([
  "kete", "keto", "keete", "keoto", "keloka", "kewatu", "keseba", "kemaner",
  "kepul", "kekwanti", "kenumer", "kesu", "kemo", "ke"
]);

export const STRICT_PREPOSITIONS = new Set([
  "in", "cel", "tas", "of", "ton", "yon", "per", "bax", "dur", "tem", "fal", "wal",
  "anti", "pas", "ex", "de", "kos", "por", "pro", "intre", "supra", "infra", "tras",
  "wey", "hoy", "finfe", "xorfe", "lefe", "xafe", "fe", "fol", "har", "cis", "el",
  "maxus", "minus", "nenhar", "nenton", "nenyon", "offol", "posfol", "ultra",
  "awfe", "awof", "jalefe", "jaxafe", "xorlefe"
]);

export const PREPOSITIONAL_VERBS = new Set([
  "inya", "exya", "leya", "xaya", "perya", "baxya", "supraya", "infraya",
  "nerya", "teliya", "fronta", "ruke", "midiya", "comen", "kapi", "peda", "byen"
]);

const QUANTIFIER_WORDS = new Set([
  "multi", "xosu", "plu", "total", "max", "min", "maxori", "minori"
]);

const SUFFIX_CLASS_MAP = new Map([
  ["mo", ["m"]],
  ["bon", ["t"]],
  ["bur", ["t"]],
  ["day", ["t"]],
  ["do", ["t"]],
  ["fil", ["t"]],
  ["kal", ["t"]],
  ["li", ["t"]],
  ["lil", ["t"]],
  ["ne", ["t"]],
  ["ple", ["t"]],
  ["pul", ["t"]],
  ["sim", ["t"]],
  ["yum", ["t"]],
  ["su", ["su s"]],
  ["gi", ["b", "b.oj"]],
  ["pel", ["b", "b.oj"]],
  ["cu", ["b", "b.nenoj"]],
  ["sa", ["b", "b.nenoj"]],
  ["bol", ["b"]],
  ["din", ["b"]],
  ["dom", ["b"]],
  ["fon", ["b"]],
  ["gon", ["b"]],
  ["ismo", ["b"]],
  ["ista", ["b"]],
  ["je", ["b"]],
  ["kef", ["b"]],
  ["mon", ["b"]],
  ["tim", ["b"]],
  ["tul", ["b"]],
  ["xey", ["b"]],
  ["ya", ["b"]],
  ["yen", ["b"]]
]);

function rawClassCodesOf(entry) {
  if (!entry || !entry.wordClass) return [];
  const rawCodes = [];
  for (const part of entry.wordClass.split(";")) {
    const trimmed = part.trim().toLowerCase();
    if (!trimmed) continue;
    if (trimmed.startsWith("tabel:")) {
      for (const sub of trimmed.slice(6).trim().split(/[\s,]+/)) {
        if (sub) rawCodes.push(sub);
      }
    } else {
      rawCodes.push(trimmed);
    }
  }
  return rawCodes;
}

function rolesFromCodes(rawCodes, lower) {
  const roles = new Set();
  for (const code of rawCodes) {
    if (code === "b" || code === "b xfik" || code === "n") {
      roles.add("noun");
    } else if (code === "b.oj" || code === "b.oj.ru" || code === "b.oj xfik") {
      roles.add("noun");
      roles.add("verb");
      roles.add("v_tr");
    } else if (code === "b.nenoj" || code === "b.nenoj xfik" || code === "b.nenoj.p") {
      roles.add("noun");
      roles.add("verb");
      roles.add("v_intr");
    } else if (code === "b.oro" || code.startsWith("b.oro.")) {
      roles.add("noun");
      roles.add("verb");
      roles.add("v_tr");
      roles.add("v_intr");
      roles.add("v_ambi");
    } else if (code === "b.lin" || code === "b.lin.oj") {
      roles.add("noun");
      roles.add("verb");
      roles.add("v_cop");
      if (code === "b.lin.oj") roles.add("v_tr");
    } else if (code === "f.lin") {
      roles.add("verb");
      roles.add("v_cop");
    } else if (code === "f.sah") {
      roles.add("verb");
      roles.add("v_aux");
    } else if (code === "t" || code === "t xfik") {
      roles.add("adj");
      roles.add("adv");
    } else if (code === "m" || code === "m xfik") {
      roles.add("adv");
    } else if (code === "su n") {
      roles.add("noun");
      roles.add("proper");
    } else if (code === "su t") {
      roles.add("adj");
      roles.add("adv");
      roles.add("proper");
    } else if (code === "su s") {
      roles.add("poss");
    } else if (code === "pn" || code === "su pn") {
      roles.add("pron");
      roles.add("noun");
    } else if (code === "num") {
      roles.add("num");
      roles.add("quant");
    } else if (code === "p") {
      roles.add("prep");
    } else if (code === "l") {
      roles.add("conj");
    } else if (code === "par") {
      roles.add("par");
    } else if (code === "il") {
      roles.add("interj");
    } else if (code === "d") {
      if (CORE_DETERMINERS.has(lower)) roles.add("det");
    }
  }
  if (PREPOSITIONAL_VERBS.has(lower)) roles.add("verb");
  if (CORE_DETERMINERS.has(lower)) roles.add("det");
  if (POSSESSIVE_ADJS.has(lower)) roles.add("poss");
  if (PRONOUNS.has(lower)) {
    roles.add("pron");
    roles.add("noun");
  }
  if (QUANTIFIER_WORDS.has(lower)) roles.add("quant");
  if (AUXILIARY_VERBS.has(lower)) {
    roles.add("verb");
    roles.add("v_aux");
  }
  if (COPULA_VERBS.has(lower)) {
    roles.add("verb");
    roles.add("v_cop");
  }
  if (TENSE_MOOD_PARTICLES.has(lower)) roles.add("par");
  if (FOCUS_ADVERBS.has(lower) || DEGREE_ADVERBS.has(lower)) roles.add("adv");
  if (STRICT_PREPOSITIONS.has(lower)) roles.add("prep");
  return roles;
}

const inferMemo = new Map();

function inferLowerInfo(lower, depth = 0) {
  if (!lower || depth > 6) return null;
  if (inferMemo.has(lower)) return inferMemo.get(lower);

  // Guard recursion cycles
  inferMemo.set(lower, null);

  let result = null;

  // 1. Exact dictionary lookup (with upstream typo override)
  if (dictionary.has(lower)) {
    const entry = dictionary.get(lower);
    const rawCodes = CSV_DETERMINER_TYPOS.has(lower)
      ? ["b"]
      : CSV_VERB_OVERRIDES.has(lower)
        ? ["b.oj"]
        : rawClassCodesOf(entry);
    const roles = rolesFromCodes(rawCodes, lower);
    const passive = lower.startsWith("be") && lower.length > 3 && entry.category === "derived" && entry.gloss.includes("passive");
    let durative = lower.startsWith("du") && lower.length > 3 && dictionary.has(lower.slice(2)) && entry.category === "derived" && rawCodes.some((c) => c.startsWith("b"));
    // Derived du- gerund entries (e.g., dudoxo, dudanse, duergo) are tagged `b` in word-list.csv,
    // but also serve as durative/habitual verbs per Grammar Ch. 7.
    if (lower.startsWith("du") && lower.length > 3 && entry.category === "derived" && dictionary.has(lower.slice(2))) {
      const stemCodes = rawClassCodesOf(dictionary.get(lower.slice(2)));
      const stemRoles = rolesFromCodes(stemCodes, lower.slice(2));
      if (stemRoles.has("verb")) {
        roles.add("verb");
        durative = true;
      }
    }
    result = {
      lower,
      known: true,
      kind: "root",
      codes: rawCodes,
      roles,
      passive: false,
      durative: false,
      baseToken: null,
      baseInfo: null
    };
    if (passive) result.passive = true;
    if (durative) result.durative = true;
  } else if (NAMES.has(lower)) {
    result = {
      lower,
      known: true,
      kind: "name",
      codes: ["su n"],
      roles: new Set(["noun", "proper"]),
      passive: false,
      durative: false,
      baseToken: null,
      baseInfo: null
    };
  } else if (lower.includes("-")) {
    // 2. Hyphenated compound: inherit class/roles from rightmost part if all parts resolve
    const parts = lower.split("-").filter(Boolean);
    if (parts.length > 1) {
      const partInfos = parts.map((p) => inferLowerInfo(p, depth + 1));
      if (partInfos.every((info) => info && info.known)) {
        const right = partInfos[partInfos.length - 1];
        result = {
          lower,
          known: true,
          kind: "compound",
          codes: [...right.codes],
          roles: new Set(right.roles),
          passive: partInfos[0].passive || false,
          durative: partInfos[0].durative || false,
          baseToken: right.lower,
          baseInfo: right
        };
      }
    }
  }

  // 3. Suffix derivation (longest first)
  if (!result) {
    for (const suffix of suffixes) {
      if (lower.length > suffix.length + 1 && lower.endsWith(suffix)) {
        const base = lower.slice(0, -suffix.length);
        const baseInfo = inferLowerInfo(base, depth + 1);
        if (baseInfo && baseInfo.known) {
          const rawCodes = SUFFIX_CLASS_MAP.get(suffix) ? [...SUFFIX_CLASS_MAP.get(suffix)] : [...baseInfo.codes];
          const roles = rolesFromCodes(rawCodes, lower);
          if (suffix === "ya" && (baseInfo.roles.has("prep") || STRICT_PREPOSITIONS.has(base))) {
            roles.add("verb");
          }
          result = {
            lower,
            known: true,
            kind: `suffix:${suffix}`,
            codes: rawCodes,
            roles,
            passive: baseInfo.passive,
            durative: baseInfo.durative,
            baseToken: base,
            baseInfo
          };
          break;
        }
      }
    }
  }

  // 4. Prefix derivation (longest first)
  if (!result) {
    for (const prefix of prefixes) {
      if (lower.length > prefix.length + 1 && lower.startsWith(prefix)) {
        const base = lower.slice(prefix.length);
        const baseInfo = inferLowerInfo(base, depth + 1);
        if (baseInfo && baseInfo.known) {
          const roles = new Set(baseInfo.roles);
          const codes = [...baseInfo.codes];
          let passive = baseInfo.passive;
          let durative = baseInfo.durative;
          if (prefix === "be") {
            passive = true;
            if (baseInfo.roles.has("verb")) roles.add("verb");
          } else if (prefix === "du") {
            durative = true;
            roles.add("noun");
            roles.add("verb");
          } else if (prefix === "se") {
            roles.add("noun");
            roles.add("verb");
          }
          result = {
            lower,
            known: true,
            kind: `prefix:${prefix}`,
            codes,
            roles,
            passive,
            durative,
            baseToken: base,
            baseInfo
          };
          break;
        }
      }
    }
  }

  // 5. Unhyphenated fused compound fallback (POS inference only; does NOT alter classify())
  if (!result && lower.length >= 6) {
    let best = null;
    for (let split = 3; split <= lower.length - 3; split += 1) {
      const left = lower.slice(0, split);
      const right = lower.slice(split);
      const rightDict = dictionary.has(right);
      if (!rightDict) continue;
      const leftDict = dictionary.has(left);
      const leftOk = leftDict || Boolean(classify(left));
      if (!leftOk) continue;
      const score = (leftDict ? 100 : 0) + right.length;
      if (!best || score > best.score) {
        best = { left, right, score };
      }
    }
    if (best) {
      const rightInfo = inferLowerInfo(best.right, depth + 1);
      if (rightInfo && rightInfo.known) {
        result = {
          lower,
          known: true,
          kind: "compound-fused",
          codes: [...rightInfo.codes],
          roles: new Set(rightInfo.roles),
          passive: false,
          durative: false,
          baseToken: best.right,
          baseInfo: rightInfo
        };
      }
    }
  }

  inferMemo.set(lower, result);
  return result;
}

const rawInferMemo = new Map();

export function inferWordInfo(rawToken) {
  const raw = String(rawToken || "");
  if (rawInferMemo.has(raw)) return rawInferMemo.get(raw);
  const lower = raw.toLowerCase();
  const capitalized = /^[A-Z]/.test(raw);
  const base = inferLowerInfo(lower, 0);

  let info;
  if (base && base.known) {
    info = {
      raw,
      lower,
      capitalized,
      known: true,
      kind: base.kind,
      codes: [...base.codes],
      roles: new Set(base.roles),
      passive: Boolean(base.passive),
      durative: Boolean(base.durative),
      baseToken: base.baseToken,
      baseInfo: base.baseInfo
    };
  } else if (capitalized) {
    info = {
      raw,
      lower,
      capitalized,
      known: false,
      kind: "proper-guess",
      codes: ["su n"],
      roles: new Set(["noun", "proper"]),
      passive: false,
      durative: false,
      baseToken: null,
      baseInfo: null
    };
  } else {
    info = {
      raw,
      lower,
      capitalized,
      known: false,
      kind: null,
      codes: [],
      roles: new Set(),
      passive: false,
      durative: false,
      baseToken: null,
      baseInfo: null
    };
  }
  rawInferMemo.set(raw, info);
  return info;
}
