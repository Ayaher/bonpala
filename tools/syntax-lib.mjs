/* Pure Globasa syntax validation engine for Node tools and LLM authoring workflows.
   Calibrated against official Complete Globasa Grammar (Ch. 7–9, 13), author notes
   (including 150 Canonical Sentences), and the official Doxo corpus (resources/doxo/). */
import {
  dictionary,
  inferWordInfo,
  TENSE_MOOD_PARTICLES,
  CORE_DETERMINERS,
  POSSESSIVE_ADJS,
  PRONOUNS,
  AUXILIARY_VERBS,
  COPULA_VERBS,
  FOCUS_ADVERBS,
  DEGREE_ADVERBS,
  QUESTION_WORDS,
  STRICT_PREPOSITIONS
} from "./lexicon-lib.mjs";

/* ------------------------------------------------------------------ rules */

export const RULES = [
  {
    id: "vp-detached-affix",
    severity: "S1",
    category: "vp",
    description: "Detached prefix particle 'be' or 'du' (must attach directly to the verb: be-V, du-V).",
    source: "Grammar Ch. 7 (Verb Forms)"
  },
  {
    id: "vp-no-before-tense",
    severity: "S1",
    category: "vp",
    description: "Negation 'no' placed before a tense/mood marker (must follow: le no, xa no, ger no, am no).",
    source: "Grammar Ch. 8 (Verb Phrases)"
  },
  {
    id: "vp-invalid-tense-stack",
    severity: "S1",
    category: "vp",
    description: "Invalid combination or stacking of tense/mood particles (e.g., am/na/jale/jaxa/u stacked, ger+xa, 3+ markers).",
    source: "Grammar Ch. 7 (Verb Forms)"
  },
  {
    id: "vp-missing-verb-after-marker",
    severity: "S1",
    category: "vp",
    description: "Tense/mood marker (le, xa, jale, jaxa, ger, am, na, u) without a following verb (e.g., missing copula 'sen').",
    source: "Grammar Ch. 7 & Ch. 9 (Copula)"
  },
  {
    id: "vp-modal-missing-na",
    severity: "S1",
    category: "vp",
    description: "Auxiliary/modal verb (abil, musi, ingay, nenabil) directly followed by a verb without infinitive 'na'.",
    source: "Grammar Ch. 9 (Infinitive Verb Phrases)"
  },
  {
    id: "vp-passive-intransitive",
    severity: "S1",
    category: "vp",
    description: "Passive prefix 'be-' attached to a strictly intransitive verb or non-verb without a causative suffix.",
    source: "Grammar Ch. 7 (Passive Voice)"
  },
  {
    id: "vp-passive-agent-fal",
    severity: "S2",
    category: "vp",
    description: "Finite passive 'be-' verb followed by 'fal' agent phrase (Globasa takes the agent as a direct object).",
    source: "Grammar Ch. 7 (Passive Voice)"
  },
  {
    id: "np-dangling-determiner",
    severity: "S1",
    category: "np",
    description: "Core determiner (hin, den, ban, moy, nil, alo, ke, sama, etc.) not followed by a noun phrase or pronoun.",
    source: "Grammar Ch. 8 (Noun Phrases)"
  },
  {
    id: "np-dangling-possessive",
    severity: "S1",
    category: "np",
    description: "Possessive adjective (misu, yusu, tesu, etc.) not followed by a noun phrase or pronoun (te/to/ete/oto).",
    source: "Grammar Ch. 8 (Noun Phrases)"
  },
  {
    id: "np-specifier-order",
    severity: "S1",
    category: "np",
    description: "Misordered noun-phrase specifier/modifier (e.g., quantifier/degree adverb before demonstrative or possessive, or daymo/godomo before bare noun).",
    source: "Grammar Ch. 8 (Noun Phrases)"
  },
  {
    id: "np-comparative-confusion",
    severity: "S1",
    category: "np",
    description: "Confusion between maxmo/minmo (for adj/adv/verbs) and max/min (for nouns/pronouns).",
    source: "Grammar Ch. 3 & Ch. 8 (Comparatives)"
  },
  {
    id: "clause-hu-missing-resumptive",
    severity: "S1",
    category: "clause",
    description: "Relative clause introduced by 'hu' lacks a resumptive element (da, dasu, denloka, denwatu, denmaner, denseba, etc.).",
    source: "Grammar Ch. 8 (Relative Clauses)"
  },
  {
    id: "clause-ku-missing-reported-question",
    severity: "S1",
    category: "clause",
    description: "Indirect/reported content question (ke* word after reporting verb) missing interrogative marker 'ku'.",
    source: "Grammar Ch. 3 & 150 Canonical Sentences #2, #91, #100"
  },
  {
    id: "clause-ki-for-indirect-question",
    severity: "S1",
    category: "clause",
    description: "Conjunction 'ki' used instead of 'ku' to introduce an indirect/reported content question.",
    source: "Grammar Ch. 3 & 150 Canonical Sentences #91, #100"
  },
  {
    id: "clause-kam-misplaced",
    severity: "S2",
    category: "clause",
    description: "Yes/no question particle 'kam' appears mid-clause outside 'ku kam', 'kama ... kam', or a clause-initial position.",
    source: "Grammar Ch. 9 (Yes/No Questions)"
  },
  {
    id: "clause-preposition-dangling",
    severity: "S1",
    category: "clause",
    description: "Preposition stranded before punctuation, clause conjunction, or end of sentence.",
    source: "Grammar Ch. 8 (Prepositional Phrases)"
  },
  {
    id: "clause-el-in-svo",
    severity: "S1",
    category: "clause",
    description: "Direct object marker 'el' used in post-verbal SVO position (reserved for SOV/OSV word order).",
    source: "Grammar Ch. 9 (Direct Object Marker)"
  },
  {
    id: "clause-missing-copula-ke",
    severity: "S2",
    category: "clause",
    description: "Question with keloka/kewatu/kepul has no verb or copula ('sen').",
    source: "Grammar Ch. 9 (Copula)"
  },
  {
    id: "clause-unbalanced-delimiters",
    severity: "S1",
    category: "punctuation",
    description: "Unbalanced parentheses or quotation marks.",
    source: "General orthography"
  },
  {
    id: "lexical-duplicate-word",
    severity: "S1",
    category: "lexical-order",
    description: "Immediate accidental repetition of the same word (excludes compound tenses and emphatic reduplication).",
    source: "Editorial hygiene"
  },
  {
    id: "lexical-unknown-token",
    severity: "S2",
    category: "lexicon",
    description: "Token not recognized in resources/word-list.csv (only when checkLexicon is enabled).",
    source: "resources/word-list.csv"
  }
];

export const RULE_MAP = new Map(RULES.map((r) => [r.id, r]));

/* ----------------------------------------------------------- closed sets */

const CLAUSE_CONJUNCTIONS = new Set([
  "ki", "hu", "feki", "koski", "celki", "mas", "ji", "or", "nor",
  "eger", "durki", "folki", "leki", "xaki", "ku", "kam", "kama",
  "finfe", "finki", "temki", "walki", "xorki", "xorfe", "jalefe",
  "jaxafe", "xorlefe", "harki", "iji"
]);

const SUBORD_CONJUNCTIONS_BEFORE_HU = new Set([
  "denloka", "denwatu", "denmaner", "denseba", "denkwanti", "dennumer",
  "moyloka", "moywatu", "moymaner", "moyseba",
  "aloloka", "alowatu", "alomaner",
  "hinloka", "hinwatu", "hinmaner",
  "samaloka", "samawatu", "samamaner",
  "banloka", "banwatu", "banmaner",
  "nilloka", "nilwatu", "nilmaner"
]);

const RESUMPTIVE_WORDS = new Set([
  "da", "dasu", "denloka", "denwatu", "denmaner", "denseba", "denkwanti", "dennumer"
]);

