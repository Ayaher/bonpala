/* Pure Globasa syntax and spelling validation engine (classic ES5 IIFE).
   Works in both browsers (window.GlobasaSyntax, powered by window.GLOBASA_WORDS)
   and Node tools (tools/syntax-lib.mjs, tools/check_syntax.mjs, tools/test_syntax.mjs).
   Calibrated against Complete Globasa Grammar (Ch. 7-9, 13), author notes
   (including 150 Canonical Sentences), and the official Doxo corpus (resources/globasa/doxo/). */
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

  function defaultEscape(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function repeatStr(ch, count) {
    var out = "";
    for (var i = 0; i < count; i += 1) out += ch;
    return out;
  }

  function padLeft(str, width) {
    var s = String(str);
    while (s.length < width) s = " " + s;
    return s;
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
      description: "Token not recognized in resources/globasa/word-list.csv (only when checkLexicon is enabled).",
      source: "resources/globasa/word-list.csv"
    }
  ];

  var RULE_MAP = Object.create(null);
  for (var ri = 0; ri < RULES.length; ri += 1) RULE_MAP[RULES[ri].id] = RULES[ri];

  /* ----------------------------------------------------------- closed sets */

  /* Upstream word-list.csv nouns mistagged as determiner ("d"). */
  var CSV_DETERMINER_TYPOS = makeSet([
    "duacalundao", "dunyaesfer", "ergodahun", "estoixara",
    "gongawtahta", "kolorpensil", "trafikolumin"
  ]);

  /* Upstream word-list.csv meal compounds mistagged as noun-only `b` (cf. sobayam, axamyam = b.oj). */
  var CSV_VERB_OVERRIDES = makeSet(["midiyam"]);

  var NAMES = makeSet([
    "ana", "beni", "bela", "sam", "tim", "nini", "johan", "oliver", "tom", "musa", "lena", "omar"
  ]);

  var TENSE_MOOD_PARTICLES = makeSet([
    "nun", "le", "xa", "jale", "jaxa", "ger", "am", "na", "u"
  ]);

  var CORE_DETERMINERS = makeSet([
    "hin", "den", "ban", "moy", "nil", "alo", "ke", "sama", "moyun", "moydua", "solun",
    "bannumer", "hinnumer", "dennumer", "kenumer", "moynumer", "nilnumer", "alonumer", "samanumer", "daydennumer",
    "nilkwanti"
  ]);

  var POSSESSIVE_ADJS = makeSet([
    "misu", "yusu", "tesu", "tosu", "imisu", "uyusu", "etesu", "otosu", "sesu", "dasu", "rensu",
    "hinsu", "densu", "bansu", "moysu", "nilsu", "alosu", "samasu", "kesu"
  ]);

  var PRONOUNS = makeSet([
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

  var AUXILIARY_VERBS = makeSet(["abil", "musi", "ingay", "nenabil"]);

  var COPULA_VERBS = makeSet([
    "sen", "sencu", "okocu", "kwasisen", "orecu", "nasacu", "pifucu", "xetocu", "hisicu", "ganjoncu", "xorsen"
  ]);

  var FOCUS_ADVERBS = makeSet([
    "no", "si", "sol", "pia", "hata", "haji", "uje", "dupul", "sipul", "noro", "oro"
  ]);

  var DEGREE_ADVERBS = makeSet([
    "daymo", "godomo", "daydaymo", "maxmo", "minmo", "daymaxmo", "dayminmo",
    "maxim", "minim", "maximummo",
    "multimo", "xosumo", "lilmo", "kufimo", "totalmo", "denmo", "hinmo", "kemo",
    "banmo", "moymo", "nilmo", "alomo", "samamo", "daydenmo", "relativomo"
  ]);

  var STRICT_PREPOSITIONS = makeSet([
    "in", "cel", "tas", "of", "ton", "yon", "per", "bax", "dur", "tem", "fal", "wal",
    "anti", "pas", "ex", "de", "kos", "por", "pro", "intre", "supra", "infra", "tras",
    "wey", "hoy", "finfe", "xorfe", "lefe", "xafe", "fe", "fol", "har", "cis", "el",
    "maxus", "minus", "nenhar", "nenton", "nenyon", "offol", "posfol", "ultra",
    "awfe", "awof", "jalefe", "jaxafe", "xorlefe"
  ]);

  var PREPOSITIONAL_VERBS = makeSet([
    "inya", "exya", "leya", "xaya", "perya", "baxya", "supraya", "infraya",
    "nerya", "teliya", "fronta", "ruke", "midiya", "comen", "kapi", "peda", "byen"
  ]);

  var QUANTIFIER_WORDS = makeSet([
    "multi", "xosu", "plu", "total", "max", "min", "maxori", "minori"
  ]);

  var SUFFIX_CLASS_MAP = {
    mo: ["m"],
    bon: ["t"], bur: ["t"], day: ["t"], do: ["t"], fil: ["t"], kal: ["t"],
    li: ["t"], lil: ["t"], ne: ["t"], ple: ["t"], pul: ["t"], sim: ["t"], yum: ["t"],
    su: ["su s"],
    gi: ["b", "b.oj"], pel: ["b", "b.oj"],
    cu: ["b", "b.nenoj"], sa: ["b", "b.nenoj"],
    bol: ["b"], din: ["b"], dom: ["b"], fon: ["b"], gon: ["b"], ismo: ["b"],
    ista: ["b"], je: ["b"], kef: ["b"], mon: ["b"], tim: ["b"], tul: ["b"],
    xey: ["b"], ya: ["b"], yen: ["b"]
  };

  var CLAUSE_CONJUNCTIONS = makeSet([
    "ki", "hu", "feki", "koski", "celki", "mas", "ji", "or", "nor",
    "eger", "durki", "folki", "leki", "xaki", "ku", "kam", "kama",
    "finfe", "finki", "temki", "walki", "xorki", "xorfe", "jalefe",
    "jaxafe", "xorlefe", "harki", "iji"
  ]);

  var SUBORD_CONJUNCTIONS_BEFORE_HU = makeSet([
    "denloka", "denwatu", "denmaner", "denseba", "denkwanti", "dennumer",
    "moyloka", "moywatu", "moymaner", "moyseba",
    "aloloka", "alowatu", "alomaner",
    "hinloka", "hinwatu", "hinmaner",
    "samaloka", "samawatu", "samamaner",
    "banloka", "banwatu", "banmaner",
    "nilloka", "nilwatu", "nilmaner"
  ]);

  var RESUMPTIVE_WORDS = makeSet([
    "da", "dasu", "denloka", "denwatu", "denmaner", "denseba", "denkwanti", "dennumer"
  ]);

  var VOCATIVE_PRONOUNS = makeSet(["yu", "uyu", "mi", "imi"]);

  var REPORTING_VERBS = makeSet([
    "jixi", "swal", "jawabu", "pala", "loga", "aham", "memori", "wanji",
    "rukone", "ewreka", "xerca", "karar", "jixigi", "sati"
  ]);

  var INTERROGATIVE_CORRELATIVES = makeSet([
    "kete", "keto", "keete", "keoto", "keloka", "kewatu", "keseba",
    "kemaner", "kepul", "kekwanti", "kenumer", "kesu", "kemo"
  ]);

  var INTERROGATIVE_COPULA_WORDS = makeSet(["keloka", "kewatu", "kepul"]);

  var DEMO_INTERROGATIVE_DETS = makeSet(["hin", "den", "ke"]);

  var PURE_DEGREE_ADVS = makeSet(["daymo", "godomo", "daydaymo"]);

  var ALLOWED_DUPLICATES = makeSet([
    "le", "xa", "nun", "daymo", "multi", "day", "lil", "teli", "ner",
    "lao", "xosu", "bardi", "termo", "gao", "bon", "bur", "velosi", "hanman", "ha"
  ]);

  var ALLOWED_TENSE_STACKS = makeSet([
    "nun nun", "nun le", "nun xa",
    "le nun", "le le", "le xa", "le jaxa",
    "xa nun", "xa le", "xa xa",
    "ger le"
  ]);

  var INFINITIVE_PREPS = makeSet(["fe", "dur", "cel", "yon", "por", "wal", "lefe", "xafe", "finfe", "xorfe"]);

  var SENTENCE_ADVERBS = makeSet([
    "no", "si", "sol", "pia", "hata", "haji", "uje", "dupul", "sipul", "noro", "oro",
    "pimpan", "fori", "velosi", "hanman", "sabar", "real", "rili", "ible", "solo", "kweho",
    "nilwatu", "moywatu", "hinwatu", "denwatu", "alowatu", "samawatu", "banwatu",
    "hinmaner", "denmaner", "alomaner", "samamaner", "banmaner", "nilmaner",
    "hinloka", "denloka", "aloloka", "samaloka", "banloka", "nilloka",
    "moyloka", "nadir", "jaldi", "dyer", "nerxali", "kostante", "unyum", "xali", "leli",
    "hatali", "tragedipul", "xansebon", "nundin", "jaledin", "jaxadin", "lilli", "totalmo",
    "perfetomo", "preciso", "tange", "abrupto", "abruto", "foripul", "bardi"
  ]);

  var MODAL_COMPLEMENT_EXCLUDED = makeSet([
    "ki", "hu", "feki", "koski", "celki", "mas", "ji", "or", "nor", "na",
    "tas", "cel", "in", "fe", "of", "ton", "yon", "per", "bax", "tem", "dur", "kom"
  ]);

  var RAW_MWE_LIST = [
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
  ];

  var MULTI_WORD_EXPRESSIONS = [];
  for (var mi = 0; mi < RAW_MWE_LIST.length; mi += 1) {
    MULTI_WORD_EXPRESSIONS.push(RAW_MWE_LIST[mi].split(" "));
  }
  MULTI_WORD_EXPRESSIONS.sort(function (a, b) { return b.length - a.length; });

  /* --------------------------------------------------- index & POS engine */

  function rawCodesFromClassString(classStr) {
    var out = [];
    if (!classStr) return out;
    var parts = String(classStr).split(";");
    for (var i = 0; i < parts.length; i += 1) {
      var trimmed = parts[i].trim().toLowerCase();
      if (!trimmed) continue;
      if (trimmed.indexOf("tabel:") === 0) {
        var subs = trimmed.slice(6).trim().split(/[\s,]+/);
        for (var j = 0; j < subs.length; j += 1) {
          if (subs[j]) out.push(subs[j]);
        }
      } else {
        out.push(trimmed);
      }
    }
    return out;
  }

  function expandClassCodes(mappedClass, classCodesMap) {
    var out = [];
    var seen = Object.create(null);
    var rawList = classCodesMap && classCodesMap[mappedClass]
      ? classCodesMap[mappedClass]
      : [mappedClass];
    for (var i = 0; i < rawList.length; i += 1) {
      var parsed = rawCodesFromClassString(rawList[i]);
      for (var j = 0; j < parsed.length; j += 1) {
        if (!seen[parsed[j]]) {
          seen[parsed[j]] = true;
          out.push(parsed[j]);
        }
      }
    }
    return out;
  }

  function buildIndex(wordsData) {
    var entries = wordsData && Array.isArray(wordsData.entries) ? wordsData.entries : [];
    var classCodesMap = wordsData && wordsData.classCodes ? wordsData.classCodes : null;
    var byWord = Object.create(null);
    var prefixes = [];
    var suffixes = [];
    var seenPrefix = Object.create(null);
    var seenSuffix = Object.create(null);

    for (var i = 0; i < entries.length; i += 1) {
      var entry = entries[i];
      if (!entry || !entry[0]) continue;
      var head = String(entry[0]).trim().toLowerCase();
      if (!head) continue;
      var mappedClass = String(entry[1] || "").trim();
      var gloss = String(entry[2] || "").trim();
      var category = String(entry[3] || "").trim();
      var rawCodes = expandClassCodes(mappedClass, classCodesMap);

      if (head.charAt(0) === "-" && head.length > 1) {
        var sfx = head.slice(1);
        if (!seenSuffix[sfx]) {
          seenSuffix[sfx] = true;
          suffixes.push(sfx);
        }
      } else if (head.charAt(head.length - 1) === "-" && head.length > 1) {
        var pfx = head.slice(0, -1);
        if (!seenPrefix[pfx]) {
          seenPrefix[pfx] = true;
          prefixes.push(pfx);
        }
      } else {
        if (!byWord[head]) {
          byWord[head] = { rawCodes: rawCodes, gloss: gloss, category: category };
        } else {
          // Merge codes across homonyms so all valid roles are preserved
          var existing = byWord[head];
          var codeSeen = Object.create(null);
          for (var e = 0; e < existing.rawCodes.length; e += 1) codeSeen[existing.rawCodes[e]] = true;
          for (var c = 0; c < rawCodes.length; c += 1) {
            if (!codeSeen[rawCodes[c]]) {
              existing.rawCodes.push(rawCodes[c]);
              codeSeen[rawCodes[c]] = true;
            }
          }
          if (gloss && existing.gloss.indexOf(gloss) === -1) {
            existing.gloss = existing.gloss ? existing.gloss + "; " + gloss : gloss;
          }
        }
      }
    }

    prefixes.sort(function (a, b) { return b.length - a.length; });
    suffixes.sort(function (a, b) { return b.length - a.length; });

    return {
      byWord: byWord,
      prefixes: prefixes,
      suffixes: suffixes,
      classifyCache: Object.create(null),
      inferCache: Object.create(null),
      rawInferCache: Object.create(null)
    };
  }

  var cachedDefaultIndex = null;
  var cachedDefaultEntries = null;

  function defaultIndex() {
    var wordsData = typeof window !== "undefined" ? window.GLOBASA_WORDS : null;
    var entries = wordsData && Array.isArray(wordsData.entries) ? wordsData.entries : [];
    if (!cachedDefaultIndex || cachedDefaultEntries !== entries) {
      cachedDefaultEntries = entries;
      cachedDefaultIndex = buildIndex(wordsData);
    }
    return cachedDefaultIndex;
  }

  function classifyToken(lower, index, depth) {
    if (!lower) return null;
    if (has(NAMES, lower)) return "name";
    if (index.byWord[lower]) return "root";
    if (depth > 6) return null;
    if (lower in index.classifyCache) return index.classifyCache[lower];
    index.classifyCache[lower] = null;

    if (lower.indexOf("-") !== -1) {
      var parts = lower.split("-");
      var nonEmpty = [];
      for (var p = 0; p < parts.length; p += 1) {
        if (parts[p]) nonEmpty.push(parts[p]);
      }
      if (nonEmpty.length > 1) {
        var allOk = true;
        for (var q = 0; q < nonEmpty.length; q += 1) {
          if (!classifyToken(nonEmpty[q], index, depth + 1)) { allOk = false; break; }
        }
        if (allOk) {
          index.classifyCache[lower] = "compound";
          return "compound";
        }
      }
    }

    for (var pi = 0; pi < index.prefixes.length; pi += 1) {
      var pfx = index.prefixes[pi];
      if (lower.length > pfx.length + 1 && lower.slice(0, pfx.length) === pfx) {
        if (classifyToken(lower.slice(pfx.length), index, depth + 1)) {
          var pRes = "prefix:" + pfx;
          index.classifyCache[lower] = pRes;
          return pRes;
        }
      }
    }

    for (var si = 0; si < index.suffixes.length; si += 1) {
      var sfx = index.suffixes[si];
      if (lower.length > sfx.length + 1 && lower.slice(lower.length - sfx.length) === sfx) {
        if (classifyToken(lower.slice(0, -sfx.length), index, depth + 1)) {
          var sRes = "suffix:" + sfx;
          index.classifyCache[lower] = sRes;
          return sRes;
        }
      }
    }

    return null;
  }

  function rolesFromCodes(rawCodes, lower) {
    var roles = Object.create(null);
    for (var i = 0; i < rawCodes.length; i += 1) {
      var code = rawCodes[i];
      if (code === "b" || code === "b xfik" || code === "n") {
        roles.noun = true;
      } else if (code === "b.oj" || code === "b.oj.ru" || code === "b.oj xfik") {
        roles.noun = true;
        roles.verb = true;
        roles.v_tr = true;
      } else if (code === "b.nenoj" || code === "b.nenoj xfik" || code === "b.nenoj.p") {
        roles.noun = true;
        roles.verb = true;
        roles.v_intr = true;
      } else if (code === "b.oro" || code.indexOf("b.oro.") === 0) {
        roles.noun = true;
        roles.verb = true;
        roles.v_tr = true;
        roles.v_intr = true;
        roles.v_ambi = true;
      } else if (code === "b.lin" || code === "b.lin.oj") {
        roles.noun = true;
        roles.verb = true;
        roles.v_cop = true;
        if (code === "b.lin.oj") roles.v_tr = true;
      } else if (code === "f.lin") {
        roles.verb = true;
        roles.v_cop = true;
      } else if (code === "f.sah") {
        roles.verb = true;
        roles.v_aux = true;
      } else if (code === "t" || code === "t xfik") {
        roles.adj = true;
        roles.adv = true;
      } else if (code === "m" || code === "m xfik") {
        roles.adv = true;
      } else if (code === "su n") {
        roles.noun = true;
        roles.proper = true;
      } else if (code === "su t") {
        roles.adj = true;
        roles.adv = true;
        roles.proper = true;
      } else if (code === "su s") {
        roles.poss = true;
      } else if (code === "pn" || code === "su pn") {
        roles.pron = true;
        roles.noun = true;
      } else if (code === "num") {
        roles.num = true;
        roles.quant = true;
      } else if (code === "p") {
        roles.prep = true;
      } else if (code === "l") {
        roles.conj = true;
      } else if (code === "par") {
        roles.par = true;
      } else if (code === "il") {
        roles.interj = true;
      } else if (code === "d") {
        if (has(CORE_DETERMINERS, lower)) roles.det = true;
      }
    }
    if (has(PREPOSITIONAL_VERBS, lower)) roles.verb = true;
    if (has(CORE_DETERMINERS, lower)) roles.det = true;
    if (has(POSSESSIVE_ADJS, lower)) roles.poss = true;
    if (has(PRONOUNS, lower)) {
      roles.pron = true;
      roles.noun = true;
    }
    if (has(QUANTIFIER_WORDS, lower)) roles.quant = true;
    if (has(AUXILIARY_VERBS, lower)) {
      roles.verb = true;
      roles.v_aux = true;
    }
    if (has(COPULA_VERBS, lower)) {
      roles.verb = true;
      roles.v_cop = true;
    }
    if (has(TENSE_MOOD_PARTICLES, lower)) roles.par = true;
    if (has(FOCUS_ADVERBS, lower) || has(DEGREE_ADVERBS, lower)) roles.adv = true;
    if (has(STRICT_PREPOSITIONS, lower)) roles.prep = true;
    return roles;
  }

  function inferLowerInfo(lower, index, depth) {
    if (!lower || depth > 6) return null;
    if (lower in index.inferCache) return index.inferCache[lower];
    index.inferCache[lower] = null;

    var result = null;
    var entry = index.byWord[lower];

    // 1. Exact dictionary lookup (with upstream CSV overrides)
    if (entry) {
      var rawCodes = has(CSV_DETERMINER_TYPOS, lower)
        ? ["b"]
        : has(CSV_VERB_OVERRIDES, lower)
          ? ["b.oj"]
          : entry.rawCodes.slice();
      var roles = rolesFromCodes(rawCodes, lower);
      var passive = lower.slice(0, 2) === "be" && lower.length > 3 && entry.category === "derived" && entry.gloss.indexOf("passive") !== -1;
      var hasBCode = false;
      for (var bi = 0; bi < rawCodes.length; bi += 1) {
        if (rawCodes[bi].charAt(0) === "b") { hasBCode = true; break; }
      }
      var durative = lower.slice(0, 2) === "du" && lower.length > 3 && Boolean(index.byWord[lower.slice(2)]) && entry.category === "derived" && hasBCode;
      // Derived du- gerund entries (dudoxo, dudanse, duergo) also serve as durative/habitual verbs (Grammar Ch. 7).
      if (lower.slice(0, 2) === "du" && lower.length > 3 && entry.category === "derived" && index.byWord[lower.slice(2)]) {
        var stemEntry = index.byWord[lower.slice(2)];
        var stemRoles = rolesFromCodes(stemEntry.rawCodes, lower.slice(2));
        if (stemRoles.verb) {
          roles.verb = true;
          durative = true;
        }
      }
      result = {
        lower: lower,
        known: true,
        kind: "root",
        codes: rawCodes,
        roles: roles,
        passive: passive,
        durative: durative,
        baseToken: null,
        baseInfo: null
      };
    } else if (has(NAMES, lower)) {
      result = {
        lower: lower,
        known: true,
        kind: "name",
        codes: ["su n"],
        roles: makeSet(["noun", "proper"]),
        passive: false,
        durative: false,
        baseToken: null,
        baseInfo: null
      };
    } else if (lower.indexOf("-") !== -1) {
      // 2. Hyphenated compound: inherit class/roles from rightmost part if all parts resolve
      var parts = lower.split("-");
      var nonEmpty = [];
      for (var p = 0; p < parts.length; p += 1) {
        if (parts[p]) nonEmpty.push(parts[p]);
      }
      if (nonEmpty.length > 1) {
        var partInfos = [];
        var allKnown = true;
        for (var q = 0; q < nonEmpty.length; q += 1) {
          var pi = inferLowerInfo(nonEmpty[q], index, depth + 1);
          if (!pi || !pi.known) { allKnown = false; break; }
          partInfos.push(pi);
        }
        if (allKnown) {
          var right = partInfos[partInfos.length - 1];
          result = {
            lower: lower,
            known: true,
            kind: "compound",
            codes: right.codes.slice(),
            roles: copyMap(right.roles),
            passive: Boolean(partInfos[0].passive),
            durative: Boolean(partInfos[0].durative),
            baseToken: right.lower,
            baseInfo: right
          };
        }
      }
    }

    // 3. Suffix derivation (longest first)
    if (!result) {
      for (var si = 0; si < index.suffixes.length; si += 1) {
        var sfx = index.suffixes[si];
        if (lower.length > sfx.length + 1 && lower.slice(lower.length - sfx.length) === sfx) {
          var sBase = lower.slice(0, -sfx.length);
          var sBaseInfo = inferLowerInfo(sBase, index, depth + 1);
          if (sBaseInfo && sBaseInfo.known) {
            var sCodes = SUFFIX_CLASS_MAP[sfx] ? SUFFIX_CLASS_MAP[sfx].slice() : sBaseInfo.codes.slice();
            var sRoles = rolesFromCodes(sCodes, lower);
            if (sfx === "ya" && (sBaseInfo.roles.prep || has(STRICT_PREPOSITIONS, sBase))) {
              sRoles.verb = true;
            }
            result = {
              lower: lower,
              known: true,
              kind: "suffix:" + sfx,
              codes: sCodes,
              roles: sRoles,
              passive: sBaseInfo.passive,
              durative: sBaseInfo.durative,
              baseToken: sBase,
              baseInfo: sBaseInfo
            };
            break;
          }
        }
      }
    }

    // 4. Prefix derivation (longest first)
    if (!result) {
      for (var pfi = 0; pfi < index.prefixes.length; pfi += 1) {
        var pfx = index.prefixes[pfi];
        if (lower.length > pfx.length + 1 && lower.slice(0, pfx.length) === pfx) {
          var pBase = lower.slice(pfx.length);
          var pBaseInfo = inferLowerInfo(pBase, index, depth + 1);
          if (pBaseInfo && pBaseInfo.known) {
            var pRoles = copyMap(pBaseInfo.roles);
            var pCodes = pBaseInfo.codes.slice();
            var pPassive = pBaseInfo.passive;
            var pDurative = pBaseInfo.durative;
            if (pfx === "be") {
              pPassive = true;
              if (pBaseInfo.roles.verb) pRoles.verb = true;
            } else if (pfx === "du") {
              pDurative = true;
              pRoles.noun = true;
              pRoles.verb = true;
            } else if (pfx === "se") {
              pRoles.noun = true;
              pRoles.verb = true;
            }
            result = {
              lower: lower,
              known: true,
              kind: "prefix:" + pfx,
              codes: pCodes,
              roles: pRoles,
              passive: pPassive,
              durative: pDurative,
              baseToken: pBase,
              baseInfo: pBaseInfo
            };
            break;
          }
        }
      }
    }

    // 5. Unhyphenated fused compound fallback (POS inference only)
    if (!result && lower.length >= 6) {
      var best = null;
      for (var split = 3; split <= lower.length - 3; split += 1) {
        var left = lower.slice(0, split);
        var rightWord = lower.slice(split);
        if (!index.byWord[rightWord]) continue;
        var leftDict = Boolean(index.byWord[left]);
        var leftOk = leftDict || Boolean(classifyToken(left, index, depth + 1));
        if (!leftOk) continue;
        var score = (leftDict ? 100 : 0) + rightWord.length;
        if (!best || score > best.score) {
          best = { left: left, right: rightWord, score: score };
        }
      }
      if (best) {
        var rightInfo = inferLowerInfo(best.right, index, depth + 1);
        if (rightInfo && rightInfo.known) {
          result = {
            lower: lower,
            known: true,
            kind: "compound-fused",
            codes: rightInfo.codes.slice(),
            roles: copyMap(rightInfo.roles),
            passive: false,
            durative: false,
            baseToken: best.right,
            baseInfo: rightInfo
          };
        }
      }
    }

    index.inferCache[lower] = result;
    return result;
  }

  function inferWordInfo(rawToken, index) {
    var idx = index || defaultIndex();
    var raw = String(rawToken == null ? "" : rawToken);
    if (raw in idx.rawInferCache) return idx.rawInferCache[raw];
    var lower = raw.toLowerCase();
    var capitalized = /^[A-Z]/.test(raw);
    var base = inferLowerInfo(lower, idx, 0);
    var info;

    if (base && base.known) {
      info = {
        raw: raw,
        lower: lower,
        capitalized: capitalized,
        known: true,
        kind: base.kind,
        codes: base.codes.slice(),
        roles: copyMap(base.roles),
        passive: Boolean(base.passive),
        durative: Boolean(base.durative),
        baseToken: base.baseToken,
        baseInfo: base.baseInfo
      };
    } else if (capitalized) {
      info = {
        raw: raw,
        lower: lower,
        capitalized: capitalized,
        known: false,
        kind: "proper-guess",
        codes: ["su n"],
        roles: makeSet(["noun", "proper"]),
        passive: false,
        durative: false,
        baseToken: null,
        baseInfo: null
      };
    } else {
      info = {
        raw: raw,
        lower: lower,
        capitalized: capitalized,
        known: false,
        kind: null,
        codes: [],
        roles: Object.create(null),
        passive: false,
        durative: false,
        baseToken: null,
        baseInfo: null
      };
    }
    idx.rawInferCache[raw] = info;
    return info;
  }

  /* ----------------------------------------------------- markdown / cleanup */

  function cleanDoxoMarkdown(markdownText) {
    var text = normalizeNewlines(markdownText);
    text = text.replace(/^---[\s\S]*?---\s*/, "");
    var footerIdx = text.search(/^\s*\[🔗\s*Globasa\]/m);
    if (footerIdx !== -1) text = text.slice(0, footerIdx);
    var navIdx = text.search(/^##\s+Navigation\b/m);
    if (navIdx !== -1) text = text.slice(0, navIdx);

    var rawLines = text.split("\n");
    var kept = [];
    for (var i = 0; i < rawLines.length; i += 1) {
      var trimmed = rawLines[i].trim();
      if (!trimmed) continue;
      if (/^#{1,6}\s/.test(trimmed)) continue;
      if (/^\[[^\]]*\]\([^)]*\)/.test(trimmed) && trimmed.indexOf("[](#)") === 0) continue;
      if (/^(\\\*){3,}$/.test(trimmed) || /^\*{3,}$/.test(trimmed) || /^---+$/.test(trimmed)) continue;
      if (/^(Basa-taytido|Eskrido|Tradukado|Fotografi|Fota)\s+fal\b/i.test(trimmed) && trimmed.length < 140) continue;
      if (/^Amen\.?$/i.test(trimmed)) continue;
      kept.push(rawLines[i].replace(/^\s*[-*]\s+/, "").replace(/^\s*\(\d+\)\s*/, ""));
    }

    return kept
      .join("\n")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_`]/g, "")
      .replace(/\\([*_\[\]()])/g, "$1");
  }

  function extractCanonicalSentences(markdownText) {
    var lines = normalizeNewlines(markdownText).split("\n");
    var extracted = [];
    for (var i = 0; i < lines.length; i += 1) {
      var line = lines[i].trim();
      if (line.indexOf("**") === -1) continue;
      if (/^Nota:/i.test(line)) continue;
      var stripped = line.replace(/^\[.*?\]\s*/, "");
      if (/^(\*\*|_\*\*)(.+)/.test(stripped)) {
        var clean = stripped
          .replace(/\[[^\]]*\]/g, "")
          .replace(/\*\*_/g, "")
          .replace(/_\*\*/g, "")
          .replace(/\*\*/g, "")
          .replace(/_/g, "")
          .replace(/\((?:Fe|fe|bon|am|le|nun|xa|sol|denpul|man)\)\s*/g, "")
          .replace(/\bcel\s+"[^"]+"/g, "cel word")
          .replace(/\s*\(or:\s*([^)]+)\)/gi, " / $1")
          .trim();
        var parts = clean.split(/\s+\/\s+|\s+\bor\b\s+(?=[A-Z])/);
        for (var j = 0; j < parts.length; j += 1) {
          var s = parts[j].trim();
          if (s && s.length > 2) extracted.push(s);
        }
      }
    }
    return extracted;
  }

  /* ------------------------------------------------- sentence & tokenization */

  function stripGlobasaMarkers(text) {
    return String(text == null ? "" : text).replace(/\{\{(.*?)\}\}/g, "$1");
  }

  function pushTrimmedSentence(out, line, lineStart, rawStart, rawEnd) {
    var s = rawStart;
    var e = rawEnd;
    while (s < e && /\s/.test(line.charAt(s))) s += 1;
    while (e > s && /\s/.test(line.charAt(e - 1))) e -= 1;
    if (e > s) {
      out.push({
        text: line.slice(s, e),
        start: lineStart + s,
        end: lineStart + e
      });
    }
  }

  function splitSentences(text) {
    var input = normalizeNewlines(text);
    var sentences = [];
    var lines = input.split("\n");
    var offset = 0;

    for (var li = 0; li < lines.length; li += 1) {
      var line = lines[li];
      var lineStart = offset;
      offset += line.length + 1;
      if (!line.trim()) continue;

      var start = 0;
      var inQuote = false;
      var quoteChar = null;
      for (var i = 0; i < line.length; i += 1) {
        var ch = line.charAt(i);
        if (ch === "\u201c") { inQuote = true; quoteChar = "\u201d"; }
        else if (ch === "\u201d" && quoteChar === "\u201d") { inQuote = false; quoteChar = null; }
        else if (ch === '"') {
          if (!inQuote) { inQuote = true; quoteChar = '"'; }
          else if (quoteChar === '"') { inQuote = false; quoteChar = null; }
        }

        if (ch === "." || ch === "!" || ch === "?") {
          var end = i + 1;
          while (end < line.length) {
            var tail = line.charAt(end);
            if (tail === '"' || tail === "\u201d" || tail === "'" || tail === ")") {
              if (tail === '"' && quoteChar === '"') { inQuote = false; quoteChar = null; }
              if (tail === "\u201d" && quoteChar === "\u201d") { inQuote = false; quoteChar = null; }
              end += 1;
            } else {
              break;
            }
          }
          var prevWord = line.slice(Math.max(0, i - 3), i);
          var isNumberDot = ch === "." && i > 0 && /\d/.test(line.charAt(i - 1)) && i + 1 < line.length && /\d/.test(line.charAt(i + 1));
          var isEllipsis = ch === "." && (line.charAt(i + 1) === "." || line.charAt(i - 1) === ".");
          if (isNumberDot || isEllipsis) continue;
          if (ch === "." && /(?:^|\s)[A-Z]$/.test(prevWord) && end < line.length && /\s/.test(line.charAt(end))) continue;

          var nextNonSpace = line.slice(end).search(/\S/);
          if (nextNonSpace === -1) {
            pushTrimmedSentence(sentences, line, lineStart, start, end);
            start = line.length;
            break;
          }
          var nextChar = line.charAt(end + nextNonSpace);
          var splitHere = !inQuote || (end > i + 1) || /^[A-Z\u201c"\u2018]/.test(nextChar);
          if (/\s/.test(line.charAt(end)) && splitHere) {
            pushTrimmedSentence(sentences, line, lineStart, start, end);
            start = end + nextNonSpace;
            i = start - 1;
          }
        }
      }
      if (start < line.length) {
        pushTrimmedSentence(sentences, line, lineStart, start, line.length);
      }
    }
    return sentences;
  }

  var TOKEN_RE = /([A-Za-z]+(?:-[A-Za-z]+)*)|(\d+(?:[.,]\d+)?)|([.,;:!?()[\]{}"\u201c\u201d'\u2018\u2019\u2014\u2013\u2026]+)/g;

  function tokenizeSentence(sentenceText, index) {
    var idx = index || defaultIndex();
    var text = String(sentenceText == null ? "" : sentenceText);
    var tokens = [];
    var match;
    TOKEN_RE.lastIndex = 0;

    while ((match = TOKEN_RE.exec(text)) !== null) {
      var start = match.index;
      var end = start + match[0].length;
      if (match[1]) {
        var raw = match[1];
        tokens.push({
          type: "word",
          raw: raw,
          lower: raw.toLowerCase(),
          start: start,
          end: end,
          info: inferWordInfo(raw, idx),
          mwe: null,
          mweStart: false,
          mweEnd: false
        });
      } else if (match[2]) {
        tokens.push({
          type: "number",
          raw: match[2],
          lower: match[2],
          start: start,
          end: end,
          info: {
            raw: match[2],
            lower: match[2],
            capitalized: false,
            known: true,
            kind: "number",
            codes: ["num"],
            roles: makeSet(["num", "quant"]),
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
        var punct = match[3];
        for (var pi = 0; pi < punct.length; pi += 1) {
          tokens.push({
            type: "punct",
            raw: punct.charAt(pi),
            lower: punct.charAt(pi),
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
    var wordIndices = [];
    for (var i = 0; i < tokens.length; i += 1) {
      if (tokens[i].type === "word") wordIndices.push(i);
    }
    var used = Object.create(null);
    for (var wi = 0; wi < wordIndices.length; wi += 1) {
      if (used[wi]) continue;
      for (var mi = 0; mi < MULTI_WORD_EXPRESSIONS.length; mi += 1) {
        var phrase = MULTI_WORD_EXPRESSIONS[mi];
        if (wi + phrase.length > wordIndices.length) continue;
        var ok = true;
        for (var k = 0; k < phrase.length; k += 1) {
          if (used[wi + k]) { ok = false; break; }
          var tokIdx = wordIndices[wi + k];
          if (k > 0 && tokIdx !== wordIndices[wi + k - 1] + 1) { ok = false; break; }
          if (tokens[tokIdx].lower !== phrase[k]) { ok = false; break; }
        }
        if (ok) {
          var label = phrase.join(" ");
          for (var u = 0; u < phrase.length; u += 1) {
            used[wi + u] = true;
            var tok = tokens[wordIndices[wi + u]];
            tok.mwe = label;
            if (u === 0) tok.mweStart = true;
            if (u === phrase.length - 1) tok.mweEnd = true;
          }
          break;
        }
      }
    }

    return tokens;
  }

  /* -------------------------------------------------------- rule helpers */

  function isClauseBreakPunct(tok) {
    return Boolean(tok && tok.type === "punct" && (
      tok.raw === "." || tok.raw === "?" || tok.raw === "!" ||
      tok.raw === ";" || tok.raw === ":" || tok.raw === "\u2014" || tok.raw === "\u2013"
    ));
  }

  function isAnyBreakPunct(tok) {
    return Boolean(tok && tok.type === "punct" && (
      tok.raw === "," || tok.raw === "." || tok.raw === "?" || tok.raw === "!" ||
      tok.raw === ";" || tok.raw === ":" || tok.raw === ")" || tok.raw === "(" ||
      tok.raw === '"' || tok.raw === "\u201c" || tok.raw === "\u201d" ||
      tok.raw === "\u2014" || tok.raw === "\u2013"
    ));
  }

  function isQuotePunct(tok) {
    return Boolean(tok && tok.type === "punct" && (tok.raw === '"' || tok.raw === "\u201c" || tok.raw === "\u201d"));
  }

  function hasRole(tok, role) {
    return Boolean(tok && tok.info && tok.info.roles && tok.info.roles[role]);
  }

  function isVerbToken(tok) {
    return Boolean(tok && tok.type === "word" && tok.info && tok.info.roles.verb);
  }

  function isStrictNonVerbNoun(tok) {
    if (!tok || tok.type !== "word" || !tok.info || !tok.info.known) return false;
    var r = tok.info.roles;
    return Boolean(r.noun && !r.verb && !r.adj && !r.adv);
  }

  function isPureAdjAdv(tok) {
    if (!tok || tok.type !== "word" || !tok.info || !tok.info.known) return false;
    var r = tok.info.roles;
    return Boolean((r.adj || r.adv) && !r.noun && !r.verb && !r.v_aux);
  }

  function isAdverbLike(tok) {
    if (!tok || tok.type !== "word") return false;
    var w = tok.lower;
    if (has(FOCUS_ADVERBS, w) || has(DEGREE_ADVERBS, w) || has(SENTENCE_ADVERBS, w)) return true;
    if (w.slice(-2) === "mo" && tok.info && tok.info.known) return true;
    if (tok.info && (tok.info.roles.adv || tok.info.roles.adj)) return true;
    return false;
  }

  function isNpContinuation(tok) {
    if (!tok) return false;
    if (tok.type === "number") return true;
    if (tok.type !== "word") return false;
    var w = tok.lower;
    if (has(PRONOUNS, w) || has(CORE_DETERMINERS, w) || has(POSSESSIVE_ADJS, w)) return true;
    if (has(FOCUS_ADVERBS, w) || has(DEGREE_ADVERBS, w)) return true;
    if (tok.info) {
      var r = tok.info.roles;
      if (r.noun || r.pron || r.adj || r.num || r.quant || r.proper || r.det || r.poss) return true;
      if (tok.info.capitalized) return true;
    }
    return false;
  }

  function isBaseIntransitiveForPassive(info, index) {
    if (!info) return false;
    if (index.byWord[info.lower]) return false;
    var base = info.baseInfo;
    if (!base || !base.known) return false;
    if (base.kind === "suffix:gi" || base.kind === "suffix:pel") return false;
    if (base.kind === "suffix:cu" || base.kind === "suffix:sa") return true;
    var roles = base.roles;
    if (roles.v_tr || roles.v_ambi) return false;
    if (roles.v_intr && !roles.v_tr) return true;
    if (!roles.verb && index.byWord[base.lower]) return true;
    return false;
  }

  function computeInQuote(tokens) {
    var inQuote = [];
    var active = null;
    for (var i = 0; i < tokens.length; i += 1) {
      var t = tokens[i];
      if (t.type === "punct") {
        if (t.raw === "\u201c") {
          active = "\u201d";
          inQuote.push(true);
          continue;
        }
        if (t.raw === "\u201d" && active === "\u201d") {
          inQuote.push(true);
          active = null;
          continue;
        }
        if (t.raw === '"') {
          if (!active) { active = '"'; inQuote.push(true); }
          else if (active === '"') { inQuote.push(true); active = null; }
          continue;
        }
      }
      inQuote.push(Boolean(active));
    }
    return inQuote;
  }

  function skipParentheticalComma(tokens, idx) {
    if (!tokens[idx] || tokens[idx].raw !== ",") return idx;
    var j = idx + 1;
    var scanned = 0;
    while (j < tokens.length && scanned < 6) {
      if (tokens[j].raw === ",") return j + 1;
      if (isClauseBreakPunct(tokens[j])) return idx;
      j += 1;
      scanned += 1;
    }
    return idx;
  }

  /* ----------------------------------------------------- sentence validator */

  function validateSentence(sentenceText, options) {
    var opts = options || {};
    var idx = opts.index || defaultIndex();
    var mode = opts.mode === "poetry" ? "poetry" : "prose";
    var checkLexicon = Boolean(opts.checkLexicon);
    var disabled = makeSet(opts.disabledRules || []);
    var rawSent = String(sentenceText == null ? "" : sentenceText);
    var leadTrim = rawSent.length - rawSent.replace(/^\s+/, "").length;
    var sentence = rawSent.trim();
    if (!sentence) return [];

    var baseOffset = typeof opts.baseOffset === "number" ? opts.baseOffset + leadTrim : 0;
    var fullText = typeof opts.fullText === "string" ? opts.fullText : sentence;
    var lineStarts = opts.lineStarts || computeLineStarts(fullText);

    var tokens = tokenizeSentence(sentence, idx);
    var inQuote = computeInQuote(tokens);
    var diagnostics = [];

    function emit(ruleId, message, spanTokens) {
      if (has(disabled, ruleId)) return;
      var rule = RULE_MAP[ruleId];
      if (!rule) return;
      var sStart = 0;
      var sEnd = sentence.length;
      if (Array.isArray(spanTokens) && spanTokens.length) {
        sStart = spanTokens[0].start;
        sEnd = spanTokens[spanTokens.length - 1].end;
      } else if (spanTokens && typeof spanTokens === "object" && typeof spanTokens.start === "number") {
        sStart = spanTokens.start;
        sEnd = spanTokens.end;
      }
      var absStart = baseOffset + sStart;
      var absEnd = baseOffset + sEnd;
      var lcStart = offsetToLineCol(lineStarts, absStart);
      var lcEnd = offsetToLineCol(lineStarts, absEnd > absStart ? absEnd : absStart);
      diagnostics.push({
        severity: rule.severity,
        rule: ruleId,
        category: rule.category,
        message: message,
        span: sentence.slice(sStart, sEnd),
        sentence: sentence,
        start: absStart,
        end: absEnd,
        line: lcStart.line,
        col: lcStart.col,
        endLine: lcEnd.line,
        endCol: lcEnd.col,
        lineText: lineTextAt(fullText, lineStarts, lcStart.line)
      });
    }

    // 18. Unbalanced delimiters when validating standalone sentence
    if (!opts.skipDelimiterCheck) {
      var parenStack = [];
      var unmatchedCloseParen = null;
      var straightList = [];
      var openCurlyStack = [];
      var unmatchedCloseCurly = null;
      for (var di = 0; di < tokens.length; di += 1) {
        var dt = tokens[di];
        if (dt.type !== "punct") continue;
        if (dt.raw === "(") parenStack.push(dt);
        else if (dt.raw === ")") {
          if (parenStack.length) parenStack.pop();
          else if (!unmatchedCloseParen) unmatchedCloseParen = dt;
        } else if (dt.raw === '"') {
          straightList.push(dt);
        } else if (dt.raw === "\u201c") {
          openCurlyStack.push(dt);
        } else if (dt.raw === "\u201d") {
          if (openCurlyStack.length) openCurlyStack.pop();
          else if (!unmatchedCloseCurly) unmatchedCloseCurly = dt;
        }
      }
      if (parenStack.length) {
        emit("clause-unbalanced-delimiters", "unbalanced parentheses '(' / ')'", parenStack[parenStack.length - 1]);
      } else if (unmatchedCloseParen) {
        emit("clause-unbalanced-delimiters", "unbalanced parentheses '(' / ')'", unmatchedCloseParen);
      }
      if (!opts.allowUnclosedQuotes) {
        if (straightList.length % 2 !== 0) {
          emit("clause-unbalanced-delimiters", 'unbalanced straight quotation mark \'"\'', straightList[straightList.length - 1]);
        }
        if (openCurlyStack.length) {
          emit("clause-unbalanced-delimiters", "unbalanced curly quotation marks '\u201c' / '\u201d'", openCurlyStack[openCurlyStack.length - 1]);
        } else if (unmatchedCloseCurly) {
          emit("clause-unbalanced-delimiters", "unbalanced curly quotation marks '\u201c' / '\u201d'", unmatchedCloseCurly);
        }
      }
    }

    // Token-level checks
    for (var i = 0; i < tokens.length; i += 1) {
      var tok = tokens[i];
      if (tok.type !== "word") continue;
      var w = tok.lower;
      var prev = i > 0 ? tokens[i - 1] : null;
      var next = i + 1 < tokens.length ? tokens[i + 1] : null;
      var next2 = i + 2 < tokens.length ? tokens[i + 2] : null;

      // 20. Unknown token (optional)
      if (checkLexicon && tok.info && !tok.info.known && tok.info.kind !== "proper-guess") {
        emit("lexical-unknown-token", 'unknown token "' + tok.raw + '"', tok);
      }

      // 19. Duplicate consecutive word (no intervening punctuation/ellipsis)
      if (prev && prev.type === "word" && prev.lower === w && w.length >= 2) {
        if (!has(ALLOWED_DUPLICATES, w)) {
          emit("lexical-duplicate-word", 'duplicated word "' + tok.raw + '"', [prev, tok]);
        }
      }

      // 1. Detached prefix 'be' or 'du'
      if (w === "be" || w === "du") {
        emit("vp-detached-affix", 'detached prefix "' + tok.raw + '" \u2014 attach directly to the verb (' + w + "-V)", next ? [tok, next] : tok);
      }

      // 2. 'no' before tense/mood marker
      if (w === "no" && next && next.type === "word") {
        var nw = next.lower;
        if (nw === "le" || nw === "xa" || nw === "jale" || nw === "jaxa" || nw === "ger" || nw === "am" || nw === "u") {
          emit("vp-no-before-tense", '"' + tok.raw + " " + next.raw + '" places negation before the tense/mood marker (use "' + next.raw + " " + tok.raw + '")', [tok, next]);
        }
        if (nw === "nun" && next.mwe !== "fe nunya") {
          if (next2 && next2.type === "word" && (isVerbToken(next2) || next2.lower === "no" || next2.lower === "du" || next2.lower === "be")) {
            var ar = next2.info ? next2.info.roles : null;
            if (next2.lower === "le" || next2.lower === "xa" || next2.lower === "nun" || (ar && (ar.v_tr || ar.v_intr || ar.v_cop))) {
              emit("vp-no-before-tense", '"' + tok.raw + " " + next.raw + '" places negation before "nun" (use "nun no" for progressive negation)', [tok, next]);
            }
          }
        }
      }

      // 3. Invalid tense/mood stacking
      if (has(TENSE_MOOD_PARTICLES, w) && next && next.type === "word" && has(TENSE_MOOD_PARTICLES, next.lower)) {
        var nw3 = next.lower;
        var pair = w + " " + nw3;
        var prevW3 = prev && prev.type === "word" ? prev.lower : null;
        if (w === "am" && nw3 === "nun") {
          // 'nun' is also an adverb meaning "now" (par; m)
        } else if (w === "am" || nw3 === "am") {
          emit("vp-invalid-tense-stack", 'invalid mood/tense stack "' + tok.raw + " " + next.raw + "\" ('am' cannot stack with other tense/mood markers)", [tok, next]);
        } else if (w === "na" || nw3 === "na") {
          if (!(pair === "na le" && prevW3 === "fe")) {
            emit("vp-invalid-tense-stack", 'invalid mood/tense stack "' + tok.raw + " " + next.raw + "\" ('na' cannot stack with other tense/mood markers)", [tok, next]);
          }
        } else if (w === "jale" || w === "jaxa" || nw3 === "jale" || nw3 === "jaxa") {
          if (pair !== "le jaxa") {
            var imm = (w === "jale" || w === "jaxa") ? w : nw3;
            emit("vp-invalid-tense-stack", 'invalid tense stack "' + tok.raw + " " + next.raw + "\" ('" + imm + "' cannot stack with other markers)", [tok, next]);
          }
        } else if (w === "u" || nw3 === "u") {
          emit("vp-invalid-tense-stack", 'invalid tense stack "' + tok.raw + " " + next.raw + "\" ('u' replaces 'nun'/'du-' and cannot stack with other markers)", [tok, next]);
        } else if (!has(ALLOWED_TENSE_STACKS, pair)) {
          emit("vp-invalid-tense-stack", 'invalid tense/mood stack "' + tok.raw + " " + next.raw + '"', [tok, next]);
        } else if (next2 && next2.type === "word" && has(TENSE_MOOD_PARTICLES, next2.lower)) {
          emit("vp-invalid-tense-stack", 'three consecutive tense/mood markers "' + tok.raw + " " + next.raw + " " + next2.raw + '"', [tok, next2]);
        }
      }

      // 4. Tense/mood marker without a following verb
      var isCheckedMarker = w === "le" || w === "xa" || w === "jale" || w === "jaxa" || w === "ger" || w === "am" || w === "na" || w === "u";
      if (isCheckedMarker) {
        var prevWord = prev && prev.type === "word" ? prev.lower : null;
        var prev2Word = i >= 2 && tokens[i - 2].type === "word" ? tokens[i - 2].lower : null;
        var isSecondInStack = Boolean(prevWord && (
          has(ALLOWED_TENSE_STACKS, prevWord + " " + w) ||
          (prevWord === "ner" && (w === "le" || w === "xa")) ||
          (w === "le" && prevWord === "na" && prev2Word === "fe")
        ));
        if (!isSecondInStack) {
          var j = i + 1;
          var sawNegOrYes = false;
          var sawSecondMarker = false;
          var resolved = false;
          var skipped = 0;

          while (j < tokens.length && skipped < 12) {
            var cur = tokens[j];
            if (cur.raw === ",") {
              var afterParen = skipParentheticalComma(tokens, j);
              if (afterParen > j) {
                j = afterParen;
                continue;
              }
              break;
            }
            if (isClauseBreakPunct(cur) || isQuotePunct(cur)) break;
            if (cur.type !== "word") break;
            var cw = cur.lower;

            if (!sawSecondMarker && has(TENSE_MOOD_PARTICLES, cw)) {
              if (has(ALLOWED_TENSE_STACKS, w + " " + cw) || (w === "na" && cw === "le" && prevWord === "fe")) {
                sawSecondMarker = true;
                j += 1;
                continue;
              }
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
            if (cur.info && !cur.info.known && !cur.info.capitalized) {
              resolved = true;
              break;
            }
            if (cw === "be" || cw === "du") {
              resolved = true;
              break;
            }
            if (isAdverbLike(cur) && !has(CLAUSE_CONJUNCTIONS, cw) && !has(STRICT_PREPOSITIONS, cw)) {
              var afterCur = j + 1 < tokens.length ? tokens[j + 1] : null;
              var afterConj = j + 2 < tokens.length ? tokens[j + 2] : null;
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
            break;
          }

          if (!resolved && sawNegOrYes) {
            var endTok = j < tokens.length ? tokens[j] : null;
            if (!endTok || isAnyBreakPunct(endTok) || (endTok.type === "word" && has(CLAUSE_CONJUNCTIONS, endTok.lower))) {
              resolved = true;
            }
          }
          if (!resolved && !isSecondInStack) {
            var badTok = j < tokens.length ? tokens[j] : null;
            var spanEnd = badTok && badTok.type === "word" ? badTok : tok;
            var reason = badTok && badTok.type === "word"
              ? '"' + sentence.slice(tok.start, spanEnd.end) + '" has no verb after "' + tok.raw + '" (if predicate is adjective/noun/PP, use copula "sen")'
              : '"' + tok.raw + '" is not followed by a verb';
            emit("vp-missing-verb-after-marker", reason, [tok, spanEnd]);
          }
        }
      }

      // 5. Modal/auxiliary verb missing 'na' before complement verb
      if (has(AUXILIARY_VERBS, w) && next && next.type === "word") {
        var prevWm = prev && prev.type === "word" ? prev.lower : null;
        var precededByCopula = prevWm && has(COPULA_VERBS, prevWm);
        var precededByDetOrPoss = prevWm && (has(CORE_DETERMINERS, prevWm) || has(POSSESSIVE_ADJS, prevWm));
        var precededByPrep = prevWm && has(STRICT_PREPOSITIONS, prevWm);
        var precededByDegAdv = prevWm && has(PURE_DEGREE_ADVS, prevWm);
        var precededByPredicateCue = !prevWm || has(PRONOUNS, prevWm) || has(TENSE_MOOD_PARTICLES, prevWm) ||
          prevWm === "no" || prevWm === "si" || prevWm === "haji" || prevWm === "pia" || prevWm === "sol" ||
          prevWm === "pimpan" || prevWm === "max" || prevWm === "min" ||
          (prev && prev.type === "word" && hasRole(prev, "noun"));

        if (!precededByCopula && !precededByDetOrPoss && !precededByPrep && !precededByDegAdv && precededByPredicateCue) {
          var jm = i + 1;
          var skippedAdv = 0;
          while (jm < tokens.length && skippedAdv < 3 && tokens[jm].type === "word") {
            var cwm = tokens[jm].lower;
            if (cwm === "na") { jm = -1; break; }
            if (has(MODAL_COMPLEMENT_EXCLUDED, cwm)) { jm = -1; break; }
            if (isVerbToken(tokens[jm])) break;
            if (isAdverbLike(tokens[jm]) && !hasRole(tokens[jm], "noun") && !hasRole(tokens[jm], "pron")) {
              jm += 1;
              skippedAdv += 1;
              continue;
            }
            jm = -1;
            break;
          }
          if (jm > i && jm < tokens.length && tokens[jm].type === "word") {
            var vTok = tokens[jm];
            var vRoles = vTok.info ? vTok.info.roles : Object.create(null);
            var afterV = jm + 1 < tokens.length ? tokens[jm + 1] : null;
            var isUnambiguousVerb = Boolean(vRoles.v_cop || vRoles.v_intr || vTok.info.passive || vTok.info.durative ||
              vTok.info.kind === "suffix:gi" || vTok.info.kind === "suffix:cu" || vTok.info.kind === "suffix:pel");
            var isTrWithObject = Boolean((vRoles.v_tr || vRoles.v_ambi) && afterV && isNpContinuation(afterV));
            var isModalBareVerb = isUnambiguousVerb || isTrWithObject;
            var afterVIsObj = Boolean(afterV && (
              (afterV.type === "word" && (has(PRONOUNS, afterV.lower) || has(CORE_DETERMINERS, afterV.lower) || has(POSSESSIVE_ADJS, afterV.lower) || has(STRICT_PREPOSITIONS, afterV.lower))) ||
              (afterV.type === "word" && hasRole(afterV, "noun") && !has(CLAUSE_CONJUNCTIONS, afterV.lower))
            ));
            var pureVerbOnly = Boolean(vRoles.v_cop || vTok.info.passive || vTok.info.durative);
            var isHighConfidence = pureVerbOnly ||
              Boolean(vRoles.v_intr && (!afterV || isAnyBreakPunct(afterV) || (afterV.type === "word" && (has(STRICT_PREPOSITIONS, afterV.lower) || has(CLAUSE_CONJUNCTIONS, afterV.lower))))) ||
              isTrWithObject;
            if (isModalBareVerb && isHighConfidence && (vTok.lower !== "ergo" || afterVIsObj)) {
              emit("vp-modal-missing-na", 'modal "' + tok.raw + '" followed by verb "' + vTok.raw + '" without infinitive marker "na" (use "' + tok.raw + " na " + vTok.raw + '")', [tok, vTok]);
            }
          }
        }
      }

      // 6. Passive 'be-' on intransitive verb or non-verb
      if (tok.info && tok.info.passive && tok.info.kind === "prefix:be") {
        if (isBaseIntransitiveForPassive(tok.info, idx)) {
          emit("vp-passive-intransitive", 'passive prefix "be-" applied to non-transitive word "' + tok.info.baseToken + '" (passive requires a transitive verb or causative "-gi")', tok);
        }
      }

      // 7. Finite passive 'be-V' with 'fal' agent phrase
      if (tok.info && tok.info.passive && w.slice(-2) !== "do" && w.slice(-2) !== "ne") {
        for (var jf = i + 1; jf < tokens.length && jf <= i + 4; jf += 1) {
          var curf = tokens[jf];
          if (isClauseBreakPunct(curf) || curf.raw === ",") break;
          if (curf.type === "word" && has(CLAUSE_CONJUNCTIONS, curf.lower)) break;
          if (curf.type === "word" && curf.lower === "fal") {
            var agent = jf + 1 < tokens.length ? tokens[jf + 1] : null;
            if (agent && isNpContinuation(agent)) {
              emit("vp-passive-agent-fal", 'finite passive "' + tok.raw + '" uses "fal" for the agent (Globasa expresses the agent as a direct object after be-V)', [tok, agent]);
            }
            break;
          }
        }
      }

      // 8. Dangling core determiner
      if (has(CORE_DETERMINERS, w)) {
        var validMwe = tok.mwe === "sama kom" || tok.mwe === "moyun" || tok.mwe === "moydua";
        if (!validMwe) {
          var isDangling = !next ||
            isAnyBreakPunct(next) ||
            (next.type === "word" && (
              has(TENSE_MOOD_PARTICLES, next.lower) ||
              has(CLAUSE_CONJUNCTIONS, next.lower) ||
              has(STRICT_PREPOSITIONS, next.lower) ||
              has(AUXILIARY_VERBS, next.lower) ||
              has(COPULA_VERBS, next.lower) ||
              next.lower === "hay" ||
              next.lower === "kom"
            ));
          if (isDangling) {
            var suggest = w === "hin" ? "hinto/hinte" : w === "den" ? "dento/dente" : w === "ban" ? "banto/bante" : w === "moy" ? "moyto/moyte" : w === "nil" ? "nilto/nilte" : w === "alo" ? "aloto/alote" : w === "ke" ? "keto/kete" : w + " + noun/te/to";
            emit("np-dangling-determiner", 'determiner "' + tok.raw + '" must be followed by a noun phrase or pronoun (e.g., ' + suggest + ")", tok);
          }
        }
      }

      // 9. Dangling possessive adjective
      if (has(POSSESSIVE_ADJS, w)) {
        if (!next || !isNpContinuation(next)) {
          emit("np-dangling-possessive", 'possessive "' + tok.raw + '" cannot stand alone \u2014 follow it with a noun or pronoun (e.g., "' + tok.raw + ' to" or "' + tok.raw + ' te")', tok);
        }
      }

      // 10. NP specifier order
      if (next && next.type === "word") {
        var nw10 = next.lower;
        var isQuant = hasRole(tok, "quant") || tok.type === "number" || w === "plu" || w === "multi" || w === "xosu";
        if (isQuant && (has(DEMO_INTERROGATIVE_DETS, nw10) || has(POSSESSIVE_ADJS, nw10))) {
          if (w !== "total" || nw10 !== "hin") {
            var prevW10 = prev && prev.type === "word" ? prev.lower : null;
            var isQuantAdv = (w === "multi" || w === "xosu") && prev && prev.type === "word" && isVerbToken(prev);
            if (!isQuantAdv && prevW10 !== "sen") {
              emit("np-specifier-order", '"' + tok.raw + " " + next.raw + '" places quantifier before determiner/possessive (order is Det \u2192 Poss \u2192 Quant \u2192 Adj \u2192 Noun)', [tok, next]);
            }
          }
        }
        if (has(PURE_DEGREE_ADVS, w)) {
          if (has(DEMO_INTERROGATIVE_DETS, nw10) || has(POSSESSIVE_ADJS, nw10)) {
            emit("np-specifier-order", 'degree adverb "' + tok.raw + '" cannot precede determiner/possessive "' + next.raw + '"', [tok, next]);
          } else if (isStrictNonVerbNoun(next) && !hasRole(next, "quant")) {
            emit("np-specifier-order", 'degree adverb "' + tok.raw + '" modifies adjectives/adverbs, not bare noun "' + next.raw + '" (use "multi" or "godo")', [tok, next]);
          }
        }
      }

      // 11. Comparative confusion: maxmo/minmo vs max/min
      if ((w === "maxmo" || w === "minmo") && next && next.type === "word") {
        if (isStrictNonVerbNoun(next) || has(PRONOUNS, next.lower)) {
          emit("np-comparative-confusion", '"' + tok.raw + '" modifies adjectives/adverbs/verbs; use "' + w.slice(0, 3) + '" before noun/pronoun "' + next.raw + '"', [tok, next]);
        }
      }
      if ((w === "max" || w === "min") && next && next.type === "word") {
        var nw11 = next.lower;
        if (isPureAdjAdv(next) && nw11 !== "multi" && nw11 !== "xosu") {
          var nounFollows = Boolean(next2 && isNpContinuation(next2) && next2.lower !== "kom" && next2.lower !== "no");
          if (!nounFollows) {
            emit("np-comparative-confusion", '"' + tok.raw + '" quantifies nouns; use "' + w + 'mo" before adjective/adverb "' + next.raw + '"', [tok, next]);
          }
        }
      }

      // 12. Relative clause 'hu' missing resumptive element
      if (w === "hu") {
        var prevWh = prev && prev.type === "word" ? prev.lower : null;
        var isSubordinateHu = prevWh && has(SUBORD_CONJUNCTIONS_BEFORE_HU, prevWh);
        if (!isSubordinateHu) {
          var foundResumptive = false;
          if (next && next.type === "word" && has(VOCATIVE_PRONOUNS, next.lower)) {
            if (prev && prev.raw === ",") foundResumptive = true;
          }
          if (!foundResumptive) {
            for (var jh = i + 1; jh < tokens.length; jh += 1) {
              var curh = tokens[jh];
              if (curh.type === "punct" && (curh.raw === "." || curh.raw === "?" || curh.raw === "!" || curh.raw === ";" || curh.raw === ":")) {
                break;
              }
              if (curh.type === "word" && has(RESUMPTIVE_WORDS, curh.lower)) {
                foundResumptive = true;
                break;
              }
            }
          }
          if (!foundResumptive) {
            emit("clause-hu-missing-resumptive", 'relative clause "hu" has no resumptive element (da, dasu, denloka, denwatu, denmaner, denseba)', tok);
          }
        }
      }

      // 13 & 14. Reported content question missing 'ku' or using 'ki'
      if (has(REPORTING_VERBS, w) && !inQuote[i]) {
        var sentEnd = tokens.length;
        for (var ke = i + 1; ke < tokens.length; ke += 1) {
          if (isClauseBreakPunct(tokens[ke]) || isQuotePunct(tokens[ke])) { sentEnd = ke; break; }
        }
        var endPunct = sentEnd < tokens.length ? tokens[sentEnd].raw : "";
        var afterEndPunct = sentEnd + 1 < tokens.length ? tokens[sentEnd + 1].raw : "";
        var isQuestion = endPunct === "?" || (endPunct === "!" && afterEndPunct === "?");
        var clauseStart = 0;
        for (var ks = i - 1; ks >= 0; ks -= 1) {
          if (isClauseBreakPunct(tokens[ks]) || isQuotePunct(tokens[ks])) { clauseStart = ks + 1; break; }
        }
        var firstWord = null;
        for (var kw = clauseStart; kw < i; kw += 1) {
          if (tokens[kw].type === "word") { firstWord = tokens[kw].lower; break; }
        }
        var startsWithKe = firstWord && has(INTERROGATIVE_CORRELATIVES, firstWord);
        var insideKuClause = false;
        for (var kk = i - 1; kk >= clauseStart; kk -= 1) {
          if (tokens[kk].type === "word" && tokens[kk].lower === "ku") {
            insideKuClause = true;
            break;
          }
        }
        if (!isQuestion && !startsWithKe && !insideKuClause && endPunct !== ":") {
          var kiIdx = -1;
          for (var kr = i + 1; kr < sentEnd; kr += 1) {
            var curr = tokens[kr];
            if (curr.type === "punct" && (curr.raw === "," || curr.raw === "(")) break;
            if (curr.type !== "word") continue;
            var cwr = curr.lower;
            if (cwr === "ku") break;
            if (cwr === "ki" && kiIdx === -1) kiIdx = kr;
            if (cwr === "hu" || cwr === "koski" || cwr === "mas" || cwr === "ji" || cwr === "or" || cwr === "eger") break;
            if (has(INTERROGATIVE_CORRELATIVES, cwr)) {
              if (kiIdx !== -1) {
                emit("clause-ki-for-indirect-question", 'indirect question after "' + tok.raw + '" uses "ki" instead of "ku" before "' + curr.raw + '"', [tokens[kiIdx], curr]);
              } else {
                emit("clause-ku-missing-reported-question", 'reported content question after "' + tok.raw + '" is missing "ku" before "' + curr.raw + '"', [tok, curr]);
              }
              break;
            }
          }
        }
      }

      // 15. Misplaced 'kam'
      if (w === "kam") {
        var prevWk = prev && prev.type === "word" ? prev.lower : null;
        var isKuKam = prevWk === "ku";
        var isClauseInitial = !prev ||
          isAnyBreakPunct(prev) ||
          Boolean(prevWk && (has(CLAUSE_CONJUNCTIONS, prevWk) || (prevWk === "no" && i >= 2 && tokens[i - 2].lower === "ku")));
        var pairedWithKama = false;
        if (!isKuKam && !isClauseInitial) {
          for (var ka = i - 1; ka >= 0; ka -= 1) {
            if (isClauseBreakPunct(tokens[ka])) break;
            if (tokens[ka].type === "word" && tokens[ka].lower === "kama") {
              pairedWithKama = true;
              break;
            }
          }
        }
        if (!isKuKam && !isClauseInitial && !pairedWithKama) {
          emit("clause-kam-misplaced", 'question particle "kam" appears mid-clause (place at clause start, after "ku", or paired with "kama")', tok);
        }
      }

      // 16. Dangling preposition
      if (has(STRICT_PREPOSITIONS, w)) {
        var partOfMwe = Boolean(tok.mwe && (!tok.mweEnd || tok.mwe.indexOf("fe ") === 0));
        var isInfPrep = has(INFINITIVE_PREPS, w) && next && next.type === "word" && next.lower === "na";
        var isCompoundPrep = Boolean(next && next.type === "word" && (
          has(STRICT_PREPOSITIONS, next.lower) ||
          next.lower === "in" || next.lower === "ex" || next.lower === "per" ||
          next.lower === "bax" || next.lower === "super" || next.lower === "infer" ||
          next.lower === "fronta" || next.lower === "ruke" || next.lower === "folo" || next.lower === "nya"
        ));
        var isCoordinatedPrep = Boolean(next && next.type === "word" && (next.lower === "kam" || next.lower === "or" || next.lower === "ji") && next2 && next2.type === "word" && has(STRICT_PREPOSITIONS, next2.lower));
        if (!partOfMwe && !isInfPrep && !isCompoundPrep && !isCoordinatedPrep) {
          var isPrepDangling = !next ||
            isAnyBreakPunct(next) ||
            (next.type === "word" && has(CLAUSE_CONJUNCTIONS, next.lower) && next.lower !== "na");
          if (isPrepDangling) {
            emit("clause-preposition-dangling", 'preposition "' + tok.raw + '" is not followed by an object phrase', tok);
          }
        }
      }

      // 17. Direct object marker 'el' in post-verbal SVO position
      if (w === "el" && mode !== "poetry") {
        if (prev && prev.type === "word" && isVerbToken(prev) && (hasRole(prev, "v_tr") || hasRole(prev, "v_ambi"))) {
          var prev2e = i >= 2 ? tokens[i - 2] : null;
          var looksLikeVerbPredicate = Boolean(prev2e && prev2e.type === "word" && (
            has(PRONOUNS, prev2e.lower) || has(TENSE_MOOD_PARTICLES, prev2e.lower) ||
            prev2e.lower === "no" || isAdverbLike(prev2e) || hasRole(prev2e, "noun")
          ));
          if (looksLikeVerbPredicate && next && isNpContinuation(next)) {
            emit("clause-el-in-svo", 'direct object marker "el" placed after verb "' + prev.raw + '" (in SVO, omit "el"; use "el" only in SOV/OSV)', [prev, tok, next]);
          }
        }
      }
    }

    // 18b. Missing copula 'sen' with keloka/kewatu/kepul questions
    var hasQMark = sentence.charAt(sentence.length - 1) === "?";
    if (!hasQMark) {
      for (var qi = 0; qi < tokens.length; qi += 1) {
        if (tokens[qi].raw === "?") { hasQMark = true; break; }
      }
    }
    if (hasQMark) {
      var cStart = 0;
      for (var ci = 0; ci <= tokens.length; ci += 1) {
        var cTok = ci < tokens.length ? tokens[ci] : null;
        if (!cTok || isClauseBreakPunct(cTok) || cTok.raw === ",") {
          var slice = [];
          for (var si2 = cStart; si2 < ci; si2 += 1) {
            if (tokens[si2].type === "word") slice.push(tokens[si2]);
          }
          var keTok = null;
          var hasVerb = false;
          for (var si3 = 0; si3 < slice.length; si3 += 1) {
            if (!keTok && has(INTERROGATIVE_COPULA_WORDS, slice[si3].lower)) keTok = slice[si3];
            if (isVerbToken(slice[si3])) hasVerb = true;
          }
          if (keTok && slice.length >= 2) {
            var firstL = slice[0].lower;
            var isElliptical = slice.length === 2 && (firstL === "ji" || firstL === "mas" || firstL === "or" || firstL === "fe");
            if (!hasVerb && !isElliptical) {
              emit("clause-missing-copula-ke", 'question with "' + keTok.raw + '" has no verb (link with copula "sen")', slice);
            }
          }
          cStart = ci + 1;
        }
      }
    }

    return diagnostics;
  }

  /* -------------------------------------------------------- text validator */

  function validateText(rawText, options) {
    var opts = options || {};
    var normalized = normalizeNewlines(rawText);
    var cleaned = opts.raw ? normalized : stripGlobasaMarkers(normalized);
    var lineStarts = computeLineStarts(cleaned);
    var sentences = splitSentences(cleaned);
    var diagnostics = [];
    var disabled = makeSet(opts.disabledRules || []);

    // Document-level delimiter balance check with exact offending delimiter offsets
    if (!has(disabled, "clause-unbalanced-delimiters")) {
      var parenStack = [];
      var unmatchedCloseParen = -1;
      var straightPositions = [];
      var openCurlyStack = [];
      var unmatchedCloseCurly = -1;
      for (var i = 0; i < cleaned.length; i += 1) {
        var ch = cleaned.charAt(i);
        if (ch === "(") parenStack.push(i);
        else if (ch === ")") {
          if (parenStack.length) parenStack.pop();
          else if (unmatchedCloseParen === -1) unmatchedCloseParen = i;
        } else if (ch === '"') {
          straightPositions.push(i);
        } else if (ch === "\u201c") {
          openCurlyStack.push(i);
        } else if (ch === "\u201d") {
          if (openCurlyStack.length) openCurlyStack.pop();
          else if (unmatchedCloseCurly === -1) unmatchedCloseCurly = i;
        }
      }
      var delimRule = RULE_MAP["clause-unbalanced-delimiters"];
      var pushDelim = function (msg, pos) {
        var lc = offsetToLineCol(lineStarts, pos);
        var lcEnd = offsetToLineCol(lineStarts, pos + 1);
        var lt = lineTextAt(cleaned, lineStarts, lc.line);
        diagnostics.push({
          severity: delimRule.severity,
          rule: delimRule.id,
          category: delimRule.category,
          message: msg,
          span: cleaned.slice(pos, pos + 1),
          sentence: lt || cleaned.slice(0, 120),
          start: pos,
          end: pos + 1,
          line: lc.line,
          col: lc.col,
          endLine: lcEnd.line,
          endCol: lcEnd.col,
          lineText: lt
        });
      };
      if (parenStack.length) pushDelim("unbalanced parentheses '(' / ')'", parenStack[parenStack.length - 1]);
      else if (unmatchedCloseParen !== -1) pushDelim("unbalanced parentheses '(' / ')'", unmatchedCloseParen);

      if (!opts.allowUnclosedQuotes) {
        if (straightPositions.length % 2 !== 0) {
          pushDelim('unbalanced straight quotation mark \'"\'', straightPositions[straightPositions.length - 1]);
        }
        if (openCurlyStack.length) pushDelim("unbalanced curly quotation marks '\u201c' / '\u201d'", openCurlyStack[openCurlyStack.length - 1]);
        else if (unmatchedCloseCurly !== -1) pushDelim("unbalanced curly quotation marks '\u201c' / '\u201d'", unmatchedCloseCurly);
      }
    }

    var idx = opts.index || defaultIndex();
    var sentOpts = {
      index: idx,
      mode: opts.mode,
      checkLexicon: opts.checkLexicon,
      disabledRules: opts.disabledRules,
      allowUnclosedQuotes: opts.allowUnclosedQuotes,
      skipDelimiterCheck: true,
      fullText: cleaned,
      lineStarts: lineStarts
    };

    for (var s = 0; s < sentences.length; s += 1) {
      sentOpts.baseOffset = sentences[s].start;
      var diags = validateSentence(sentences[s].text, sentOpts);
      for (var d = 0; d < diags.length; d += 1) diagnostics.push(diags[d]);
    }

    diagnostics.sort(function (a, b) {
      if (a.line !== b.line) return a.line - b.line;
      if (a.col !== b.col) return a.col - b.col;
      if (a.severity !== b.severity) return a.severity === "S1" ? -1 : 1;
      return 0;
    });

    var summary = { S1: 0, S2: 0, S3: 0, ok: true };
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

    // Replace tabs with 2 spaces while tracking caret column offset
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

    // Clamp very long lines to a readable window around the caret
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
        var hasOffsets = typeof d.start === "number" && typeof d.end === "number";
        if (hasOffsets) {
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
        // Skip overlapping secondary marks to preserve valid nested HTML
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

  window.GlobasaSyntax = {
    RULES: RULES,
    RULE_MAP: RULE_MAP,
    CSV_DETERMINER_TYPOS: CSV_DETERMINER_TYPOS,
    CSV_VERB_OVERRIDES: CSV_VERB_OVERRIDES,
    buildIndex: buildIndex,
    defaultIndex: defaultIndex,
    inferWordInfo: inferWordInfo,
    cleanDoxoMarkdown: cleanDoxoMarkdown,
    extractCanonicalSentences: extractCanonicalSentences,
    stripGlobasaMarkers: stripGlobasaMarkers,
    splitSentences: splitSentences,
    tokenizeSentence: tokenizeSentence,
    validateSentence: validateSentence,
    validateText: validateText,
    buildRustSnippet: buildRustSnippet,
    renderCheckedLinesHtml: renderCheckedLinesHtml
  };
})();
