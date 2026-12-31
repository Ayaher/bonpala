/* Pure Baseyu syntax, phonotactics, and spelling validation engine (classic ES5 IIFE).
   Works in both browsers (window.BaseyuSyntax, powered by window.BASEYU_WORDS)
   and Node tools (tools/baseyu/syntax-lib.mjs, check_syntax.mjs, test_syntax.mjs).
   Calibrated against resources/baseyu/grammar/ (Ch. 1-14) and official Baseyu texts
   (ni-fabula.md, fikar.md, north-wind-and-the-sun.md, schleichers-fable.md, lords-prayer.md,
   and baseyu-phrases.md). */
(function () {
  "use strict";

  /* ---------------------------------------------------------------- helpers */

  function makeSet(list) {
    var set = Object.create(null);
    for (var i = 0; i < list.length; i += 1) set[list[i]] = true;
    return set;
  }

  function has(map, key) {
    return Boolean(key && map && map[key] === true);
  }

  function copyMap(src) {
    var out = Object.create(null);
    for (var k in src) {
      if (src[k]) out[k] = true;
    }
    return out;
  }

  function repeatStr(ch, count) {
    var out = "";
    for (var i = 0; i < count; i += 1) out += ch;
    return out;
  }

  function defaultEscape(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function normalizeNewlines(text) {
    return String(text == null ? "" : text).replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  }

  function computeLineStarts(text) {
    var starts = [0];
    for (var i = 0; i < text.length; i += 1) {
      if (text.charAt(i) === "\n") starts.push(i + 1);
    }
    return starts;
  }

  function offsetToLineCol(lineStarts, offset) {
    var pos = offset < 0 ? 0 : offset;
    var lo = 0;
    var hi = lineStarts.length - 1;
    while (lo < hi) {
      var mid = (lo + hi + 1) >> 1;
      if (lineStarts[mid] <= pos) lo = mid;
      else hi = mid - 1;
    }
    return { line: lo + 1, col: pos - lineStarts[lo] + 1 };
  }

  function lineTextAt(fullText, lineStarts, lineNum) {
    var idx = lineNum - 1;
    if (idx < 0 || idx >= lineStarts.length) return "";
    var start = lineStarts[idx];
    var end = idx + 1 < lineStarts.length ? lineStarts[idx + 1] - 1 : fullText.length;
    if (end < start) end = start;
    return fullText.slice(start, end);
  }

  /* ------------------------------------------------------------------ rules */

  var RULES = [
    {
      id: "ortho-forbidden-letter-q",
      severity: "S1",
      category: "ortho",
      description: "Letter 'q'/'Q' is not in Baseyu's 25-letter alphabet (use 'k' or 'ku', e.g., kuasi, ki).",
      source: "Grammar Ch. 1 (Spelling and Pronunciation)"
    },
    {
      id: "ortho-non-ascii-letter",
      severity: "S1",
      category: "ortho",
      description: "Non-ASCII or accented Latin letter is not permitted in Baseyu orthography.",
      source: "Grammar Ch. 1 (Spelling and Pronunciation)"
    },
    {
      id: "ortho-forbidden-coda",
      severity: "S1",
      category: "ortho",
      description: "Unlisted word ends in a forbidden syllable-final consonant (v, y, w, x, j, h, or c).",
      source: "Grammar Ch. 1 (Spelling and Pronunciation)"
    },
    {
      id: "ortho-consonant-cluster",
      severity: "S1",
      category: "ortho",
      description: "Unlisted word violates Baseyu (C)V(C) syllable structure (forbidden onset, coda, or 3+ consonant cluster).",
      source: "Grammar Ch. 1 (Syllable Structure)"
    },
    {
      id: "vp-na-after-tense",
      severity: "S1",
      category: "vp",
      description: "Negation 'na' placed after a verb particle (Baseyu places 'na' before all tense/aspect/mood/passive particles).",
      source: "Grammar Ch. 6 (Verbs: Negation)"
    },
    {
      id: "vp-invalid-tense-stack",
      severity: "S1",
      category: "vp",
      description: "Duplicate, conflicting, or misordered verb particle sequence (e.g., da va, zai da, da da).",
      source: "Grammar Ch. 6 (Verbs: Tense)"
    },
    {
      id: "vp-imperative-negation",
      severity: "S2",
      category: "vp",
      description: "Negative imperative written as 'e na' instead of 'ne' at the start of the imperative clause (Grammar Ch. 6 prescribes 'Ne V!', though Baseyu phrases uses 'E na cinta.').",
      source: "Grammar Ch. 6 (Verbs: Imperative)"
    },
    {
      id: "vp-ne-position",
      severity: "S1",
      category: "vp",
      description: "Negative imperative particle 'ne' placed mid-clause (use 'na' for declarative negation, or start an imperative with 'Ne').",
      source: "Grammar Ch. 6 (Verbs: Imperative)"
    },
    {
      id: "vp-no-as-verb-negation",
      severity: "S1",
      category: "vp",
      description: "Interjection 'no' used before a verb or verb particle instead of negation particle 'na'.",
      source: "Grammar Ch. 6 (Verbs: Negation) & Ch. 10 (Questions)"
    },
    {
      id: "vp-dangling-particle",
      severity: "S1",
      category: "vp",
      description: "Pre-verbal particle (da, va, dulu, vu, zai, sap, be, wude, xude, kude) at sentence end with no verb.",
      source: "Grammar Ch. 6 (Verbs: Tense)"
    },
    {
      id: "np-ni-with-numeral",
      severity: "S1",
      category: "np",
      description: "Plural particle 'ni' combined with a cardinal numeral greater than 1 (plural marker is omitted after numbers > 1).",
      source: "Grammar Ch. 3 (Syntax: Cardinal Numbers)"
    },
    {
      id: "np-predet-order",
      severity: "S1",
      category: "np",
      description: "Determiner, demonstrative, or possessive placed before predeterminer 'ala' or 'uba' (must follow: ala miyo, uba dis).",
      source: "Grammar Ch. 3 (Syntax: Predeterminers)"
    },
    {
      id: "np-dangling-ni-or-di",
      severity: "S1",
      category: "np",
      description: "Plural 'ni' with no following noun, or ordinal particle 'di' not followed by a numeral.",
      source: "Grammar Ch. 2 (Plural) & Ch. 11 (Ordinal Numbers)"
    },
    {
      id: "clause-dangling-prep-or-rel",
      severity: "S2",
      category: "clause",
      description: "Relative particle 'yan' or preposition at the end of a sentence with no object.",
      source: "Grammar Ch. 3 (Relative Clauses) & Ch. 8 (Prepositions)"
    },
    {
      id: "clause-question-particle-punct",
      severity: "S2",
      category: "clause",
      description: "Yes/no question particle 'ma' not placed at the end of a question ending with '?'.",
      source: "Grammar Ch. 10 (Yes/No Questions)"
    },
    {
      id: "lex-globasa-interference",
      severity: "S1",
      category: "ortho",
      description: "Non-Baseyu Globasa or English function word used instead of its Baseyu equivalent.",
      source: "Grammar Ch. 3-10 & resources/baseyu/word-list.csv"
    },
    {
      id: "lex-unknown-word",
      severity: "S2",
      category: "lexicon",
      description: "Token not recognized in resources/baseyu/word-list.csv, productive affixes, or compounds (only when checkLexicon is enabled).",
      source: "resources/baseyu/word-list.csv & Grammar Ch. 12 (Affixes)"
    }
  ];

  var RULE_MAP = Object.create(null);
  for (var ri = 0; ri < RULES.length; ri += 1) {
    RULE_MAP[RULES[ri].id] = RULES[ri];
  }

  /* -------------------------------------------- overrides & lexical tables */

  /* Known upstream CSV mistaggings in resources/baseyu/word-list.csv. */
  var CSV_CLASS_OVERRIDES = {
    "ito": { addClasses: ["pron"], addRoles: ["pron", "noun"] },
    "itoyo": { addClasses: ["pron"], addRoles: ["poss", "det"] },
    "mi-se": { addClasses: ["pron"], addRoles: ["pron", "noun"] },
    "tu-se": { addClasses: ["pron"], addRoles: ["pron", "noun"] },
    "ta-se": { addClasses: ["pron"], addRoles: ["pron", "noun"] },
    "nos-se": { addClasses: ["pron"], addRoles: ["pron", "noun"] },
    "vos-se": { addClasses: ["pron"], addRoles: ["pron", "noun"] },
    "hum-se": { addClasses: ["pron"], addRoles: ["pron", "noun"] },
    "ito-se": { addClasses: ["pron"], addRoles: ["pron", "noun"] },
    "dan": { addClasses: ["conj"], addRoles: ["conj"] },
    "xude": { addClasses: ["v.mod"], addRoles: ["mood", "verb", "particle"] },
    "dara": { addClasses: ["prep"], addRoles: ["prep"] },
    "anik": { addClasses: ["det"], addRoles: ["det", "adj"] },
    "poku": { addClasses: ["det"], addRoles: ["det", "adj"] },
    "asua": { addClasses: ["adj"], addRoles: ["adj", "noun"] }
  };

  /* Grammar-attested words not currently listed in word-list.csv. */
  var GRAMMAR_EXTRA_WORDS = {
    "duara": { classes: ["prep"], roles: ["prep"], gloss: "by (passive agent; Grammar Ch. 6)" },
    "kunda": { classes: ["conj"], roles: ["conj"], gloss: "temporal conjunction (Grammar Ch. 9)" }
  };

  /* Non-Baseyu Globasa and English function words verified NOT to exist in BASEYU_WORDS. */
  var INTERFERENCE_MAP = {
    /* Globasa -> Baseyu */
    "le": "da",
    "xa": "va",
    "hu": "yan",
    "plu": "ni",
    "cel": "a / pora",
    "fal": "dara",
    "ger": "wude",
    "am": "e",
    "misu": "miyo",
    "yusu": "tuyo",
    "tesu": "tayo",
    "imisu": "noso",
    "etesu": "humo",
    "imi": "nos",
    "ete": "hum",
    "oto": "hum",
    "jaxa": "va",
    "hin": "dis",
    "moy": "ala / kada",
    "alo": "adero",
    "kete": "kem",
    /* English -> Baseyu */
    "the": "(omit — Baseyu has no articles)",
    "and": "i",
    "not": "na",
    "is": "es",
    "are": "es",
    "was": "da es",
    "were": "da es",
    "will": "va",
    "with": "ko",
    "from": "de",
    "that": "dat / yan",
    "this": "dis",
    "have": "ave",
    "has": "ave",
    "had": "da ave",
    "does": "(omit — use main verb directly)",
    "did": "da"
  };

  var VERB_PARTICLES = makeSet([
    "da", "va", "dulu", "vu", "zai", "ja", "sap", "wude", "xude", "kude", "kan", "be"
  ]);

  var DANGLING_PARTICLES = makeSet([
    "da", "va", "dulu", "vu", "zai", "sap", "be", "wude", "xude", "kude"
  ]);

  var TENSE_CONFLICTS = {
    "da|va": "Cannot combine past 'da' with future 'va'.",
    "va|da": "Cannot combine future 'va' with past 'da'.",
    "da|dulu": "Cannot combine past 'da' with distant past 'dulu'.",
    "dulu|da": "Cannot combine distant past 'dulu' with past 'da'.",
    "va|dulu": "Cannot combine future 'va' with distant past 'dulu'.",
    "dulu|va": "Cannot combine distant past 'dulu' with future 'va'.",
    "vu|va": "Cannot combine imminent past 'vu' with future 'va'.",
    "va|vu": "Cannot combine future 'va' with imminent past 'vu'.",
    "sap|da": "Cannot combine imminent future 'sap' with past 'da'.",
    "da|sap": "Cannot combine past 'da' with imminent future 'sap'.",
    "vu|sap": "Cannot combine imminent past 'vu' with imminent future 'sap'.",
    "sap|vu": "Cannot combine imminent future 'sap' with imminent past 'vu'."
  };

  var ZAI_BEFORE_FORBIDDEN = makeSet([
    "da", "va", "dulu", "ja", "vu", "sap", "wude", "xude", "kude"
  ]);

  var PLURAL_NUMERALS = makeSet([
    "dua", "san", "epat", "lima", "sis", "saba", "ata", "tisa",
    "das", "sat", "elfu", "milon", "bilon"
  ]);

  var PREDETERMINERS = makeSet(["ala", "uba"]);
  var DETERMINERS_AFTER_PREDET = makeSet([
    "dis", "dat", "un", "miyo", "tuyo", "tayo", "noso", "voso", "humo", "itoyo"
  ]);

  var DANGLING_PREPS = makeSet([
    "de", "ko", "pora", "beza", "abura", "entaro", "ubera", "fi", "an", "via", "anti"
  ]);

  var CLAUSE_BOUNDARY_WORDS = makeSet([
    "i", "dan", "o", "karan", "pos", "kabela", "agar", "miama", "asi", "cewa", "yan"
  ]);

  var FORBIDDEN_CODAS = makeSet(["v", "y", "w", "x", "j", "h", "c"]);

  var PRONOUNS_CORE = makeSet([
    "mi", "tu", "ta", "nos", "vos", "hum", "ito", "dis", "dat", "kem", "jen-se",
    "mi-se", "tu-se", "ta-se", "nos-se", "vos-se", "hum-se", "ito-se"
  ]);

  var POSSESSIVES = makeSet([
    "miyo", "tuyo", "tayo", "noso", "voso", "humo", "itoyo", "huyo"
  ]);

  var VOWEL_RE = /[aeiou]/i;
  var NON_ASCII_LETTER_RE = /[^\x00-\x7F]/;
  var LATIN_UNICODE_LETTER_RE = /[\u00C0-\u024F\u1E00-\u1EFF]/;
  var ACRONYM_RE = /^\.[A-Z]{2,}\.$/;
  var PAREN_PREFIX_AFFIX_RE = /^([a-z]+)\(([a-z]+)\)$/;
  var PAREN_SUFFIX_AFFIX_RE = /^\(([a-z]+)\)([a-z]+)$/;
  var MAX_DECOMPOSE_DEPTH = 2;

  /* Derived class map for productive Baseyu affixes (Grammar Ch. 12). */
  var SUFFIX_TARGET_CLASS = {
    "-(a)bil": "adj",
    "-(a)jen": "n",
    "-(a)jia": "n",
    "-(a)ne": "adj",
    "-(e)do": "adj",
    "-(e)mo": "adv",
    "-(e)re": "n",
    "-(e)ria": "n",
    "-(e)yu": "n",
    "-(i)du": "n",
    "-(i)ji": "n",
    "-(i)loji": "n",
    "-(i)sem": "n",
    "-(i)xa": "n",
    "-(i)za": "v",
    "-(i)zan": "n",
    "-(o)wala": "n",
    "-(y)et": "n",
    "-(y)i": "adj",
    "-(y)ia": "n",
    "-(y)is": "n",
    "-(a)fobia": "n",
    "-(a)fono": "n",
    "-(a)holik": "n"
  };

  var PREFIX_TARGET_CLASS = {
    "pag(u)-": "n",
    "u(w)-": "n",
    "ma(h)-": "n"
  };

  function rolesFromClasses(classes, wordLow) {
    var roles = Object.create(null);
    for (var i = 0; i < classes.length; i += 1) {
      var cls = classes[i];
      var parts = cls.split(";");
      for (var j = 0; j < parts.length; j += 1) {
        var p = parts[j].trim();
        if (p === "n") roles.noun = true;
        else if (p === "v") roles.verb = true;
        else if (p === "v.mod") { roles.verb = true; roles.mood = true; }
        else if (p === "adj") roles.adj = true;
        else if (p === "adv") roles.adv = true;
        else if (p === "pron") { roles.pron = true; roles.noun = true; }
        else if (p === "det") roles.det = true;
        else if (p === "prep") roles.prep = true;
        else if (p === "conj") roles.conj = true;
        else if (p === "particle") roles.particle = true;
        else if (p === "interj") roles.interj = true;
      }
    }
    if (has(PRONOUNS_CORE, wordLow)) { roles.pron = true; roles.noun = true; }
    if (has(POSSESSIVES, wordLow)) { roles.poss = true; roles.det = true; }
    return roles;
  }

  function expandAffixForms(rawHead, isPrefix) {
    var body = isPrefix ? rawHead.slice(0, -1) : rawHead.slice(1);
    var m = isPrefix ? PAREN_PREFIX_AFFIX_RE.exec(body) : PAREN_SUFFIX_AFFIX_RE.exec(body);
    if (m) {
      return isPrefix ? [m[1] + m[2], m[1]] : [m[1] + m[2], m[2]];
    }
    return [body];
  }

  function pushUniqueAffix(list, seen, raw, text, targetClass) {
    var key = raw + "\0" + text;
    if (!text || seen[key]) return;
    seen[key] = true;
    list.push({ raw: raw, text: text, targetClass: targetClass || null });
  }

  /* ------------------------------------------------------------- index API */

  function buildIndex(wordsPayload) {
    var payload = wordsPayload || (typeof window !== "undefined" ? window.BASEYU_WORDS : null);
    var entries = payload && Array.isArray(payload.entries) ? payload.entries : [];
    var byWord = Object.create(null);
    var classesByWord = Object.create(null);
    var maxWords = 1;
    var prefixes = [];
    var suffixes = [];
    var seenP = Object.create(null);
    var seenS = Object.create(null);

    for (var i = 0; i < entries.length; i += 1) {
      var entry = entries[i];
      if (!entry || !entry[0]) continue;
      var word = String(entry[0]).trim();
      var low = word.toLowerCase();
      var cls = String(entry[1] || "").trim();
      var cat = String(entry[3] || "").trim();

      if (!byWord[low]) byWord[low] = [];
      byWord[low].push(entry);

      if (!classesByWord[low]) classesByWord[low] = [];
      if (cls && classesByWord[low].indexOf(cls) === -1) classesByWord[low].push(cls);

      var wc = low.split(/\s+/).length;
      if (wc > maxWords) maxWords = wc;

      if (cat === "affix" && low.indexOf(" ") === -1) {
        if (low.charAt(low.length - 1) === "-") {
          var pForms = expandAffixForms(low, true);
          for (var pf = 0; pf < pForms.length; pf += 1) {
            pushUniqueAffix(prefixes, seenP, low, pForms[pf], PREFIX_TARGET_CLASS[low]);
          }
        } else if (low.charAt(0) === "-") {
          var sForms = expandAffixForms(low, false);
          for (var sf = 0; sf < sForms.length; sf += 1) {
            pushUniqueAffix(suffixes, seenS, low, sForms[sf], SUFFIX_TARGET_CLASS[low]);
          }
        }
      }
    }

    /* Grammar Ch. 12 also lists adi(y)- alongside CSV ad(i)-. */
    pushUniqueAffix(prefixes, seenP, "adi(y)-", "adiy", null);
    pushUniqueAffix(prefixes, seenP, "adi(y)-", "adi", null);

    prefixes.sort(function (a, b) { return b.text.length - a.text.length; });
    suffixes.sort(function (a, b) { return b.text.length - a.text.length; });

    return {
      byWord: byWord,
      classesByWord: classesByWord,
      maxWords: maxWords,
      prefixes: prefixes,
      suffixes: suffixes,
      infoCache: Object.create(null)
    };
  }

  var cachedDefaultIndex = null;
  var cachedDefaultPayload = null;

  function defaultIndex() {
    var payload = typeof window !== "undefined" ? window.BASEYU_WORDS : null;
    if (!cachedDefaultIndex || cachedDefaultPayload !== payload) {
      cachedDefaultPayload = payload;
      cachedDefaultIndex = buildIndex(payload);
    }
    return cachedDefaultIndex;
  }

  function hasNonAffixEntry(index, low) {
    var list = index.byWord[low];
    if (!list || !list.length) return false;
    for (var i = 0; i < list.length; i += 1) {
      if (list[i][3] !== "affix") return true;
    }
    return false;
  }

  function exactInfo(low, index) {
    if (hasNonAffixEntry(index, low)) {
      var classes = (index.classesByWord[low] || []).slice();
      var ov = CSV_CLASS_OVERRIDES[low];
      if (ov && ov.addClasses) {
        for (var i = 0; i < ov.addClasses.length; i += 1) {
          if (classes.indexOf(ov.addClasses[i]) === -1) classes.push(ov.addClasses[i]);
        }
      }
      var roles = rolesFromClasses(classes, low);
      if (ov && ov.addRoles) {
        for (var r = 0; r < ov.addRoles.length; r += 1) roles[ov.addRoles[r]] = true;
      }
      return { known: true, source: "dict", classes: classes, roles: roles };
    }
    if (GRAMMAR_EXTRA_WORDS[low]) {
      var ex = GRAMMAR_EXTRA_WORDS[low];
      var exRoles = rolesFromClasses(ex.classes, low);
      for (var er = 0; er < ex.roles.length; er += 1) exRoles[ex.roles[er]] = true;
      return { known: true, source: "grammar", classes: ex.classes.slice(), roles: exRoles };
    }
    return null;
  }

  function deriveRecursive(low, index, depth) {
    if (!low || depth > MAX_DECOMPOSE_DEPTH) return null;

    if (depth > 0 && low.length >= 2) {
      var exact = exactInfo(low, index);
      if (exact) {
        return { info: exact, chain: [{ kind: "root", text: low }] };
      }
    }

    if (low.length < 4) return null;

    var i, p, s, sub, cls, roles;
    for (i = 0; i < index.prefixes.length; i += 1) {
      p = index.prefixes[i];
      if (low.length >= p.text.length + 2 && low.indexOf(p.text) === 0) {
        sub = deriveRecursive(low.slice(p.text.length), index, depth + 1);
        if (sub) {
          cls = p.targetClass ? [p.targetClass] : sub.info.classes.slice();
          roles = p.targetClass ? rolesFromClasses(cls, low) : copyMap(sub.info.roles);
          return {
            info: { known: true, source: "derived", classes: cls, roles: roles },
            chain: [{ kind: "prefix", text: p.raw }].concat(sub.chain)
          };
        }
      }
    }

    for (i = 0; i < index.suffixes.length; i += 1) {
      s = index.suffixes[i];
      if (low.length >= s.text.length + 2 && low.slice(-s.text.length) === s.text) {
        sub = deriveRecursive(low.slice(0, -s.text.length), index, depth + 1);
        if (sub) {
          cls = s.targetClass ? [s.targetClass] : sub.info.classes.slice();
          roles = s.targetClass ? rolesFromClasses(cls, low) : copyMap(sub.info.roles);
          return {
            info: { known: true, source: "derived", classes: cls, roles: roles },
            chain: sub.chain.concat([{ kind: "suffix", text: s.raw }])
          };
        }
      }
    }

    return null;
  }

  function inferWordInfo(rawWord, index) {
    var idx = index || defaultIndex();
    var trimmed = String(rawWord == null ? "" : rawWord).trim();
    if (!trimmed) return { known: false, source: "unknown", classes: [], roles: Object.create(null) };

    if (ACRONYM_RE.test(trimmed)) {
      var acrRoles = Object.create(null);
      acrRoles.noun = true;
      return { known: true, source: "acronym", classes: ["n"], roles: acrRoles };
    }

    var low = trimmed.toLowerCase();
    if (idx.infoCache[low]) return idx.infoCache[low];

    var exact = exactInfo(low, idx);
    if (exact) {
      idx.infoCache[low] = exact;
      return exact;
    }

    /* Hyphenated compounds & reduplicated emphatic adjectives (e.g., kuxi-kuxi, kuzin-sala, mi-se). */
    if (low.indexOf("-") !== -1) {
      var parts = low.split("-");
      var allValid = parts.length >= 2;
      var partInfos = [];
      for (var pi = 0; pi < parts.length; pi += 1) {
        var part = parts[pi];
        if (!part) { allValid = false; break; }
        var pInfo = exactInfo(part, idx);
        if (!pInfo) {
          var dPart = deriveRecursive(part, idx, 0);
          pInfo = dPart ? dPart.info : null;
        }
        if (!pInfo) { allValid = false; break; }
        partInfos.push(pInfo);
      }
      if (allValid) {
        var isRedup = parts.length === 2 && parts[0] === parts[1];
        var headInfo = partInfos[partInfos.length - 1];
        var compClasses = isRedup ? ["adj"] : headInfo.classes.slice();
        var compRoles = isRedup ? rolesFromClasses(["adj"], low) : copyMap(headInfo.roles);
        var compResult = {
          known: true,
          source: isRedup ? "reduplication" : "compound",
          classes: compClasses,
          roles: compRoles
        };
        idx.infoCache[low] = compResult;
        return compResult;
      }
    }

    /* Productive affix derivations (up to depth 2). */
    var derived = deriveRecursive(low, idx, 0);
    if (derived) {
      derived.info.chain = derived.chain;
      idx.infoCache[low] = derived.info;
      return derived.info;
    }

    var unk = { known: false, source: "unknown", classes: [], roles: Object.create(null) };
    idx.infoCache[low] = unk;
    return unk;
  }

  /* --------------------------------------------------- corpus & text utils */

  function stripBaseyuMarkers(text) {
    return String(text == null ? "" : text).replace(/\{\{(.+?)\}\}/g, "$1");
  }

  function cleanTextMarkdown(raw) {
    var lines = normalizeNewlines(raw).split("\n");
    var out = [];
    for (var i = 0; i < lines.length; i += 1) {
      var line = lines[i];
      var trimmed = line.trim();
      if (!trimmed) { out.push(""); continue; }
      if (trimmed.indexOf("#") === 0) continue;
      if (trimmed.indexOf("> Source:") === 0) continue;
      /* Skip standalone Roman numeral section markers or page numbers from PDF extraction. */
      if (/^[IVXLCDM]+$/.test(trimmed)) continue;
      if (/^\d+$/.test(trimmed)) continue;
      out.push(trimmed);
    }
    return out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  }

  function extractBaseyuPhrases(raw) {
    var lines = normalizeNewlines(raw).split("\n");
    /* Join wrapped phrase continuation lines first */
    var blocks = [];
    var cur = "";
    for (var i = 0; i < lines.length; i += 1) {
      var t = lines[i].trim();
      if (!t || t.indexOf("#") === 0 || t.indexOf("> Source:") === 0) {
        if (cur) { blocks.push(cur); cur = ""; }
        continue;
      }
      cur = cur ? (cur + " " + t) : t;
    }
    if (cur) blocks.push(cur);

    var phrases = [];
    for (var b = 0; b < blocks.length; b += 1) {
      var blk = blocks[b];
      var sep = blk.indexOf(" - ");
      if (sep === -1) continue;
      var rhs = blk.slice(sep + 3).trim();
      if (!rhs) continue;
      /* Remove English parenthetical annotations like (Casual), (Polite), (informal) */
      rhs = rhs.replace(/\([^)]*\)/g, " ").replace(/\.\.\./g, " ").replace(/\s+/g, " ").trim();
      /* Split alternative phrasings separated by "/" */
      var alts = rhs.split("/");
      for (var a = 0; a < alts.length; a += 1) {
        var cleaned = alts[a].replace(/\s+/g, " ").trim();
        if (cleaned && /[A-Za-z]/.test(cleaned)) {
          phrases.push(cleaned);
        }
      }
    }
    return phrases;
  }

  /* -------------------------------------------- sentence & token splitting */

  function splitSentences(text) {
    var normalized = normalizeNewlines(text);
    var results = [];
    var start = 0;
    var i = 0;
    var len = normalized.length;

    while (i < len) {
      var ch = normalized.charAt(i);
      if (ch === "\n") {
        if (i + 1 < len && normalized.charAt(i + 1) === "\n") {
          var chunk = normalized.slice(start, i);
          if (/\S/.test(chunk)) {
            results.push({ text: chunk, start: start, end: i });
          }
          while (i < len && normalized.charAt(i) === "\n") i += 1;
          start = i;
          continue;
        }
      }
      if (ch === "." || ch === "!" || ch === "?") {
        /* Skip Baseyu acronyms like .KJ. */
        if (ch === "." && i + 3 < len && /^[A-Z]{2,}\./.test(normalized.slice(i + 1))) {
          var acrEnd = normalized.indexOf(".", i + 1);
          if (acrEnd !== -1) { i = acrEnd + 1; continue; }
        }
        /* Include closing quotes/brackets attached to sentence terminator */
        var endPos = i + 1;
        while (endPos < len && /["'\u201d\u2019)\]]/.test(normalized.charAt(endPos))) {
          endPos += 1;
        }
        var nextCh = endPos < len ? normalized.charAt(endPos) : "";
        if (nextCh === "" || /\s/.test(nextCh)) {
          var seg = normalized.slice(start, endPos);
          if (/\S/.test(seg)) {
            results.push({ text: seg, start: start, end: endPos });
          }
          i = endPos;
          while (i < len && /[ \t]/.test(normalized.charAt(i))) i += 1;
          start = i;
          continue;
        }
      }
      i += 1;
    }

    if (start < len) {
      var tail = normalized.slice(start, len);
      if (/\S/.test(tail)) {
        results.push({ text: tail, start: start, end: len });
      }
    }
    return results;
  }

  var TOKEN_RE = /\.[A-Z]{2,}\.|[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:-[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*|[.,!?;:\u2014\u2013"'\u201c\u201d\u2018\u2019()[\]]/g;

  function tokenizeSentence(sentenceText, baseOffset) {
    var base = typeof baseOffset === "number" ? baseOffset : 0;
    var out = [];
    TOKEN_RE.lastIndex = 0;
    var m;
    while ((m = TOKEN_RE.exec(sentenceText)) !== null) {
      var raw = m[0];
      var isWord = raw.charAt(0) === "." && ACRONYM_RE.test(raw) || /^[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]/.test(raw);
      out.push({
        raw: raw,
        low: raw.toLowerCase(),
        isWord: isWord,
        isPunct: !isWord,
        isAcronym: ACRONYM_RE.test(raw),
        isCap: /^[A-Z]/.test(raw),
        start: base + m.index,
        end: base + m.index + raw.length
      });
    }
    return out;
  }

  /* --------------------------------------------------- phonotactic checks */

  function isNumeralWord(low) {
    if (has(PLURAL_NUMERALS, low)) return true;
    if (low.indexOf("-") !== -1) {
      var parts = low.split("-");
      var allNum = true;
      for (var i = 0; i < parts.length; i += 1) {
        if (parts[i] !== "un" && parts[i] !== "zero" && !has(PLURAL_NUMERALS, parts[i])) {
          allNum = false;
          break;
        }
      }
      if (allNum && parts.length >= 2) return true;
    }
    return false;
  }

  function hasClusterViolation(low) {
    if (!low || low.length < 2) return false;
    var parts = low.split("-");
    for (var p = 0; p < parts.length; p += 1) {
      var seg = parts[p];
      if (!seg) continue;
      /* Check consonant runs using Baseyu's vowel set a, e, i, o, u (y is always consonant). */
      var runs = seg.match(/[^aeiou]+/g) || [];
      for (var r = 0; r < runs.length; r += 1) {
        if (runs[r].length >= 3) return true;
      }
      if (/^[^aeiou]{2,}/.test(seg)) return true;
      if (/[^aeiou]{2,}$/.test(seg)) return true;
    }
    return false;
  }

  /* ------------------------------------------------------------ validation */

  function makeDiag(ruleId, token, message, suggestion, sentenceText, lineStarts, fullText) {
    var rule = RULE_MAP[ruleId] || { id: ruleId, severity: "S2", category: "general", source: "" };
    var start = token && typeof token.start === "number" ? token.start : 0;
    var end = token && typeof token.end === "number" ? token.end : start;
    var lc = lineStarts ? offsetToLineCol(lineStarts, start) : { line: 1, col: start + 1 };
    var lineText = (fullText != null && lineStarts) ? lineTextAt(fullText, lineStarts, lc.line) : sentenceText;
    return {
      rule: rule.id,
      severity: rule.severity,
      category: rule.category,
      message: message,
      suggestion: suggestion || null,
      span: token ? token.raw : "",
      sentence: sentenceText,
      start: start,
      end: end,
      line: lc.line,
      col: lc.col,
      lineText: lineText,
      source: rule.source
    };
  }

  function validateSentenceTokens(tokens, sentenceText, index, options, lineStarts, fullText) {
    var opts = options || {};
    var checkLexicon = opts.checkLexicon !== false;
    var diags = [];
    var flaggedOrtho = Object.create(null);

    /* Extract word-only sequence with original token indexes for syntactic rules */
    var words = [];
    var hasYan = false;
    var hasKahan = false;
    var hasQuestionMark = false;
    for (var ti = 0; ti < tokens.length; ti += 1) {
      if (tokens[ti].raw === "?") hasQuestionMark = true;
      if (tokens[ti].isWord) {
        if (tokens[ti].low === "yan") hasYan = true;
        if (tokens[ti].low === "kahan") hasKahan = true;
        words.push({ tok: tokens[ti], idx: ti, info: inferWordInfo(tokens[ti].raw, index) });
      }
    }

    /* 1. Orthography & phonotactics & interference */
    for (var wi = 0; wi < words.length; wi += 1) {
      var w = words[wi].tok;
      var info = words[wi].info;
      var isSentenceStart = wi === 0;
      var isProperMidSentence = !isSentenceStart && w.isCap && !w.isAcronym;

      if (w.low.indexOf("q") !== -1) {
        diags.push(makeDiag("ortho-forbidden-letter-q", w,
          "'" + w.raw + "' contains 'q', which is not in Baseyu's 25-letter alphabet.",
          "Replace 'q' with 'k' or 'ku' (e.g., kuasi, ki).", sentenceText, lineStarts, fullText));
        flaggedOrtho[w.start] = true;
        continue;
      }

      if (NON_ASCII_LETTER_RE.test(w.raw) && LATIN_UNICODE_LETTER_RE.test(w.raw)) {
        diags.push(makeDiag("ortho-non-ascii-letter", w,
          "'" + w.raw + "' contains a non-ASCII/accented letter not used in Baseyu.",
          "Use only plain ASCII letters (A-P, R-Z).", sentenceText, lineStarts, fullText));
        flaggedOrtho[w.start] = true;
        continue;
      }

      if (!info.known && !w.isAcronym && INTERFERENCE_MAP[w.low]) {
        var repl = INTERFERENCE_MAP[w.low];
        diags.push(makeDiag("lex-globasa-interference", w,
          "'" + w.raw + "' is not a Baseyu word (looks like Globasa/English interference).",
          "Use " + repl + ".", sentenceText, lineStarts, fullText));
        flaggedOrtho[w.start] = true;
        continue;
      }

      if (!info.known && !isProperMidSentence && !w.isAcronym && VOWEL_RE.test(w.low)) {
        var lastCh = w.low.charAt(w.low.length - 1);
        if (has(FORBIDDEN_CODAS, lastCh)) {
          diags.push(makeDiag("ortho-forbidden-coda", w,
            "'" + w.raw + "' ends in '" + lastCh + "', which cannot close a Baseyu syllable.",
            "Baseyu syllables cannot end in v, y, w, x, j, h, or c.", sentenceText, lineStarts, fullText));
          flaggedOrtho[w.start] = true;
          continue;
        }
        if (hasClusterViolation(w.low)) {
          diags.push(makeDiag("ortho-consonant-cluster", w,
            "'" + w.raw + "' violates Baseyu (C)V(C) syllable structure.",
            "Break consonant clusters with a vowel or check spelling in the dictionary.", sentenceText, lineStarts, fullText));
          flaggedOrtho[w.start] = true;
          continue;
        }
      }

      if (checkLexicon && !info.known && !isProperMidSentence && !flaggedOrtho[w.start]) {
        /* Also accept capitalized sentence-start words if they look like proper names? No — flag them as S2 so LLMs catch typos. */
        diags.push(makeDiag("lex-unknown-word", w,
          "'" + w.raw + "' is not in the Baseyu dictionary or recognized derivations.",
          "Verify spelling with tools/baseyu/lookup_words.mjs.", sentenceText, lineStarts, fullText));
      }
    }

    /* 2. Verb phrase rules */
    for (wi = 0; wi < words.length; wi += 1) {
      var cur = words[wi].tok;
      var curIdx = words[wi].idx;
      var nextObj = wi + 1 < words.length ? words[wi + 1] : null;
      var prevObj = wi > 0 ? words[wi - 1] : null;
      var nextTok = curIdx + 1 < tokens.length ? tokens[curIdx + 1] : null;
      var prevTok = curIdx > 0 ? tokens[curIdx - 1] : null;
      var sameClauseNext = Boolean(nextObj && nextObj.idx === curIdx + 1);
      var sameClausePrev = Boolean(prevObj && prevObj.idx === curIdx - 1);

      /* na after tense/aspect/mood/passive particle */
      if (has(VERB_PARTICLES, cur.low) && sameClauseNext && nextObj.tok.low === "na") {
        diags.push(makeDiag("vp-na-after-tense", nextObj.tok,
          "Negation 'na' must precede '" + cur.raw + "' ('na " + cur.low + "', not '" + cur.low + " na').",
          "Move 'na' before '" + cur.raw + "'.", sentenceText, lineStarts, fullText));
      }

      /* Duplicate, conflicting, or misordered particle stacks */
      if (sameClauseNext && has(VERB_PARTICLES, nextObj.tok.low)) {
        var a = cur.low;
        var b = nextObj.tok.low;
        if (has(VERB_PARTICLES, a) && a === b) {
          diags.push(makeDiag("vp-invalid-tense-stack", nextObj.tok,
            "Repeated verb particle '" + a + " " + b + "'.",
            "Keep only one '" + a + "'.", sentenceText, lineStarts, fullText));
        } else if (TENSE_CONFLICTS[a + "|" + b]) {
          diags.push(makeDiag("vp-invalid-tense-stack", nextObj.tok,
            TENSE_CONFLICTS[a + "|" + b],
            "Remove one of the conflicting tense/aspect particles.", sentenceText, lineStarts, fullText));
        } else if (a === "zai" && has(ZAI_BEFORE_FORBIDDEN, b)) {
          diags.push(makeDiag("vp-invalid-tense-stack", nextObj.tok,
            "Continuous marker 'zai' must follow '" + b + "' ('" + b + " zai', not 'zai " + b + "').",
            "Place '" + b + "' before 'zai'.", sentenceText, lineStarts, fullText));
        }
      }
      if (cur.low === "na" && sameClauseNext && nextObj.tok.low === "na") {
        diags.push(makeDiag("vp-invalid-tense-stack", nextObj.tok,
          "Repeated negation particle 'na na'.",
          "Use a single 'na'.", sentenceText, lineStarts, fullText));
      }

      /* Negative imperative: e na -> ne */
      if (cur.low === "e" && sameClauseNext && nextObj.tok.low === "na") {
        diags.push(makeDiag("vp-imperative-negation", cur,
          "Use 'ne' instead of 'e na' for negative imperatives.",
          "Start the command with 'Ne' (e.g., 'Ne kula dat!').", sentenceText, lineStarts, fullText));
      }

      /* Negative imperative particle 'ne' placed mid-clause */
      if (cur.low === "ne") {
        var atClauseStart = wi === 0 ||
          (prevTok && prevTok.isPunct && /[,;:\u2014\u2013"'\u201c\u2018(.!?]/.test(prevTok.raw)) ||
          (sameClausePrev && has(CLAUSE_BOUNDARY_WORDS, prevObj.tok.low));
        if (!atClauseStart) {
          diags.push(makeDiag("vp-ne-position", cur,
            "'ne' is the negative imperative particle and belongs at the start of a command.",
            "Use 'na' for declarative negation, or move 'Ne' to the start of the imperative clause.", sentenceText, lineStarts, fullText));
        }
      }

      /* Interjection 'no' used before a verb or verb particle */
      if (cur.low === "no" && sameClauseNext) {
        var nxt = nextObj.tok.low;
        var isNextPred = has(VERB_PARTICLES, nxt) || (nextObj.info.known && nextObj.info.roles.verb && !nextObj.info.roles.interj);
        if (isNextPred) {
          diags.push(makeDiag("vp-no-as-verb-negation", cur,
            "Use negation particle 'na' (not interjection 'no') before verbs and verb particles.",
            "Replace '" + cur.raw + "' with 'na'.", sentenceText, lineStarts, fullText));
        }
      }

      /* Dangling pre-verbal particle at sentence end */
      if (has(DANGLING_PARTICLES, cur.low) && wi === words.length - 1) {
        diags.push(makeDiag("vp-dangling-particle", cur,
          "Pre-verbal particle '" + cur.raw + "' has no following verb.",
          "Add the main verb after '" + cur.raw + "'.", sentenceText, lineStarts, fullText));
      }

      /* 3. Noun phrase rules */
      if (cur.low === "ni" && sameClauseNext && isNumeralWord(nextObj.tok.low) && nextObj.tok.low !== "un" && nextObj.tok.low !== "zero") {
        diags.push(makeDiag("np-ni-with-numeral", cur,
          "Plural particle 'ni' is not used with cardinal number '" + nextObj.tok.raw + "'.",
          "Remove 'ni' (e.g., '" + nextObj.tok.raw + " doma').", sentenceText, lineStarts, fullText));
      }
      if (isNumeralWord(cur.low) && cur.low !== "un" && cur.low !== "zero" && sameClauseNext && nextObj.tok.low === "ni") {
        diags.push(makeDiag("np-ni-with-numeral", nextObj.tok,
          "Redundant plural particle 'ni' after cardinal number '" + cur.raw + "'.",
          "Remove 'ni' when the noun is already counted by a number > 1.", sentenceText, lineStarts, fullText));
      }

      if (has(DETERMINERS_AFTER_PREDET, cur.low) && sameClauseNext && has(PREDETERMINERS, nextObj.tok.low)) {
        diags.push(makeDiag("np-predet-order", cur,
          "Predeterminer '" + nextObj.tok.raw + "' must come before '" + cur.raw + "'.",
          "Reorder as '" + nextObj.tok.low + " " + cur.low + "'.", sentenceText, lineStarts, fullText));
      }

      if (cur.low === "ni" && wi === words.length - 1) {
        diags.push(makeDiag("np-dangling-ni-or-di", cur,
          "Plural particle 'ni' has no following noun.",
          "Place a noun after 'ni' or remove it.", sentenceText, lineStarts, fullText));
      }

      if (cur.low === "di") {
        var nextRaw = nextTok ? nextTok.raw.toLowerCase() : "";
        var okOrdinal = (sameClauseNext && (isNumeralWord(nextRaw) || nextRaw === "un" || nextRaw === "zero" || nextRaw === "ki"));
        if (!okOrdinal) {
          /* Check if the original text has a digit right after 'di' (e.g., kitab di 2) */
          var afterEnd = cur.end - (tokens.length ? 0 : 0);
          var hasDigitAfter = fullText ? /^\s+\d/.test(fullText.slice(afterEnd)) : false;
          if (!hasDigitAfter) {
            diags.push(makeDiag("np-dangling-ni-or-di", cur,
              "Ordinal particle 'di' must be followed by a numeral (e.g., kitab di un).",
              "Add a cardinal number after 'di'.", sentenceText, lineStarts, fullText));
          }
        }
      }

      /* 4. Clause & punctuation rules */
      if (wi === words.length - 1) {
        var isExemptFinalDe = cur.low === "de" && hasKahan && hasQuestionMark;
        if (cur.low === "yan" || (has(DANGLING_PREPS, cur.low) && !isExemptFinalDe)) {
          diags.push(makeDiag("clause-dangling-prep-or-rel", cur,
            "'" + cur.raw + "' appears at the end of the sentence with no following object.",
            "Add the object/clause after '" + cur.raw + "'.", sentenceText, lineStarts, fullText));
        }
      }

      if (cur.low === "ma") {
        var isFinalWord = wi === words.length - 1;
        if (!isFinalWord && nextTok && !nextTok.isPunct) {
          diags.push(makeDiag("clause-question-particle-punct", cur,
            "Yes/no question particle 'ma' belongs at the end of a question.",
            "Move 'ma' to the end of the sentence before '?'.", sentenceText, lineStarts, fullText));
        } else if (isFinalWord && !hasQuestionMark && !opts.poetry && opts.mode !== "poetry") {
          diags.push(makeDiag("clause-question-particle-punct", cur,
            "Question ending with 'ma' is missing a trailing '?'.",
            "End yes/no questions with '?'.", sentenceText, lineStarts, fullText));
        }
      }
    }

    return diags;
  }

  function validateSentence(text, index, options) {
    var idx = index || defaultIndex();
    var cleaned = stripBaseyuMarkers(text);
    var lineStarts = computeLineStarts(cleaned);
    var tokens = tokenizeSentence(cleaned, 0);
    return validateSentenceTokens(tokens, cleaned.trim(), idx, options, lineStarts, cleaned);
  }

  function validateText(text, options) {
    var opts = options || {};
    var idx = opts.index || defaultIndex();
    var normalized = normalizeNewlines(stripBaseyuMarkers(text));
    var lineStarts = computeLineStarts(normalized);
    var rawSentences = splitSentences(normalized);
    var sentences = [];
    var diagnostics = [];

    for (var i = 0; i < rawSentences.length; i += 1) {
      var seg = rawSentences[i];
      var sText = seg.text.trim();
      var tokens = tokenizeSentence(seg.text, seg.start);
      var diags = validateSentenceTokens(tokens, sText, idx, opts, lineStarts, normalized);
      sentences.push({ text: sText, start: seg.start, end: seg.end, diagnostics: diags });
      for (var d = 0; d < diags.length; d += 1) diagnostics.push(diags[d]);
    }

    diagnostics.sort(function (a, b) {
      if (a.start !== b.start) return a.start - b.start;
      if (a.severity !== b.severity) return a.severity === "S1" ? -1 : 1;
      return a.rule.localeCompare(b.rule);
    });

    var summary = { total: diagnostics.length, S1: 0, S2: 0, S3: 0, ok: true };
    for (var k = 0; k < diagnostics.length; k += 1) {
      diagnostics[k].id = "diag-" + k;
      if (diagnostics[k].severity === "S1") summary.S1 += 1;
      else if (diagnostics[k].severity === "S2") summary.S2 += 1;
      else if (diagnostics[k].severity === "S3") summary.S3 += 1;
    }
    summary.ok = summary.S1 === 0;
    return { sentences: sentences, diagnostics: diagnostics, summary: summary };
  }

  /* -------------------------------------------- compiler-style UI helpers */

  function buildRustSnippet(diag) {
    var lineNum = diag && typeof diag.line === "number" ? diag.line : 1;
    var colNum = diag && typeof diag.col === "number" ? diag.col : 1;
    var rawLine = diag && typeof diag.lineText === "string"
      ? diag.lineText
      : (diag && typeof diag.sentence === "string" ? diag.sentence : "");

    var expanded = "";
    var caretCol = 0;
    var targetIdx = Math.max(0, colNum - 1);
    for (var i = 0; i < rawLine.length; i += 1) {
      if (i === targetIdx) caretCol = expanded.length;
      if (rawLine.charAt(i) === "\t") expanded += "  ";
      else expanded += rawLine.charAt(i);
    }
    if (targetIdx >= rawLine.length) caretCol = expanded.length;

    var spanLen = diag && typeof diag.start === "number" && typeof diag.end === "number"
      ? Math.max(1, diag.end - diag.start)
      : (diag && diag.span ? Math.max(1, diag.span.length) : 1);

    var MAX_WIDTH = 96;
    var codeLine = expanded;
    var caretStart = caretCol;
    if (expanded.length > MAX_WIDTH) {
      var winStart = Math.max(0, caretCol - 28);
      var winEnd = Math.min(expanded.length, winStart + MAX_WIDTH);
      if (winEnd - winStart < MAX_WIDTH) winStart = Math.max(0, winEnd - MAX_WIDTH);
      var leftEll = winStart > 0 ? "\u2026" : "";
      var rightEll = winEnd < expanded.length ? "\u2026" : "";
      codeLine = leftEll + expanded.slice(winStart, winEnd) + rightEll;
      caretStart = (caretCol - winStart) + leftEll.length;
    }

    if (caretStart < 0) caretStart = 0;
    if (caretStart >= codeLine.length && codeLine.length > 0) caretStart = codeLine.length - 1;
    var maxCaret = codeLine.length > 0 ? Math.max(1, codeLine.length - caretStart) : 1;
    var caretLen = Math.min(spanLen, maxCaret);
    if (caretLen < 1) caretLen = 1;

    var lineLabel = String(lineNum);
    return {
      line: lineNum,
      col: colNum,
      lineLabel: lineLabel,
      gutterPad: repeatStr(" ", lineLabel.length),
      codeLine: codeLine,
      caretPad: repeatStr(" ", caretStart),
      carets: repeatStr("^", caretLen)
    };
  }

  function renderCheckedLinesHtml(text, diagnostics, escapeHtml) {
    var normalized = normalizeNewlines(text);
    var esc = typeof escapeHtml === "function" ? escapeHtml : defaultEscape;
    var lines = normalized.split("\n");
    var list = Array.isArray(diagnostics) ? diagnostics : [];
    var out = [];
    var offset = 0;

    for (var li = 0; li < lines.length; li += 1) {
      var line = lines[li];
      var lineNum = li + 1;
      var lineStart = offset;
      var lineEnd = offset + line.length;
      offset = lineEnd + 1;

      var hits = [];
      for (var di = 0; di < list.length; di += 1) {
        var d = list[di];
        if (!d) continue;
        if (typeof d.start === "number" && typeof d.end === "number") {
          if (d.start < lineEnd && d.end > lineStart) {
            hits.push({
              diag: d,
              s: Math.max(0, d.start - lineStart),
              e: Math.min(line.length, d.end - lineStart)
            });
          } else if (line.length === 0 && d.line === lineNum) {
            hits.push({ diag: d, s: 0, e: 0 });
          }
        }
      }

      hits.sort(function (a, b) {
        if (a.s !== b.s) return a.s - b.s;
        if (a.diag.severity !== b.diag.severity) return a.diag.severity === "S1" ? -1 : 1;
        return 0;
      });

      var content = "";
      var cursor = 0;
      for (var hi = 0; hi < hits.length; hi += 1) {
        var h = hits[hi];
        if (h.e <= h.s) continue;
        if (h.s < cursor) continue;
        if (h.s > cursor) content += esc(line.slice(cursor, h.s));
        var sevClass = h.diag.severity === "S1" ? "is-s1" : "is-s2";
        var id = h.diag.id || ("diag-" + hi);
        content += '<mark class="reader-diag-mark ' + sevClass + '" tabindex="0" role="button" data-action="reader-focus-diag" data-diag-id="' + esc(id) + '" data-line="' + lineNum + '" data-source="inline" data-diag-rule="' + esc(h.diag.rule) + '" data-diag-severity="' + esc(h.diag.severity) + '" data-diag-message="' + esc(h.diag.message) + '">' + esc(line.slice(h.s, h.e)) + "</mark>";
        cursor = h.e;
      }
      if (cursor < line.length) content += esc(line.slice(cursor));
      if (!line.length) content = "&nbsp;";

      out.push(
        '<div class="reader-check-line" data-line="' + lineNum + '" id="reader-check-line-' + lineNum + '">' +
          '<span class="reader-gutter" aria-hidden="true">' + lineNum + "</span>" +
          '<span class="reader-line-content">' + content + "</span>" +
        "</div>"
      );
    }

    return out.join("");
  }

  /* ---------------------------------------------------------------- export */

  window.BaseyuSyntax = {
    RULES: RULES,
    RULE_MAP: RULE_MAP,
    CSV_CLASS_OVERRIDES: CSV_CLASS_OVERRIDES,
    buildIndex: buildIndex,
    defaultIndex: defaultIndex,
    inferWordInfo: inferWordInfo,
    cleanTextMarkdown: cleanTextMarkdown,
    extractBaseyuPhrases: extractBaseyuPhrases,
    stripBaseyuMarkers: stripBaseyuMarkers,
    splitSentences: splitSentences,
    tokenizeSentence: tokenizeSentence,
    validateSentence: validateSentence,
    validateText: validateText,
    buildRustSnippet: buildRustSnippet,
    renderCheckedLinesHtml: renderCheckedLinesHtml
  };
})();