const VOCATIVE_PRONOUNS = new Set(["yu", "uyu", "mi", "imi"]);

const REPORTING_VERBS = new Set([
  "jixi", "swal", "jawabu", "pala", "loga", "aham", "memori", "wanji",
  "rukone", "ewreka", "xerca", "karar", "jixigi", "sati"
]);

const INTERROGATIVE_CORRELATIVES = new Set([
  "kete", "keto", "keete", "keoto", "keloka", "kewatu", "keseba",
  "kemaner", "kepul", "kekwanti", "kenumer", "kesu", "kemo"
]);

const INTERROGATIVE_COPULA_WORDS = new Set(["keloka", "kewatu", "kepul"]);

const DEMO_INTERROGATIVE_DETS = new Set(["hin", "den", "ke"]);

const PURE_DEGREE_ADVS = new Set(["daymo", "godomo", "daydaymo"]);

const ALLOWED_DUPLICATES = new Set([
  "le", "xa", "nun", "daymo", "multi", "day", "lil", "teli", "ner", "lao", "xosu", "bardi", "termo", "gao", "bon", "bur", "velosi", "hanman", "ha"
]);

const ALLOWED_TENSE_STACKS = new Set([
  "nun nun", "nun le", "nun xa",
  "le nun", "le le", "le xa", "le jaxa",
  "xa nun", "xa le", "xa xa",
  "ger le"
]);

const INFINITIVE_PREPS = new Set(["fe", "dur", "cel", "yon", "por", "wal", "lefe", "xafe", "finfe", "xorfe"]);

const MULTI_WORD_EXPRESSIONS = [
  "ner le", "ner xa",
  "fe tayti fe", "fe inya de", "fe exya de", "fe kapi de", "fe peda de",
  "fe fronta de", "fe ruke de", "fe comen de", "fe midiya de", "fe byen de",
  "fe muka de", "fe oko de", "fe kaso fe", "fe kaso de", "fe hataya fe",
  "fe hataya ki", "fe basi fe", "fe folo ki", "fe folo fe", "fe kompara ki",
  "fe kompara fe", "fe kolyo ki", "fe xarti ki", "fe kosa ki", "fe kosa fe",
  "fe rol fe", "fe tema fe", "fe inkludi fe", "fe exkludi fe", "fe okur fe",
  "fe offolo fe", "fe oposya de", "fe tayti ki",
  "ki fe folo", "ki kos to",
  "cel in", "cel ex", "cel per", "cel bax", "cel super", "cel infer", "cel fronta", "cel ruke",
  "ner fe", "ner of", "teli fe", "teli of",
  "denloka hu", "denwatu hu", "denmaner hu", "denseba hu", "denkwanti hu", "dennumer hu",
  "moyloka hu", "moywatu hu",
  "hu denloka", "hu denwatu", "hu denmaner", "hu denseba",
  "hu in da", "hu fe da", "hu yon da", "hu per da", "hu bax da", "hu of da",
  "hu cel da", "hu tas da", "hu ton da", "hu kos da", "hu tem da",
  "hu da", "hu dasu",
  "ku kam", "eger no", "eger si", "minus eger",
  "no haji", "no uje", "no hata",
  "lefe na", "xafe na", "dur na", "fe na", "cel na", "yon na", "por na", "wal na",
  "finfe ki", "xorfe ki", "lefe ki", "xafe ki", "fori lefe ki", "fori xafe ki",
  "jalefe ki", "jaxafe ki", "ner lefe ki", "ner xafe ki", "teli lefe ki", "teli xafe ki",
  "xorlefe ki",
  "fe inya", "fe exya", "fe kapi", "fe peda", "fe fronta", "fe ruke", "fe comen", "fe midiya", "fe byen",
  "fe nunya", "fe xaya", "fe leya", "fe fini", "fe xoru", "fe folo", "fe lutuf",
  "fe asif", "fe xanse", "fe bonxanse", "fe real", "fe totalya", "fe espesyalya", "fe cuyoya",
  "fe soba", "fe axam", "fe noce", "fe midi", "fe unyum", "fe xali", "fe alo kaso", "fe kaso", "fe tayti",
  "alopul kom", "denpul kom", "sama kom", "sim kom",
  "maxim multi", "maxim xosu", "daymo maxmo", "daymo minmo", "daymo multi", "denmo multi",
  "daydenmo multi", "multimo maxmo", "multimo minmo"
].map((phrase) => phrase.split(" "));

MULTI_WORD_EXPRESSIONS.sort((a, b) => b.length - a.length);

const SENTENCE_ADVERBS = new Set([
  "no", "si", "sol", "pia", "hata", "haji", "uje", "dupul", "sipul", "noro", "oro",
  "pimpan", "fori", "velosi", "hanman", "sabar", "real", "rili", "ible", "solo", "kweho",
  "nilwatu", "moywatu", "hinwatu", "denwatu", "alowatu", "samawatu", "banwatu",
  "hinmaner", "denmaner", "alomaner", "samamaner", "banmaner", "nilmaner",
  "hinloka", "denloka", "aloloka", "samaloka", "banloka", "nilloka",
  "moyloka", "nadir", "jaldi", "dyer", "nerxali", "kostante", "unyum", "xali", "leli",
  "hatali", "tragedipul", "xansebon", "nundin", "jaledin", "jaxadin", "lilli", "totalmo",
  "perfetomo", "preciso", "tange", "abrupto", "abruto", "foripul", "bardi"
]);

const MODAL_COMPLEMENT_EXCLUDED = new Set([
  "ki", "hu", "feki", "koski", "celki", "mas", "ji", "or", "nor", "na", "tas", "cel", "in", "fe", "of", "ton", "yon", "per", "bax", "tem", "dur", "kom"
]);

/* ----------------------------------------------------- markdown / cleanup */

export function cleanDoxoMarkdown(markdownText) {
  let text = String(markdownText || "");
  // Strip YAML frontmatter
  text = text.replace(/^---[\s\S]*?---\s*/, "");
  // Strip Grav footer + CC0 + Navigation
  const footerIdx = text.search(/^\s*\[🔗\s*Globasa\]/m);
  if (footerIdx !== -1) text = text.slice(0, footerIdx);
  const navIdx = text.search(/^##\s+Navigation\b/m);
  if (navIdx !== -1) text = text.slice(0, navIdx);

  const lines = text.split(/\r?\n/).filter((line) => {
    const trimmed = line.trim();
    if (!trimmed) return false;
    if (/^#{1,6}\s/.test(trimmed)) return false;
    if (/^\[[^\]]*\]\([^)]*\)/.test(trimmed) && trimmed.startsWith("[](#)")) return false;
    if (/^(\\\*){3,}$/.test(trimmed) || /^\*{3,}$/.test(trimmed) || /^---+$/.test(trimmed)) return false;
    if (/^(Basa-taytido|Eskrido|Tradukado|Fotografi|Fota)\s+fal\b/i.test(trimmed) && trimmed.length < 140) return false;
    if (/^Amen\.?$/i.test(trimmed)) return false;
    return true;
  });

  return lines
    .map((line) => line.replace(/^\s*[-*]\s+/, "").replace(/^\s*\(\d+\)\s*/, ""))
    .join("\n")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/\\([*_\[\]()])/g, "$1");
}

export function extractCanonicalSentences(markdownText) {
  const lines = String(markdownText || "").split(/\r?\n/);
  const extracted = [];
  for (const raw of lines) {
    const line = raw.trim();
    if (!line.includes("**")) continue;
    if (/^Nota:/i.test(line)) continue;
    const stripped = line.replace(/^\[.*?\]\s*/, "");
    if (/^(\*\*|_\*\*)(.+)/.test(stripped)) {
      let clean = stripped
        .replace(/\[[^\]]*\]/g, "")
        .replace(/\*\*_/g, "")
        .replace(/_\*\*/g, "")
        .replace(/\*\*/g, "")
        .replace(/_/g, "")
        .replace(/\((?:Fe|fe|bon|am|le|nun|xa|sol|denpul|man)\)\s*/g, "")
        .replace(/\bcel\s+"[^"]+"/g, "cel word")
        .replace(/\s*\(or:\s*([^)]+)\)/gi, " / $1")
        .trim();
      const parts = clean.split(/\s+\/\s+|\s+\bor\b\s+(?=[A-Z])/);
      for (const p of parts) {
        const s = p.trim();
        if (s && s.length > 2) extracted.push(s);
      }
    }
  }
  return extracted;
}

/* ------------------------------------------------- sentence & tokenization */

export function stripGlobasaMarkers(text) {
  return String(text || "").replace(/\{\{(.*?)\}\}/g, "$1");
}

export function splitSentences(text) {
  const input = String(text || "");
  const sentences = [];
  const lines = input.split(/\r?\n/);
  let offset = 0;

  for (let li = 0; li < lines.length; li += 1) {
    const line = lines[li];
    const lineStart = offset;
    offset += line.length + 1;
    if (!line.trim()) continue;

    // Split line into sentences on terminal punctuation followed by whitespace + start of next sentence.
    let start = 0;
    let inQuote = false;
    let quoteChar = null;
    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i];
      if (ch === "“") { inQuote = true; quoteChar = "”"; }
      else if (ch === "”" && quoteChar === "”") { inQuote = false; quoteChar = null; }
      else if (ch === '"') {
        if (!inQuote) { inQuote = true; quoteChar = '"'; }
        else if (quoteChar === '"') { inQuote = false; quoteChar = null; }
      }

      if (ch === "." || ch === "!" || ch === "?") {
        // Handle trailing closing quote/paren attached to punctuation: '." '
        let end = i + 1;
        while (end < line.length && (line[end] === '"' || line[end] === "”" || line[end] === "'" || line[end] === ")")) {
          if (line[end] === '"' && quoteChar === '"') { inQuote = false; quoteChar = null; }
          if (line[end] === "”" && quoteChar === "”") { inQuote = false; quoteChar = null; }
          end += 1;
        }
        // Avoid splitting on single-letter abbreviations or decimal numbers like 3.14 or S.
        const prevWord = line.slice(Math.max(0, i - 3), i);
        const isNumberDot = ch === "." && i > 0 && /\d/.test(line[i - 1]) && i + 1 < line.length && /\d/.test(line[i + 1]);
        const isEllipsis = ch === "." && (line[i + 1] === "." || line[i - 1] === ".");
        if (isNumberDot || isEllipsis) continue;
        if (ch === "." && /(?:^|\s)[A-Z]$/.test(prevWord) && end < line.length && /\s/.test(line[end])) continue;

        const nextNonSpace = line.slice(end).search(/\S/);
        if (nextNonSpace === -1) {
          // End of line
          const slice = line.slice(start, end).trim();
          if (slice) sentences.push({ text: slice, start: lineStart + start, end: lineStart + end });
          start = line.length;
          break;
        }
        const nextChar = line[end + nextNonSpace];
        // Only split inside quotes if the sentence clearly ends a quote or starts a capitalized new sentence
        const splitHere = !inQuote || (end > i + 1) || /^[A-Z“"‘]/.test(nextChar);
        if (/\s/.test(line[end]) && splitHere) {
          // Don't split immediately after a quote-introducing speech verb punctuation like: 'He asked: "What?" He left.' -> okay to split after ?
          const slice = line.slice(start, end).trim();
          if (slice) sentences.push({ text: slice, start: lineStart + start, end: lineStart + end });
          start = end + nextNonSpace;
          i = start - 1;
        }
      }
    }
    if (start < line.length) {
      const slice = line.slice(start).trim();
      if (slice) sentences.push({ text: slice, start: lineStart + start, end: lineStart + line.length });
    }
  }
  return sentences;
}

const TOKEN_RE = /([A-Za-z]+(?:-[A-Za-z]+)*)|(\d+(?:[.,]\d+)?)|([.,;:!?()[\]{}"“”'‘’—–…]+)/g;

export function tokenizeSentence(sentenceText) {
  const text = String(sentenceText || "");
  const tokens = [];
  let match;
  TOKEN_RE.lastIndex = 0;
  while ((match = TOKEN_RE.exec(text)) !== null) {
    const start = match.index;
    const end = start + match[0].length;
    if (match[1]) {
      const raw = match[1];
      const lower = raw.toLowerCase();
      tokens.push({
        type: "word",
        raw,
        lower,
        start,
        end,
        info: inferWordInfo(raw),
        mwe: null,
        mweStart: false,
        mweEnd: false
      });
    } else if (match[2]) {
      tokens.push({
        type: "number",
        raw: match[2],
        lower: match[2],
        start,
        end,
        info: {
          raw: match[2],
          lower: match[2],
          capitalized: false,
          known: true,
          kind: "number",
          codes: ["num"],
          roles: new Set(["num", "quant"]),
          passive: false,
          durative: false,
          baseToken: null,
          baseInfo: null
        },
        mwe: null,
        mweStart: false,
        mweEnd: false
      });
    } else {
      const punct = match[3];
      for (let pi = 0; pi < punct.length; pi += 1) {
        tokens.push({
          type: "punct",
          raw: punct[pi],
          lower: punct[pi],
          start: start + pi,
          end: start + pi + 1,
          info: null,
          mwe: null,
          mweStart: false,
          mweEnd: false
        });
      }
    }
  }

  // Mark multi-word expressions (longest match first, no overlapping)
  const wordIndices = [];
  for (let i = 0; i < tokens.length; i += 1) {
    if (tokens[i].type === "word") wordIndices.push(i);
  }
  const used = new Set();
  for (let wi = 0; wi < wordIndices.length; wi += 1) {
    if (used.has(wi)) continue;
    for (const phrase of MULTI_WORD_EXPRESSIONS) {
      if (wi + phrase.length > wordIndices.length) continue;
      let ok = true;
      for (let k = 0; k < phrase.length; k += 1) {
        if (used.has(wi + k)) { ok = false; break; }
        const tokIdx = wordIndices[wi + k];
        if (k > 0 && tokIdx !== wordIndices[wi + k - 1] + 1) { ok = false; break; }
        if (tokens[tokIdx].lower !== phrase[k]) { ok = false; break; }
      }
      if (ok) {
        const label = phrase.join(" ");
        for (let k = 0; k < phrase.length; k += 1) {
          used.add(wi + k);
          const tok = tokens[wordIndices[wi + k]];
          tok.mwe = label;
          if (k === 0) tok.mweStart = true;
          if (k === phrase.length - 1) tok.mweEnd = true;
        }
        break;
      }
    }
  }

  return tokens;
}

/* --------------------------------------------------------------- helpers */

function isClauseBreakPunct(tok) {
  return tok && tok.type === "punct" && (tok.raw === "." || tok.raw === "?" || tok.raw === "!" || tok.raw === ";" || tok.raw === ":" || tok.raw === "—" || tok.raw === "–");
}

function isAnyBreakPunct(tok) {
  return tok && tok.type === "punct" && (tok.raw === "," || tok.raw === "." || tok.raw === "?" || tok.raw === "!" || tok.raw === ";" || tok.raw === ":" || tok.raw === ")" || tok.raw === "(" || tok.raw === '"' || tok.raw === "“" || tok.raw === "”" || tok.raw === "—" || tok.raw === "–");
}

function isQuotePunct(tok) {
  return tok && tok.type === "punct" && (tok.raw === '"' || tok.raw === "“" || tok.raw === "”");
}

function hasRole(tok, role) {
  return Boolean(tok && tok.info && tok.info.roles && tok.info.roles.has(role));
}

function isVerbToken(tok) {
  if (!tok || tok.type !== "word" || !tok.info) return false;
  return tok.info.roles.has("verb");
}

function isStrictNonVerbNoun(tok) {
  if (!tok || tok.type !== "word" || !tok.info || !tok.info.known) return false;
  return tok.info.roles.has("noun") && !tok.info.roles.has("verb") && !tok.info.roles.has("adj") && !tok.info.roles.has("adv");
}

function isPureAdjAdv(tok) {
  if (!tok || tok.type !== "word" || !tok.info || !tok.info.known) return false;
  return (tok.info.roles.has("adj") || tok.info.roles.has("adv")) && !tok.info.roles.has("noun") && !tok.info.roles.has("verb") && !tok.info.roles.has("v_aux");
}

function isAdverbLike(tok) {
  if (!tok || tok.type !== "word") return false;
  const w = tok.lower;
  if (FOCUS_ADVERBS.has(w) || DEGREE_ADVERBS.has(w) || SENTENCE_ADVERBS.has(w)) return true;
  if (w.endsWith("mo") && tok.info && tok.info.known) return true;
  if (tok.info && (tok.info.roles.has("adv") || tok.info.roles.has("adj"))) return true;
  return false;
}

function isNpContinuation(tok) {
  if (!tok) return false;
  if (tok.type === "number") return true;
  if (tok.type !== "word") return false;
  const w = tok.lower;
  if (PRONOUNS.has(w)) return true;
  if (CORE_DETERMINERS.has(w) || POSSESSIVE_ADJS.has(w)) return true;
  if (FOCUS_ADVERBS.has(w) || DEGREE_ADVERBS.has(w)) return true;
  if (tok.info && (
    tok.info.roles.has("noun") ||
    tok.info.roles.has("pron") ||
    tok.info.roles.has("adj") ||
    tok.info.roles.has("num") ||
    tok.info.roles.has("quant") ||
    tok.info.roles.has("proper") ||
    tok.info.roles.has("det") ||
    tok.info.roles.has("poss")
  )) return true;
  // Unknown capitalized words are treated as proper nouns
  if (tok.info && tok.info.capitalized) return true;
  return false;
}

function isProperLike(tok) {
  return Boolean(tok && tok.type === "word" && (hasRole(tok, "proper") || (tok.info && tok.info.capitalized)));
}

function isBaseIntransitiveForPassive(info) {
  if (!info) return false;
  // Walk down to the stem right after `be-`
  if (dictionary.has(info.lower)) return false; // Official dictionary entry wins
  const base = info.baseInfo;
  if (!base || !base.known) return false;
  const baseLower = base.lower;
  // If base ends in causative/transitive suffix, it's transitive
  if (base.kind === "suffix:gi" || base.kind === "suffix:pel") return false;
  // If base ends in -cu / -sa, it is strictly intransitive
  if (base.kind === "suffix:cu" || base.kind === "suffix:sa") return true;
  const roles = base.roles;
  if (roles.has("v_tr") || roles.has("v_ambi")) return false;
  if (roles.has("v_intr") && !roles.has("v_tr")) return true;
  // If base is a pure noun or pure adj/adv with no verb role at all
  if (!roles.has("verb")) {
    // Allow if the base is a preposition converted implicitly? No, usually ungrammatical without -gi.
    // Check if dictionary entry itself exists for baseLower
    if (dictionary.has(baseLower)) return true;
  }
  return false;
}

/* Compute quote-depth per token (true if inside "..." or “...”). */
function computeInQuote(tokens) {
  const inQuote = new Array(tokens.length).fill(false);
  let active = null;
  for (let i = 0; i < tokens.length; i += 1) {
    const t = tokens[i];
    if (t.type === "punct") {
      if (t.raw === "“") {
        active = "”";
        inQuote[i] = true;
        continue;
      }
      if (t.raw === "”" && active === "”") {
        inQuote[i] = true;
        active = null;
        continue;
      }
      if (t.raw === '"') {
        if (!active) { active = '"'; inQuote[i] = true; }
        else if (active === '"') { inQuote[i] = true; active = null; }
        continue;
      }
    }
    inQuote[i] = Boolean(active);
  }
  return inQuote;
}

/* Find the next token index skipping parenthetical comma-delimited phrases like ", fe lutuf,". */
function skipParentheticalComma(tokens, idx) {
  if (!tokens[idx] || tokens[idx].raw !== ",") return idx;
  let j = idx + 1;
  let scanned = 0;
  while (j < tokens.length && scanned < 6) {
    if (tokens[j].raw === ",") return j + 1;
    if (isClauseBreakPunct(tokens[j])) return idx;
    j += 1;
    scanned += 1;
  }
  return idx;
}

/* ----------------------------------------------------- sentence validator */

export function validateSentence(sentenceText, options = {}) {
  const mode = options.mode === "poetry" ? "poetry" : "prose";
  const checkLexicon = Boolean(options.checkLexicon);
  const disabled = new Set(options.disabledRules || []);
  const sentence = String(sentenceText || "").trim();
  if (!sentence) return [];

  const tokens = tokenizeSentence(sentence);
  const inQuote = computeInQuote(tokens);
  const diagnostics = [];

  const emit = (ruleId, message, spanTokens) => {
    if (disabled.has(ruleId)) return;
    const rule = RULE_MAP.get(ruleId);
    if (!rule) return;
    let span = "";
    if (typeof spanTokens === "string") span = spanTokens;
    else if (Array.isArray(spanTokens) && spanTokens.length) {
      const first = spanTokens[0];
      const last = spanTokens[spanTokens.length - 1];
      span = sentence.slice(first.start, last.end);
    } else if (spanTokens && typeof spanTokens.start === "number") {
      span = sentence.slice(spanTokens.start, spanTokens.end);
    }
    diagnostics.push({
      severity: rule.severity,
      rule: ruleId,
      category: rule.category,
      message,
      span,
      sentence
    });
  };

  /* ---- 18. Unbalanced delimiters (parens & quotes) */
  if (!options.skipDelimiterCheck) {
    let parenDepth = 0;
    let straightQuotes = 0;
    let openCurly = 0;
    let closeCurly = 0;
    for (const t of tokens) {
      if (t.type !== "punct") continue;
      if (t.raw === "(") parenDepth += 1;
      else if (t.raw === ")") parenDepth -= 1;
      else if (t.raw === '"') straightQuotes += 1;
      else if (t.raw === "“") openCurly += 1;
      else if (t.raw === "”") closeCurly += 1;
    }
    if (parenDepth !== 0) {
      emit("clause-unbalanced-delimiters", "unbalanced parentheses '(' / ')'", sentence);
    }
    if (!options.allowUnclosedQuotes) {
      if (straightQuotes % 2 !== 0) {
        emit("clause-unbalanced-delimiters", 'unbalanced straight quotation mark \'"\'', sentence);
      }
      if (openCurly !== closeCurly) {
        emit("clause-unbalanced-delimiters", "unbalanced curly quotation marks '“' / '”'", sentence);
      }
    }
  }

  /* ---- Token-level loop */
  for (let i = 0; i < tokens.length; i += 1) {
    const tok = tokens[i];
    if (tok.type !== "word") continue;
    const w = tok.lower;
    const prev = i > 0 ? tokens[i - 1] : null;
    const next = i + 1 < tokens.length ? tokens[i + 1] : null;
    const next2 = i + 2 < tokens.length ? tokens[i + 2] : null;

    /* ---- 20. Unknown token (optional) */
    if (checkLexicon && tok.info && !tok.info.known && tok.info.kind !== "proper-guess") {
      emit("lexical-unknown-token", `unknown token "${tok.raw}"`, tok);
    }

    /* ---- 19. Duplicate consecutive word (no intervening punctuation/ellipsis) */
    if (prev && prev.type === "word" && prev.lower === w && w.length >= 2) {
      if (!ALLOWED_DUPLICATES.has(w)) {
        emit("lexical-duplicate-word", `duplicated word "${tok.raw}"`, [prev, tok]);
      }
    }

    /* ---- 1. Detached prefix 'be' or 'du' */
    if (w === "be" || w === "du") {
      emit("vp-detached-affix", `detached prefix "${tok.raw}" — attach directly to the verb (${w}-V)`, next ? [tok, next] : tok);
    }

    /* ---- 2. 'no' before tense/mood marker */
    if (w === "no" && next && next.type === "word") {
      const nw = next.lower;
      if (nw === "le" || nw === "xa" || nw === "jale" || nw === "jaxa" || nw === "ger" || nw === "am" || nw === "u") {
        emit("vp-no-before-tense", `"${tok.raw} ${next.raw}" places negation before the tense/mood marker (use "${next.raw} ${tok.raw}")`, [tok, next]);
      }
      if (nw === "nun" && next.mwe !== "fe nunya") {
        // Check if 'nun' acts as a tense marker (followed by a verb or adverb+verb, not punctuation/comma)
        const after = next2;
        if (after && after.type === "word" && (isVerbToken(after) || after.lower === "no" || after.lower === "du" || after.lower === "be")) {
          // Wait: "no nun" can rarely be "not now", only flag when followed by a non-copula unambiguous verb or second marker
          if (after.lower === "le" || after.lower === "xa" || after.lower === "nun" || after.info.roles.has("v_tr") || after.info.roles.has("v_intr") || after.info.roles.has("v_cop")) {
            emit("vp-no-before-tense", `"${tok.raw} ${next.raw}" places negation before "nun" (use "nun no" for progressive negation)`, [tok, next]);
          }
        }
      }
    }

    /* ---- 3. Invalid tense/mood stacking */
    if (TENSE_MOOD_PARTICLES.has(w) && next && next.type === "word" && TENSE_MOOD_PARTICLES.has(next.lower)) {
      const nw = next.lower;
      const pair = `${w} ${nw}`;
      if (w === "am" && nw === "nun") {
        // 'nun' is also an adverb meaning "now" (par; m): "Am nun ofplasi rinjon."
      } else if (w === "am" || nw === "am") {
        emit("vp-invalid-tense-stack", `invalid mood/tense stack "${tok.raw} ${next.raw}" ('am' cannot stack with other tense/mood markers)`, [tok, next]);
      } else if (w === "na" || nw === "na") {
        // Official perfect participial clause: "fe na le [verb]" (author-notes/translating-ing-words.md)
        const prevW = prev && prev.type === "word" ? prev.lower : null;
        if (!(pair === "na le" && prevW === "fe")) {
          emit("vp-invalid-tense-stack", `invalid mood/tense stack "${tok.raw} ${next.raw}" ('na' cannot stack with other tense/mood markers)`, [tok, next]);
        }
      } else if (w === "jale" || w === "jaxa" || nw === "jale" || nw === "jaxa") {
        // Allow 'le jaxa' (past immediate future, attested in official Doxo Poe translation)
        if (pair !== "le jaxa") {
          emit("vp-invalid-tense-stack", `invalid tense stack "${tok.raw} ${next.raw}" ('${w === "jale" || w === "jaxa" ? w : nw}' cannot stack with other markers)`, [tok, next]);
        }
      } else if (w === "u" || nw === "u") {
        emit("vp-invalid-tense-stack", `invalid tense stack "${tok.raw} ${next.raw}" ('u' replaces 'nun'/'du-' and cannot stack with other markers)`, [tok, next]);
      } else if (!ALLOWED_TENSE_STACKS.has(pair)) {
        emit("vp-invalid-tense-stack", `invalid tense/mood stack "${tok.raw} ${next.raw}"`, [tok, next]);
      } else if (next2 && next2.type === "word" && TENSE_MOOD_PARTICLES.has(next2.lower)) {
        emit("vp-invalid-tense-stack", `three consecutive tense/mood markers "${tok.raw} ${next.raw} ${next2.raw}"`, [tok, next2]);
      }
    }

    /* ---- 4. Tense/mood marker without a following verb */
    const isCheckedMarker = w === "le" || w === "xa" || w === "jale" || w === "jaxa" || w === "ger" || w === "am" || w === "na" || w === "u";
    if (isCheckedMarker) {
      // Skip if this is the second token of a valid 2-token compound tense (e.g. 'le' in 'ger le', 'xa' in 'le xa', 'nun le', 'ner le')
      const prevWord = prev && prev.type === "word" ? prev.lower : null;
      const prev2Word = i >= 2 && tokens[i - 2].type === "word" ? tokens[i - 2].lower : null;
      const isSecondInStack = prevWord && (
        ALLOWED_TENSE_STACKS.has(`${prevWord} ${w}`) ||
        (prevWord === "ner" && (w === "le" || w === "xa")) ||
        (w === "le" && prevWord === "na" && prev2Word === "fe")
      );
      // Skip if preceded by 'ku' / 'or' inside an ellipsis? Handle ellipsis during scan.
      if (!isSecondInStack) {
        let j = i + 1;
        let sawNegOrYes = false;
        let sawSecondMarker = false;
        let resolved = false;
        let skipped = 0;

        while (j < tokens.length && skipped < 12) {
          const cur = tokens[j];
          // Handle parenthetical comma phrase after marker: e.g. "am, fe lutuf, ata"
          if (cur.raw === ",") {
            const afterParen = skipParentheticalComma(tokens, j);
            if (afterParen > j) {
              j = afterParen;
              continue;
            }
            break;
          }
          if (isClauseBreakPunct(cur) || isQuotePunct(cur)) break;
          if (cur.type !== "word") break;
          const cw = cur.lower;

          if (!sawSecondMarker && TENSE_MOOD_PARTICLES.has(cw)) {
            if (ALLOWED_TENSE_STACKS.has(`${w} ${cw}`) || (w === "na" && cw === "le" && prevWord === "fe")) {
              sawSecondMarker = true;
              j += 1;
              continue;
            }
            // Invalid stack already reported by vp-invalid-tense-stack
            resolved = true;
            break;
          }
          if (cw === "no" || cw === "si") {
            sawNegOrYes = true;
            j += 1;
            skipped += 1;
            continue;
          }
          if (isVerbToken(cur)) {
            resolved = true;
            break;
          }
          // Unknown lowercase words might be derived verbs not yet parsed? Still avoid false positives only on proper-guess.
          if (cur.info && !cur.info.known && !cur.info.capitalized) {
            resolved = true;
            break;
          }
          if (cw === "be" || cw === "du") {
            // Detached prefix already flagged by vp-detached-affix
            resolved = true;
            break;
          }
          if (isAdverbLike(cur) && !CLAUSE_CONJUNCTIONS.has(cw) && !STRICT_PREPOSITIONS.has(cw)) {
            // Allow coordinated adverbs before verb: "na huru ji pul evolugi", "na kemo trankwilo ji mingu loga"
            const afterCur = j + 1 < tokens.length ? tokens[j + 1] : null;
            const afterConj = j + 2 < tokens.length ? tokens[j + 2] : null;
            if (afterCur && afterCur.type === "word" && (afterCur.lower === "ji" || afterCur.lower === "or") && afterConj && afterConj.type === "word" && isAdverbLike(afterConj)) {
              j += 3;
              skipped += 3;
              continue;
            }
            j += 1;
            skipped += 1;
            continue;
          }
          if (cw === "kemo" || cw === "denmo" || cw === "hinmo" || cw === "banmo" || cw === "moymo") {
            j += 1;
            skipped += 1;
            continue;
          }
          // Allow short prepositional/focus expressions after marker? Only if followed by a comma or verb? No, keep strict for S1!
          break;
        }

        // Allow valid negation/affirmation ellipsis: "te xa no.", "mi ger si,", "te le no ji ..."
        if (!resolved && sawNegOrYes) {
          const endTok = j < tokens.length ? tokens[j] : null;
          if (!endTok || isAnyBreakPunct(endTok) || (endTok.type === "word" && CLAUSE_CONJUNCTIONS.has(endTok.lower))) {
            resolved = true;
          }
        }
        // Allow "le"/"xa" in compound/contrastive ellipsis like "te xa no (ata)" already covered.
        if (!resolved && !isSecondInStack) {
          const badTok = j < tokens.length ? tokens[j] : null;
          // If the marker itself is followed by another clause-level word (e.g. "*Mi le hox.", "*Am bon!", "*Mi le kitabu.")
          const spanEnd = badTok && badTok.type === "word" ? badTok : tok;
          const reason = badTok && badTok.type === "word"
            ? `"${sentence.slice(tok.start, spanEnd.end)}" has no verb after "${tok.raw}" (if predicate is adjective/noun/PP, use copula "sen")`
            : `"${tok.raw}" is not followed by a verb`;
          emit("vp-missing-verb-after-marker", reason, [tok, spanEnd]);
        }
      }
    }

    /* ---- 5. Modal/auxiliary verb missing 'na' before complement verb */
    if (AUXILIARY_VERBS.has(w) && next && next.type === "word") {
      // Ensure modal is functioning as a predicate auxiliary, not as an attributive adjective ("abil person", "sen abil").
      const prevW = prev && prev.type === "word" ? prev.lower : null;
      const precededByCopula = prevW && COPULA_VERBS.has(prevW);
      const precededByDetOrPoss = prevW && (CORE_DETERMINERS.has(prevW) || POSSESSIVE_ADJS.has(prevW));
      const precededByPrep = prevW && STRICT_PREPOSITIONS.has(prevW);
      const precededByDegAdv = prevW && PURE_DEGREE_ADVS.has(prevW);
      const precededByPredicateCue = !prevW || PRONOUNS.has(prevW) || TENSE_MOOD_PARTICLES.has(prevW) ||
        prevW === "no" || prevW === "si" || prevW === "haji" || prevW === "pia" || prevW === "sol" ||
        prevW === "pimpan" || prevW === "max" || prevW === "min" ||
        (prev && prev.type === "word" && hasRole(prev, "noun"));

      if (!precededByCopula && !precededByDetOrPoss && !precededByPrep && !precededByDegAdv && precededByPredicateCue) {
        let j = i + 1;
        // Skip modifying adverbs before complement verb (e.g., "abil velosi idi", "musi no idi")
        let skippedAdv = 0;
        while (j < tokens.length && skippedAdv < 3 && tokens[j].type === "word") {
          const cw = tokens[j].lower;
          if (cw === "na") { j = -1; break; } // Valid 'na' present
          if (MODAL_COMPLEMENT_EXCLUDED.has(cw)) { j = -1; break; }
          if (isVerbToken(tokens[j])) break;
          if (isAdverbLike(tokens[j]) && !hasRole(tokens[j], "noun") && !hasRole(tokens[j], "pron")) {
            j += 1;
            skippedAdv += 1;
            continue;
          }
          j = -1;
          break;
        }
        if (j > i && j < tokens.length && tokens[j].type === "word") {
          const vTok = tokens[j];
          const vRoles = vTok.info ? vTok.info.roles : new Set();
          const afterV = j + 1 < tokens.length ? tokens[j + 1] : null;
          const isUnambiguousVerb = vRoles.has("v_cop") || vRoles.has("v_intr") || vTok.info.passive || vTok.info.durative ||
            vTok.info.kind === "suffix:gi" || vTok.info.kind === "suffix:cu" || vTok.info.kind === "suffix:pel";
          const isTrWithObject = (vRoles.has("v_tr") || vRoles.has("v_ambi")) && afterV && isNpContinuation(afterV);
          const isModalBareVerb = isUnambiguousVerb || isTrWithObject;
          // Exclude if preceded by "sen" indirectly or if vTok is actually a noun modified by adj 'abil'/'musi' (e.g. "musi ergo")
          // For v_intr/b.oj, many roots are also nouns (e.g. "ergo", "idi", "yama").
          // Only flag bare noun/verb roots when there is an unambiguous verb clue OR a clear NP object after it!
          const afterVIsObj = afterV && (
            (afterV.type === "word" && (PRONOUNS.has(afterV.lower) || CORE_DETERMINERS.has(afterV.lower) || POSSESSIVE_ADJS.has(afterV.lower) || STRICT_PREPOSITIONS.has(afterV.lower))) ||
            (afterV.type === "word" && hasRole(afterV, "noun") && !CLAUSE_CONJUNCTIONS.has(afterV.lower))
          );
          const pureVerbOnly = vRoles.has("v_cop") || vTok.info.passive || vTok.info.durative;
          const isHighConfidence = pureVerbOnly || (vRoles.has("v_intr") && (!afterV || isAnyBreakPunct(afterV) || (afterV.type === "word" && (STRICT_PREPOSITIONS.has(afterV.lower) || CLAUSE_CONJUNCTIONS.has(afterV.lower))))) || isTrWithObject;
          if (isModalBareVerb && isHighConfidence && (vTok.lower !== "ergo" || afterVIsObj)) {
            emit("vp-modal-missing-na", `modal "${tok.raw}" followed by verb "${vTok.raw}" without infinitive marker "na" (use "${tok.raw} na ${vTok.raw}")`, [tok, vTok]);
          }
        }
      }
    }

    /* ---- 6. Passive 'be-' on intransitive verb or non-verb */
    if (tok.info && tok.info.passive && tok.info.kind === "prefix:be") {
      if (isBaseIntransitiveForPassive(tok.info)) {
        emit("vp-passive-intransitive", `passive prefix "be-" applied to non-transitive word "${tok.info.baseToken}" (passive requires a transitive verb or causative "-gi")`, tok);
      }
    }

    /* ---- 7. Finite passive 'be-V' with 'fal' agent phrase */
    if (tok.info && tok.info.passive && !w.endsWith("do") && !w.endsWith("ne")) {
      for (let j = i + 1; j < tokens.length && j <= i + 4; j += 1) {
        const cur = tokens[j];
        if (isClauseBreakPunct(cur) || cur.raw === ",") break;
        if (cur.type === "word" && CLAUSE_CONJUNCTIONS.has(cur.lower)) break;
        if (cur.type === "word" && cur.lower === "fal") {
          const agent = j + 1 < tokens.length ? tokens[j + 1] : null;
          if (agent && isNpContinuation(agent)) {
            emit("vp-passive-agent-fal", `finite passive "${tok.raw}" uses "fal" for the agent (Globasa expresses the agent as a direct object after be-V)`, [tok, agent]);
          }
          break;
        }
      }
    }

    /* ---- 8. Dangling core determiner */
    if (CORE_DETERMINERS.has(w)) {
      const validMwe = tok.mwe === "sama kom" || tok.mwe === "moyun" || tok.mwe === "moydua";
      if (!validMwe) {
        const isDangling = !next ||
          isAnyBreakPunct(next) ||
          (next.type === "word" && (
            TENSE_MOOD_PARTICLES.has(next.lower) ||
            CLAUSE_CONJUNCTIONS.has(next.lower) ||
            STRICT_PREPOSITIONS.has(next.lower) ||
            AUXILIARY_VERBS.has(next.lower) ||
            COPULA_VERBS.has(next.lower) ||
            next.lower === "hay" ||
            next.lower === "kom"
          ));
        // Allow "hin or den", "ban or alo" etc.? Actually in Globasa "or" is a conjunction; check Doxo!
        if (isDangling) {
          const suggest = w === "hin" ? "hinto/hinte" : w === "den" ? "dento/dente" : w === "ban" ? "banto/bante" : w === "moy" ? "moyto/moyte" : w === "nil" ? "nilto/nilte" : w === "alo" ? "aloto/alote" : w === "ke" ? "keto/kete" : `${w} + noun/te/to`;
          emit("np-dangling-determiner", `determiner "${tok.raw}" must be followed by a noun phrase or pronoun (e.g., ${suggest})`, tok);
        }
      }
    }

    /* ---- 9. Dangling possessive adjective */
    if (POSSESSIVE_ADJS.has(w)) {
      if (!next || !isNpContinuation(next)) {
        emit("np-dangling-possessive", `possessive "${tok.raw}" cannot stand alone — follow it with a noun or pronoun (e.g., "${tok.raw} to" or "${tok.raw} te")`, tok);
      }
    }

    /* ---- 10. NP specifier order */
    if (next && next.type === "word") {
      const nw = next.lower;
      const isQuant = hasRole(tok, "quant") || tok.type === "number" || w === "plu" || w === "multi" || w === "xosu";
      if (isQuant && (DEMO_INTERROGATIVE_DETS.has(nw) || POSSESSIVE_ADJS.has(nw))) {
        // Exclude "plu" only? No, "plu hin kitabu" and "dua misu doste" are wrong.
        // Exclude when tok is a standalone adverbial quantifier before a subject: "multi, hin ..." has comma so next wouldn't be word.
        // Exclude "multi" / "xosu" acting as verb object/adverb before a prepositional or subject? Wait: in "mi hare multi misu kitabu" it's wrong; in "multi tesu kitabu" it's wrong.
        if (w !== "total" || nw !== "hin") {
          // Allow "multi"/"xosu" functioning as a verb-modifying adverb before an object NP ("befuraha multi den dao")
          const prevW = prev && prev.type === "word" ? prev.lower : null;
          const isQuantAdv = (w === "multi" || w === "xosu") && prev && prev.type === "word" && isVerbToken(prev);
          if (!isQuantAdv && prevW !== "sen") {
            emit("np-specifier-order", `"${tok.raw} ${next.raw}" places quantifier before determiner/possessive (order is Det → Poss → Quant → Adj → Noun)`, [tok, next]);
          }
        }
      }
      if (PURE_DEGREE_ADVS.has(w)) {
        if (DEMO_INTERROGATIVE_DETS.has(nw) || POSSESSIVE_ADJS.has(nw)) {
          emit("np-specifier-order", `degree adverb "${tok.raw}" cannot precede determiner/possessive "${next.raw}"`, [tok, next]);
        } else if (isStrictNonVerbNoun(next) && !hasRole(next, "quant")) {
          emit("np-specifier-order", `degree adverb "${tok.raw}" modifies adjectives/adverbs, not bare noun "${next.raw}" (use "multi" or "godo")`, [tok, next]);
        }
      }
    }

    /* ---- 11. Comparative confusion: maxmo/minmo vs max/min */
    if ((w === "maxmo" || w === "minmo") && next && next.type === "word") {
      if (isStrictNonVerbNoun(next) || PRONOUNS.has(next.lower)) {
        emit("np-comparative-confusion", `"${tok.raw}" modifies adjectives/adverbs/verbs; use "${w.slice(0, 3)}" before noun/pronoun "${next.raw}"`, [tok, next]);
      }
    }
    if ((w === "max" || w === "min") && next && next.type === "word") {
      const nw = next.lower;
      if (isPureAdjAdv(next) && nw !== "multi" && nw !== "xosu") {
        // Valid: "max bon xey" (noun follows the adj). Invalid: "max day." or "max day kom mi"
        const afterAdj = next2;
        const nounFollows = afterAdj && isNpContinuation(afterAdj) && afterAdj.lower !== "kom" && afterAdj.lower !== "no";
        if (!nounFollows) {
          emit("np-comparative-confusion", `"${tok.raw}" quantifies nouns; use "${w}mo" before adjective/adverb "${next.raw}"`, [tok, next]);
        }
      }
    }

    /* ---- 12. Relative clause 'hu' missing resumptive element */
    if (w === "hu") {
      const prevW = prev && prev.type === "word" ? prev.lower : null;
      const isSubordinateHu = prevW && SUBORD_CONJUNCTIONS_BEFORE_HU.has(prevW);
      if (!isSubordinateHu) {
        let foundResumptive = false;
        // Vocative relative: "Imisu Patre, hu yu sen in Janatu"
        if (next && next.type === "word" && VOCATIVE_PRONOUNS.has(next.lower)) {
          // Only if preceded by comma/colon or proper noun/possessive vocative
          if (prev && prev.raw === ",") foundResumptive = true;
        }
        if (!foundResumptive) {
          for (let j = i + 1; j < tokens.length; j += 1) {
            const cur = tokens[j];
            if (cur.type === "punct" && (cur.raw === "." || cur.raw === "?" || cur.raw === "!" || cur.raw === ";" || cur.raw === ":")) {
              break;
            }
            if (cur.type === "word" && RESUMPTIVE_WORDS.has(cur.lower)) {
              foundResumptive = true;
              break;
            }
          }
        }
        if (!foundResumptive) {
          emit("clause-hu-missing-resumptive", `relative clause "hu" has no resumptive element (da, dasu, denloka, denwatu, denmaner, denseba)`, tok);
        }
      }
    }

    /* ---- 13 & 14. Reported content question missing 'ku' or using 'ki' */
    if (REPORTING_VERBS.has(w) && !inQuote[i]) {
      // Find end of sentence segment
      let sentEnd = tokens.length;
      for (let k = i + 1; k < tokens.length; k += 1) {
        if (isClauseBreakPunct(tokens[k]) || isQuotePunct(tokens[k])) { sentEnd = k; break; }
      }
      const endPunct = sentEnd < tokens.length ? tokens[sentEnd].raw : "";
      const afterEndPunct = sentEnd + 1 < tokens.length ? tokens[sentEnd + 1].raw : "";
      const isQuestion = endPunct === "?" || (endPunct === "!" && afterEndPunct === "?");
      // Check if clause starts with ke* (direct question)
      let clauseStart = 0;
      for (let k = i - 1; k >= 0; k -= 1) {
        if (isClauseBreakPunct(tokens[k]) || isQuotePunct(tokens[k])) { clauseStart = k + 1; break; }
      }
      let firstWord = null;
      for (let k = clauseStart; k < i; k += 1) {
        if (tokens[k].type === "word") { firstWord = tokens[k].lower; break; }
      }
      const startsWithKe = firstWord && INTERROGATIVE_CORRELATIVES.has(firstWord);
      // Skip if this reporting verb already sits inside an active `ku` clause earlier in the same clause.
      let insideKuClause = false;
      for (let k = i - 1; k >= clauseStart; k -= 1) {
        if (tokens[k].type === "word" && tokens[k].lower === "ku") {
          insideKuClause = true;
          break;
        }
      }
      if (!isQuestion && !startsWithKe && !insideKuClause && endPunct !== ":") {
        let sawKu = false;
        let kiIdx = -1;
        for (let k = i + 1; k < sentEnd; k += 1) {
          const cur = tokens[k];
          if (cur.type === "punct" && (cur.raw === "," || cur.raw === "(")) break;
          if (cur.type !== "word") continue;
          const cw = cur.lower;
          if (cw === "ku") { sawKu = true; break; }
          if (cw === "ki" && kiIdx === -1) kiIdx = k;
          if (cw === "hu" || cw === "koski" || cw === "mas" || cw === "ji" || cw === "or" || cw === "eger") break;
          if (INTERROGATIVE_CORRELATIVES.has(cw)) {
            if (kiIdx !== -1) {
              emit("clause-ki-for-indirect-question", `indirect question after "${tok.raw}" uses "ki" instead of "ku" before "${cur.raw}"`, [tokens[kiIdx], cur]);
            } else {
              emit("clause-ku-missing-reported-question", `reported content question after "${tok.raw}" is missing "ku" before "${cur.raw}"`, [tok, cur]);
            }
            break;
          }
        }
      }
    }

    /* ---- 15. Misplaced 'kam' */
    if (w === "kam") {
      const prevW = prev && prev.type === "word" ? prev.lower : null;
      const isKuKam = prevW === "ku";
      const isClauseInitial = !prev ||
        isAnyBreakPunct(prev) ||
        (prevW && (CLAUSE_CONJUNCTIONS.has(prevW) || prevW === "no" && i >= 2 && tokens[i - 2].lower === "ku"));
      let pairedWithKama = false;
      if (!isKuKam && !isClauseInitial) {
        for (let k = i - 1; k >= 0; k -= 1) {
          if (isClauseBreakPunct(tokens[k])) break;
          if (tokens[k].type === "word" && tokens[k].lower === "kama") {
            pairedWithKama = true;
            break;
          }
        }
      }
      if (!isKuKam && !isClauseInitial && !pairedWithKama) {
        emit("clause-kam-misplaced", `question particle "kam" appears mid-clause (place at clause start, after "ku", or paired with "kama")`, tok);
      }
    }

    /* ---- 16. Dangling preposition */
    if (STRICT_PREPOSITIONS.has(w)) {
      const partOfMwe = Boolean(tok.mwe && (!tok.mweEnd || tok.mwe.startsWith("fe ")));
      const isInfPrep = INFINITIVE_PREPS.has(w) && next && next.type === "word" && next.lower === "na";
      const isCompoundPrep = next && next.type === "word" && (STRICT_PREPOSITIONS.has(next.lower) || next.lower === "in" || next.lower === "ex" || next.lower === "per" || next.lower === "bax" || next.lower === "super" || next.lower === "infer" || next.lower === "fronta" || next.lower === "ruke" || next.lower === "folo" || next.lower === "nya");
      // Shared-object preposition coordination: "in kam ex gamiya", "in or ex dom", "per ji bax mesa"
      const isCoordinatedPrep = next && next.type === "word" && (next.lower === "kam" || next.lower === "or" || next.lower === "ji") && next2 && next2.type === "word" && STRICT_PREPOSITIONS.has(next2.lower);
      if (!partOfMwe && !isInfPrep && !isCompoundPrep && !isCoordinatedPrep) {
        const isDangling = !next ||
          isAnyBreakPunct(next) ||
          (next.type === "word" && CLAUSE_CONJUNCTIONS.has(next.lower) && next.lower !== "na");
        if (isDangling) {
          emit("clause-preposition-dangling", `preposition "${tok.raw}" is not followed by an object phrase`, tok);
        }
      }
    }

    /* ---- 17. Direct object marker 'el' in post-verbal SVO position */
    if (w === "el" && mode !== "poetry") {
      if (prev && prev.type === "word" && isVerbToken(prev) && (hasRole(prev, "v_tr") || hasRole(prev, "v_ambi"))) {
        // Ensure prev is not a pure noun at clause start (e.g. a noun subject before SOV 'el')
        const prev2 = i >= 2 ? tokens[i - 2] : null;
        const looksLikeVerbPredicate = prev2 && prev2.type === "word" && (
          PRONOUNS.has(prev2.lower) || TENSE_MOOD_PARTICLES.has(prev2.lower) ||
          prev2.lower === "no" || isAdverbLike(prev2) || hasRole(prev2, "noun")
        );
        if (looksLikeVerbPredicate && next && isNpContinuation(next)) {
          emit("clause-el-in-svo", `direct object marker "el" placed after verb "${prev.raw}" (in SVO, omit "el"; use "el" only in SOV/OSV)`, [prev, tok, next]);
        }
      }
    }
  }

  /* ---- 18b. Missing copula 'sen' with keloka/kewatu/kepul questions */
  if (sentence.endsWith("?") || tokens.some((t) => t.raw === "?")) {
    // Split tokens into clauses on ; , : ?
    let start = 0;
    for (let i = 0; i <= tokens.length; i += 1) {
      const tok = i < tokens.length ? tokens[i] : null;
      if (!tok || isClauseBreakPunct(tok) || tok.raw === ",") {
        const slice = tokens.slice(start, i).filter((t) => t.type === "word");
        const hasKe = slice.some((t) => INTERROGATIVE_COPULA_WORDS.has(t.lower));
        if (hasKe && slice.length >= 2) {
          const hasVerb = slice.some((t) => isVerbToken(t));
          const isElliptical = slice.length === 2 && (slice[0].lower === "ji" || slice[0].lower === "mas" || slice[0].lower === "or" || slice[0].lower === "fe");
          if (!hasVerb && !isElliptical) {
            emit("clause-missing-copula-ke", `question with "${slice.find((t) => INTERROGATIVE_COPULA_WORDS.has(t.lower)).raw}" has no verb (link with copula "sen")`, slice);
          }
        }
        start = i + 1;
      }
    }
  }

  return diagnostics;
}

/* -------------------------------------------------------- text validator */

export function validateText(rawText, options = {}) {
  const cleaned = options.raw ? String(rawText || "") : stripGlobasaMarkers(rawText);
  const sentences = splitSentences(cleaned);
  const diagnostics = [];
  const disabled = new Set(options.disabledRules || []);

  // Document-level delimiter balance check (avoids false positives when multi-sentence quotes span sentences)
  if (!disabled.has("clause-unbalanced-delimiters")) {
    let parenDepth = 0;
    let straightQuotes = 0;
    let openCurly = 0;
    let closeCurly = 0;
    for (let i = 0; i < cleaned.length; i += 1) {
      const ch = cleaned[i];
      if (ch === "(") parenDepth += 1;
      else if (ch === ")") parenDepth -= 1;
      else if (ch === '"') straightQuotes += 1;
      else if (ch === "“") openCurly += 1;
      else if (ch === "”") closeCurly += 1;
    }
    const rule = RULE_MAP.get("clause-unbalanced-delimiters");
    if (parenDepth !== 0) {
      diagnostics.push({
        severity: rule.severity,
        rule: rule.id,
        category: rule.category,
        message: "unbalanced parentheses '(' / ')'",
        span: "",
        sentence: cleaned.slice(0, 120)
      });
    }
    if (!options.allowUnclosedQuotes) {
      if (straightQuotes % 2 !== 0) {
        diagnostics.push({
          severity: rule.severity,
          rule: rule.id,
          category: rule.category,
          message: 'unbalanced straight quotation mark \'"\'',
          span: "",
          sentence: cleaned.slice(0, 120)
        });
      }
      if (openCurly !== closeCurly) {
        diagnostics.push({
          severity: rule.severity,
          rule: rule.id,
          category: rule.category,
          message: "unbalanced curly quotation marks '“' / '”'",
          span: "",
          sentence: cleaned.slice(0, 120)
        });
      }
    }
  }

  const sentOpts = { ...options, skipDelimiterCheck: true };
  for (const s of sentences) {
    const diags = validateSentence(s.text, sentOpts);
    for (const d of diags) diagnostics.push(d);
  }

  const summary = { S1: 0, S2: 0, S3: 0, ok: true };
  for (const d of diagnostics) {
    if (d.severity === "S1") summary.S1 += 1;
    else if (d.severity === "S2") summary.S2 += 1;
    else if (d.severity === "S3") summary.S3 += 1;
  }
  summary.ok = summary.S1 === 0;
  return { sentences, diagnostics, summary };
}
