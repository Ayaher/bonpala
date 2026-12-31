/* Dictionary word-class metadata, guide helpers, and custom tooltip controller. */
(function () {
  "use strict";

  var HOVER_DELAY_MS = 110;
  var POINTER_FOCUS_SUPPRESS_MS = 500;
  var TOOLTIP_GAP_PX = 10;
  var VIEWPORT_PAD_PX = 12;
  var ARROW_CLAMP_PX = 16;

  var GROUPS = [
    {
      id: "content",
      title: "Content words & verbs",
      intro: "Nouns, verbs (including Globasa's verb subclasses), adjectives, and adverbs."
    },
    {
      id: "function",
      title: "Pronouns, determiners & function words",
      intro: "Closed-class words that connect phrases, point to nouns, count, or mark tense and mood."
    },
    {
      id: "correlatives",
      title: "Correlatives",
      intro: "Regular table words built from systematic prefixes (ke-, hin-, den-, ban-, moy-, nil-, alo-, sama-)."
    },
    {
      id: "phrases",
      title: "Phrases, affixes & bound roots",
      intro: "Multi-word expressions, prefixes, suffixes, and roots that only appear in compounds."
    },
    {
      id: "combined",
      title: "Combined multi-class labels",
      intro: "Entries separated by a semicolon (;) can function in more than one word class depending on context."
    }
  ];

  var DEFINITIONS = {
    /* Content words & verbs (15) */
    "n/v": {
      name: "Noun / Verb",
      meaning: "A word that names a person, place, thing, or concept (noun) or expresses an action or event (verb). In Globasa, many roots belong to this shared class and act as a noun or verb based on sentence position (e.g., *ergo* \"work\", *danse* \"dance\").",
      group: "content"
    },
    "prop n": {
      name: "Proper noun",
      meaning: "A capitalized name identifying a specific person, place, language, organization, or unique entity (e.g., *Adam*, *Franse*).",
      group: "content"
    },
    "v.tr": {
      name: "Transitive verb",
      meaning: "A verb that acts on a direct object — the person or thing receiving the action (e.g., *haja* \"need\", *gibe* \"give\"). In Globasa, these roots can also act as the corresponding noun.",
      group: "content"
    },
    "v.tr echo": {
      name: "Echo-object transitive verb",
      meaning: "A transitive verb whose optional direct object repeats (\"echoes\") the same root as the verb (e.g., *somno (lungo somno)* \"sleep (a long sleep)\", *haha* \"laugh\"). Unlike intransitive verbs, it requires *-gi* to express causation (*hahagi* \"make laugh\").",
      group: "content"
    },
    "v.intr": {
      name: "Intransitive verb",
      meaning: "A verb that does not take a direct object because the action does not pass directly onto a receiver (e.g., *idi* \"go\", *side* \"sit\"). In Globasa, adding a direct object optionally uses *-gi* to make it causative.",
      group: "content"
    },
    "v.ambi": {
      name: "Ambitransitive verb (non-agentive)",
      meaning: "A verb used either transitively (\"cause something to undergo the action\") or intransitively (\"undergo the action itself\"), with optional *-cu* in the intransitive sense (e.g., *kasiru* \"break\", *boyle* \"boil\").",
      group: "content"
    },
    "v.ambi motion": {
      name: "Ambitransitive verb of motion",
      meaning: "An ambitransitive verb of movement where the transitive form moves an object and the intransitive form means the subject moves itself, with optional *-cu* (e.g., *harka* \"move\", *esto* \"stop\", *buka* \"open\", *treme* \"shake\").",
      group: "content"
    },
    "v.ambi state": {
      name: "Ambitransitive verb of state",
      meaning: "An ambitransitive verb expressing a condition or state: transitively \"cause to have that state\", intransitively \"be in / have that state\", equivalent to *sen [root]-pul* (e.g., *termo* \"heat / be warm\", *bardi* \"chill / be cold\").",
      group: "content"
    },
    "v.ambi feeling": {
      name: "Ambitransitive verb of feeling",
      meaning: "An ambitransitive verb expressing an emotion or sensation: transitively \"cause someone to feel it\", intransitively \"feel it\", equivalent to *sen [root]-do* (e.g., *interes* \"interest / be interested\", *pilo* \"tire / be tired\").",
      group: "content"
    },
    "v.cop": {
      name: "Copula verb",
      meaning: "A linking verb that connects a subject to a noun, adjective, or description rather than expressing an action done to an object (e.g., *sen* \"be\", *kwasisen* \"seem\", *okocu* \"look\").",
      group: "content"
    },
    "v.cop tr": {
      name: "Copula / transitive verb",
      meaning: "A verb that works both as a linking (copula) verb before an adjective complement (\"feel happy\") and as a transitive verb taking a direct object (\"feel pain\"), specifically *hisi* and *ganjon*.",
      group: "content"
    },
    "v.aux": {
      name: "Auxiliary verb",
      meaning: "A helping verb placed directly before another verb to express ability, obligation, or necessity (e.g., *ger abil* \"could\", *le abil* \"was able to\").",
      group: "content"
    },
    "adj/adv": {
      name: "Adjective / Adverb",
      meaning: "A modifier word that describes a noun (adjective, telling what kind) or a verb (adverb, telling how). In Globasa, adjectives and verb-modifying adverbs share one form (e.g., *bon* \"good / well\", *velosi* \"fast / quickly\").",
      group: "content"
    },
    "prop adj/adv": {
      name: "Proper adjective / adverb",
      meaning: "A capitalized modifier derived from a proper noun such as a country, region, or culture (e.g., *Franseli* \"French\", *Afrikali* \"African\").",
      group: "content"
    },
    "adv": {
      name: "Adverb",
      meaning: "A word that modifies a verb, adjective, another adverb, or whole clause by specifying degree, manner, time, or frequency (e.g., *daydaymo* \"extremely\", *pimpan* \"often\").",
      group: "content"
    },

    /* Pronouns, determiners & function words (9) */
    "pron": {
      name: "Pronoun",
      meaning: "A word that stands in for a noun or noun phrase to avoid repetition (e.g., *mi* \"I / me\", *te* \"he / she\", *da* relative pronoun).",
      group: "function"
    },
    "poss adj": {
      name: "Possessive adjective",
      meaning: "A possessive modifier placed before a noun to show ownership or association (e.g., *misu* \"my\", *etesu* \"their\", *dasu* \"whose\").",
      group: "function"
    },
    "poss pron": {
      name: "Possessive pronoun",
      meaning: "A standalone possessive expression that replaces a possessed noun (e.g., *misu to* \"mine [thing]\", *etesu ete* \"theirs [beings]\").",
      group: "function"
    },
    "det": {
      name: "Determiner",
      meaning: "A word placed before a noun to specify which one, how many, or whether it is plural (e.g., *hin* \"this\", *den* \"that\", *plu* plural marker).",
      group: "function"
    },
    "num": {
      name: "Numeral",
      meaning: "A word representing a number or exact count (e.g., *un* \"one\", *care* \"four\", *cen* \"hundred\").",
      group: "function"
    },
    "adp": {
      name: "Adposition (preposition)",
      meaning: "A function word placed before (or, rarely, after) a noun phrase to express relations of place, time, direction, cause, or role (e.g., *in* \"in\", *cel* \"to\", *fe* general preposition).",
      group: "function"
    },
    "conj": {
      name: "Conjunction",
      meaning: "A connecting word that joins words, phrases, or clauses together (e.g., *ji* \"and\", *mas* \"but\", *eger* \"if\", *ki* \"that\").",
      group: "function"
    },
    "particle": {
      name: "Particle",
      meaning: "A short grammatical marker that modifies verb tense, mood, questions, or emphasis rather than carrying lexical meaning on its own (e.g., *le* past, *xa* future, *am* imperative, *kam* yes/no question).",
      group: "function"
    },
    "interj": {
      name: "Interjection",
      meaning: "A standalone word or exclamation expressing sudden emotion, greeting, reaction, or social formula (e.g., *a* \"ah!\", *xukra* \"thanks\").",
      group: "function"
    },

    /* Correlatives (6) */
    "det correlative": {
      name: "Determiner correlative",
      meaning: "A table word (from prefixes like *ke-*, *hin-*, *den-*, *ban-*, *moy-*, *nil-*, *alo-*, *sama-*) placed before a noun to specify which, what kind, or how many (e.g., *ke*, *alo*, *alonumer*).",
      group: "correlatives"
    },
    "pron correlative": {
      name: "Pronoun correlative",
      meaning: "A table word standing in for a thing (*-to/-oto*) or animate being (*-te/-ete*), such as *keto* \"what\", *bante* \"somebody\", *moyto* \"everything\".",
      group: "correlatives"
    },
    "poss adj correlative": {
      name: "Possessive adjective correlative",
      meaning: "A table word ending in *-su* placed before a noun to indicate possession (e.g., *kesu* \"whose\", *bansu* \"somebody's\", *alosu* \"somebody else's\").",
      group: "correlatives"
    },
    "adj/adv correlative": {
      name: "Adjective / adverb correlative",
      meaning: "A table word ending in *-pul* describing kind or quality, acting as either adjective or adverb (e.g., *kepul* \"what kind / how\", *hinpul* \"this kind / like this\").",
      group: "correlatives"
    },
    "adv correlative": {
      name: "Adverb correlative",
      meaning: "A table word expressing place (*-loka*), time (*-watu*), reason (*-seba*), manner (*-maner*), or degree (*-mo*), such as *keloka* \"where\", *moywatu* \"always\".",
      group: "correlatives"
    },
    "conj correlative": {
      name: "Conjunction correlative",
      meaning: "A correlative expression used to introduce a subordinate clause (e.g., *denloka hu* \"where, wherever\", *denmaner hu* \"in the way that\").",
      group: "correlatives"
    },

    /* Phrases, affixes & bound roots (15) */
    "phrase": {
      name: "Phrase",
      meaning: "A fixed multi-word expression or grammatical combination functioning as a unit in a sentence (e.g., *cel na* \"in order to\", *imi am* \"let's\").",
      group: "phrases"
    },
    "noun phrase": {
      name: "Noun phrase",
      meaning: "A multi-word expression that occupies a noun or pronoun slot in a sentence (e.g., *maximum te* \"as many as possible\").",
      group: "phrases"
    },
    "verb phrase": {
      name: "Verb phrase",
      meaning: "A multi-word verbal expression acting as a single predicate (e.g., *ger preferi* \"would rather\", *sen peldo* \"feel like\").",
      group: "phrases"
    },
    "adj phrase": {
      name: "Adjective phrase",
      meaning: "A multi-word expression that modifies a noun (e.g., *un solo* \"a single\").",
      group: "phrases"
    },
    "adj/adv phrase": {
      name: "Adjective / adverb phrase",
      meaning: "A multi-word expression that modifies either a noun or a verb (e.g., *maxim jaldi* \"at the earliest\", *maxim dyer* \"at the latest\").",
      group: "phrases"
    },
    "adv phrase": {
      name: "Adverb phrase",
      meaning: "A multi-word expression that modifies a verb, adjective, or clause (e.g., *max or min* \"more or less\").",
      group: "phrases"
    },
    "prep phrase": {
      name: "Prepositional phrase",
      meaning: "A multi-word phrase introduced by a preposition (often *fe*) expressing time, place, manner, or logical relation (e.g., *fe misal* \"for example\", *fe ban mara* \"once\").",
      group: "phrases"
    },
    "conj phrase": {
      name: "Conjunction phrase",
      meaning: "A multi-word expression that links words, clauses, or list items (e.g., *ji max oto* \"et cetera, and so on\").",
      group: "phrases"
    },
    "pfx": {
      name: "Prefix",
      meaning: "An affix attached to the start of a word to change its meaning or grammatical function (e.g., *nen-* negation, *be-* passive, *xor-* beginning).",
      group: "phrases"
    },
    "n/v + sfx": {
      name: "Noun / verb suffix",
      meaning: "A suffix attached to the end of a word to derive a noun or noun/verb (e.g., *-dom* building, *-yen* person, *-din* day).",
      group: "phrases"
    },
    "v.tr + sfx": {
      name: "Transitive verb suffix",
      meaning: "A suffix attached to a word to derive a transitive verb (e.g., *-gi* causative \"make / cause to\", *-pel* \"drive / push\").",
      group: "phrases"
    },
    "v.intr + sfx": {
      name: "Intransitive verb suffix",
      meaning: "A suffix attached to a word to derive an intransitive verb (specifically *-cu* \"become / get / turn into\").",
      group: "phrases"
    },
    "adj/adv + sfx": {
      name: "Adjective / adverb suffix",
      meaning: "A suffix attached to a word to derive an adjective/adverb (e.g., *-li* relating to, *-pul* full of, *-bon* good/well).",
      group: "phrases"
    },
    "adv + sfx": {
      name: "Adverb suffix",
      meaning: "A suffix attached to an adjective/adverb to derive an adverb of degree or manner modifying another adjective/adverb (specifically *-mo*).",
      group: "phrases"
    },
    "bound root": {
      name: "Bound root",
      meaning: "A meaningful root morpheme that cannot stand alone as an independent word and only appears combined with other roots (e.g., *ciber-*, *eko-*, *holo-*).",
      group: "phrases"
    },

    /* Combined multi-class labels (17) */
    "n/v; interj": {
      name: "Noun / verb; interjection",
      meaning: "Functions as a noun/verb in a clause or as a standalone exclamation or greeting (e.g., *bonxanse* \"(good) luck / good luck!\").",
      group: "combined"
    },
    "v.tr; interj": {
      name: "Transitive verb; interjection",
      meaning: "Functions as a transitive verb (and related noun) or as a standalone exclamation (e.g., *afarin* \"applaud / well done!\", *aham* \"understand / got it!\").",
      group: "combined"
    },
    "v.tr; v.intr + prep": {
      name: "Transitive verb; intransitive verb (+ preposition)",
      meaning: "Functions transitively with a direct object, or intransitively without a direct object / with a prepositional phrase (e.g., *ogar* \"inhabit / reside\", *suferi* \"suffer from / suffer\").",
      group: "combined"
    },
    "v.tr echo; interj": {
      name: "Echo-object transitive verb; interjection",
      meaning: "Functions as an echo-object transitive verb (and related noun) or as a standalone interjection (e.g., *bonjiwa* \"live well / greetings!\").",
      group: "combined"
    },
    "v.tr echo; v.intr + prep": {
      name: "Echo-object transitive verb; intransitive verb (+ preposition)",
      meaning: "Functions as an echo-object transitive verb or as an intransitive verb that can take a prepositional complement (e.g., *kadam* \"step / tread\", *rol* \"play a role / participate\").",
      group: "combined"
    },
    "v.intr; interj": {
      name: "Intransitive verb; interjection",
      meaning: "Functions as an intransitive verb (and related noun) or as a standalone exclamation (e.g., *ajela* \"hurry / hurry up!\", *bonata* \"be welcome / welcome!\").",
      group: "combined"
    },
    "v.ambi feeling; interj": {
      name: "Ambitransitive verb of feeling; interjection",
      meaning: "Functions as a verb of feeling (\"cause to feel / feel\") or as an exclamation (e.g., *wao* \"amaze / be amazed / wow!\", *ufue* \"disgust / yuck!\").",
      group: "combined"
    },
    "adj/adv; interj": {
      name: "Adjective / adverb; interjection",
      meaning: "Functions as an adjective/adverb modifying a noun or verb, or as a standalone exclamation (e.g., *kufi* \"enough!\", *mimbay* \"obviously!\").",
      group: "combined"
    },
    "adj/adv; v.aux": {
      name: "Adjective / adverb; auxiliary verb",
      meaning: "Globasa's verb/adj-adv class: acts as an auxiliary verb directly before another verb or as an adjective/adverb modifier (*abil* \"can/able\", *ingay* \"should\", *musi* \"must\", *nenabil* \"unable\").",
      group: "combined"
    },
    "det; adv": {
      name: "Determiner; adverb",
      meaning: "Functions as a determiner before a noun or as an adverb modifying a verb or clause (e.g., *max* \"more\", *maxori* \"most / mostly\").",
      group: "combined"
    },
    "det; adj/adv": {
      name: "Determiner; adjective / adverb",
      meaning: "Functions as a determiner before a noun (\"the sole, the only\") or as an adjective/adverb (\"alone\"), specifically *solo*.",
      group: "combined"
    },
    "det correlative; adv": {
      name: "Determiner correlative; adverb",
      meaning: "A quantity correlative (*-kwanti*) used either as a determiner before a noun (\"some amount of\") or as an adverb (\"somewhat\"), such as *bankwanti*, *alokwanti*.",
      group: "combined"
    },
    "adv correlative; conj": {
      name: "Adverb correlative; conjunction",
      meaning: "A correlative expression used both adverbially and as a comparative conjunction (specifically *denmo... kom...* \"as... as...\").",
      group: "combined"
    },
    "num; det": {
      name: "Numeral; determiner",
      meaning: "Functions both as a cardinal number (\"one\") and as a specific indefinite determiner (\"a certain\"), specifically *un*.",
      group: "combined"
    },
    "num correlative; det": {
      name: "Numeral correlative; determiner",
      meaning: "Functions as the number zero and as the negative determiner correlative \"no / none\" (specifically *nil*).",
      group: "combined"
    },
    "adp; pfx": {
      name: "Adposition; prefix",
      meaning: "Functions as a standalone preposition before a noun phrase or as a prefix attached to another word (specifically *lefe* \"before / pre-\" and *xafe* \"after / post-\").",
      group: "combined"
    },
    "particle; adv": {
      name: "Particle; adverb",
      meaning: "Functions as a grammatical tense particle before a verb or as a standalone adverb (specifically *nun* present-tense marker / \"now\").",
      group: "combined"
    }
  };

  var CATEGORY_LABELS = {
    "affix": "Affix",
    "bound root": "Bound root",
    "derived": "Derived",
    "other": "Other",
    "phrase": "Phrase",
    "proper word": "Proper word",
    "root": "Root"
  };

  var CANONICAL_ORDER = Object.keys(DEFINITIONS);

  function resolveConfig(explicitConfig) {
    if (explicitConfig && typeof explicitConfig === "object") return explicitConfig;
    if (typeof window !== "undefined" && window.AppLanguages && typeof window.AppLanguages.active === "function") {
      var pack = window.AppLanguages.active();
      if (pack && pack.wordClasses && typeof pack.wordClasses === "object") {
        return pack.wordClasses;
      }
    }
    return {
      languageName: "Globasa",
      groups: GROUPS,
      definitions: DEFINITIONS,
      categoryLabels: CATEGORY_LABELS
    };
  }

  function activeWords(wordsPayload) {
    if (wordsPayload) return wordsPayload;
    if (typeof window !== "undefined" && window.AppLanguages && typeof window.AppLanguages.active === "function") {
      var pack = window.AppLanguages.active();
      if (pack && pack.data && pack.data.words) return pack.data.words;
    }
    return typeof window !== "undefined" ? window.GLOBASA_WORDS : null;
  }

  function categoryLabel(category, config) {
    var cfg = resolveConfig(config);
    var labels = cfg.categoryLabels || CATEGORY_LABELS;
    var key = String(category == null ? "" : category).trim();
    if (!key) return "";
    var low = key.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(labels, low)) {
      return labels[low];
    }
    return key.charAt(0).toUpperCase() + key.slice(1);
  }

  function defaultEscape(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function formatMeaning(value, escapeHtml) {
    var esc = typeof escapeHtml === "function" ? escapeHtml : defaultEscape;
    return esc(value).replace(/\*([^*]+)\*/g, "<em>$1</em>");
  }

  function resolvePart(part, config) {
    var cfg = resolveConfig(config);
    var defs = cfg.definitions || DEFINITIONS;
    var langName = cfg.languageName || "Globasa";
    var key = String(part || "").trim();
    if (!key) return null;
    if (defs[key]) {
      return {
        name: defs[key].name,
        meaning: defs[key].meaning,
        group: defs[key].group
      };
    }

    var suffixNote = "";
    var base = key;
    if (base.slice(-6) === " + sfx") {
      base = base.slice(0, -6).trim();
      suffixNote = " suffix";
    } else if (base.slice(-7) === " + prep") {
      base = base.slice(0, -7).trim();
      suffixNote = " (+ preposition)";
    } else if (base.slice(-12) === " correlative") {
      base = base.slice(0, -12).trim();
      suffixNote = " correlative";
    } else if (base.slice(-7) === " phrase") {
      base = base.slice(0, -7).trim();
      suffixNote = " phrase";
    }

    if (base !== key && defs[base]) {
      var baseDef = defs[base];
      return {
        name: baseDef.name + suffixNote,
        meaning: baseDef.name + suffixNote + " — based on: " + baseDef.meaning,
        group: suffixNote === " correlative" ? "correlatives" : (suffixNote === " suffix" || suffixNote === " phrase" ? "phrases" : baseDef.group)
      };
    }

    return {
      name: key,
      meaning: "Word-class label from the " + langName + " dictionary.",
      group: "content"
    };
  }

  function describe(label, wordsPayload, config) {
    var cfg = resolveConfig(config);
    var defs = cfg.definitions || DEFINITIONS;
    var langName = cfg.languageName || "Globasa";
    var code = String(label == null ? "" : label).trim();
    var payload = activeWords(wordsPayload);
    var csvCodes = payload && payload.classCodes && Array.isArray(payload.classCodes[code])
      ? payload.classCodes[code].slice()
      : [];
    var count = payload && payload.classes && typeof payload.classes[code] === "number"
      ? payload.classes[code]
      : 0;

    if (defs[code]) {
      return {
        code: code,
        name: defs[code].name,
        meaning: defs[code].meaning,
        group: defs[code].group,
        csvCodes: csvCodes,
        count: count
      };
    }

    var parts = code.split(";").map(function (p) { return p.trim(); }).filter(Boolean);
    if (parts.length > 1) {
      var resolved = parts.map(function (p) { return resolvePart(p, cfg); }).filter(Boolean);
      return {
        code: code,
        name: resolved.map(function (r) { return r.name; }).join("; "),
        meaning: "Can function in more than one class: " + resolved.map(function (r) { return r.name.toLowerCase(); }).join(", or ") + ".",
        group: "combined",
        csvCodes: csvCodes,
        count: count
      };
    }

    var single = resolvePart(code, cfg);
    return {
      code: code,
      name: single ? single.name : code,
      meaning: single ? single.meaning : "Word-class label from the " + langName + " dictionary.",
      group: single ? single.group : "content",
      csvCodes: csvCodes,
      count: count
    };
  }

  function list(wordsPayload, config) {
    var cfg = resolveConfig(config);
    var defs = cfg.definitions || DEFINITIONS;
    var order = Object.keys(defs);
    var payload = activeWords(wordsPayload);
    var keys = payload && payload.classes ? Object.keys(payload.classes) : order.slice();
    var orderIndex = Object.create(null);
    for (var i = 0; i < order.length; i += 1) {
      orderIndex[order[i]] = i;
    }

    var items = keys.map(function (key) {
      return describe(key, payload, cfg);
    });

    items.sort(function (a, b) {
      var ia = Object.prototype.hasOwnProperty.call(orderIndex, a.code) ? orderIndex[a.code] : 10000;
      var ib = Object.prototype.hasOwnProperty.call(orderIndex, b.code) ? orderIndex[b.code] : 10000;
      if (ia !== ib) return ia - ib;
      return a.code.localeCompare(b.code);
    });

    return items;
  }

  function grouped(wordsPayload, config) {
    var cfg = resolveConfig(config);
    var groups = cfg.groups || GROUPS;
    var items = list(wordsPayload, cfg);
    var buckets = Object.create(null);
    for (var i = 0; i < groups.length; i += 1) {
      buckets[groups[i].id] = [];
    }
    for (var j = 0; j < items.length; j += 1) {
      var item = items[j];
      var target = buckets[item.group] ? item.group : groups[0].id;
      buckets[target].push(item);
    }

    var result = [];
    for (var k = 0; k < groups.length; k += 1) {
      var g = groups[k];
      if (!buckets[g.id].length) continue;
      result.push({
        id: g.id,
        title: g.title,
        intro: g.intro,
        items: buckets[g.id]
      });
    }
    return result;
  }

  function attachTooltip(options) {
    var opts = options || {};
    var view = opts.view;
    var tooltip = opts.tooltip;
    var escapeHtml = typeof opts.escapeHtml === "function" ? opts.escapeHtml : defaultEscape;
    var wordsPayload = opts.words || activeWords(null);
    var classConfig = opts.config || null;
    var getWordsFn = typeof opts.getWords === "function" ? opts.getWords : null;
    var getConfigFn = typeof opts.getConfig === "function" ? opts.getConfig : null;
    var triggerSelector = ".dict-class-trigger[data-word-class], .col-tip-trigger[data-tip-title]";

    var activeEl = null;
    var hoverTimer = null;
    var pendingEl = null;
    var lastPointerDownTs = 0;

    function clearHoverTimer() {
      if (hoverTimer !== null) {
        window.clearTimeout(hoverTimer);
        hoverTimer = null;
      }
      pendingEl = null;
    }

    function isOpen() {
      return Boolean(activeEl && !tooltip.hidden);
    }

    function close() {
      clearHoverTimer();
      if (activeEl) {
        activeEl.classList.remove("is-tooltip-active");
        if (activeEl.removeAttribute) activeEl.removeAttribute("aria-describedby");
        activeEl = null;
      }
      tooltip.hidden = true;
      tooltip.removeAttribute("data-placement");
      tooltip.style.left = "";
      tooltip.style.top = "";
      tooltip.style.visibility = "";
      if (tooltip.style.removeProperty) {
        tooltip.style.removeProperty("--tip-arrow-x");
      }
    }

    function positionTooltip() {
      if (!activeEl || tooltip.hidden) return;
      if (typeof document !== "undefined" && document.contains && !document.contains(activeEl)) {
        close();
        return;
      }
      var rect = activeEl.getBoundingClientRect();
      var vv = window.visualViewport;
      var vw = vv ? vv.width : window.innerWidth;
      var vh = vv ? vv.height : window.innerHeight;
      var vx = vv ? vv.offsetLeft : 0;
      var vy = vv ? vv.offsetTop : 0;

      if (rect.bottom < vy || rect.top > vy + vh) {
        close();
        return;
      }

      var tipW = tooltip.offsetWidth;
      var tipH = tooltip.offsetHeight;
      var topClear = window.innerWidth <= 700 ? VIEWPORT_PAD_PX : 74;
      var hasMobileBar = window.innerWidth <= 700 &&
        document.body && document.body.classList &&
        document.body.classList.contains("has-bottom-nav") &&
        !document.body.classList.contains("is-keyboard-open");
      var bottomClear = hasMobileBar ? 70 : VIEWPORT_PAD_PX;
      var placement = "top";
      var top = rect.top - tipH - TOOLTIP_GAP_PX;
      if (top < vy + topClear) {
        placement = "bottom";
        top = rect.bottom + TOOLTIP_GAP_PX;
      }
      var maxTop = Math.max(vy + VIEWPORT_PAD_PX, vy + vh - tipH - bottomClear);
      top = Math.max(vy + VIEWPORT_PAD_PX, Math.min(top, maxTop));

      var centerX = rect.left + rect.width / 2;
      var left = centerX - tipW / 2;
      var maxLeft = Math.max(vx + VIEWPORT_PAD_PX, vx + vw - tipW - VIEWPORT_PAD_PX);
      left = Math.max(vx + VIEWPORT_PAD_PX, Math.min(left, maxLeft));

      var arrowX = Math.max(ARROW_CLAMP_PX, Math.min(centerX - left, Math.max(ARROW_CLAMP_PX, tipW - ARROW_CLAMP_PX)));

      tooltip.setAttribute("data-placement", placement);
      tooltip.style.left = Math.round(left) + "px";
      tooltip.style.top = Math.round(top) + "px";
      if (tooltip.style.setProperty) {
        tooltip.style.setProperty("--tip-arrow-x", Math.round(arrowX) + "px");
      }
    }

    function openFor(el) {
      if (!el || !el.getAttribute) return;
      var code = el.getAttribute("data-word-class");
      var html = "";
      if (code) {
        var currentWords = getWordsFn ? getWordsFn() : wordsPayload;
        var currentConfig = getConfigFn ? getConfigFn() : classConfig;
        var info = describe(code, currentWords, currentConfig);
        html =
          '<div class="ct-head">' +
            '<strong class="ct-name">' + escapeHtml(info.name) + '</strong>' +
            '<span class="ct-code">' + escapeHtml(info.code) + '</span>' +
          '</div>' +
          '<p class="ct-meaning">' + formatMeaning(info.meaning, escapeHtml) + '</p>';
      } else {
        var title = el.getAttribute("data-tip-title");
        if (!title) return;
        var body = el.getAttribute("data-tip-body") || "";
        html =
          '<div class="ct-head">' +
            '<strong class="ct-name">' + escapeHtml(title) + '</strong>' +
          '</div>' +
          '<p class="ct-meaning">' + formatMeaning(body, escapeHtml) + '</p>';
      }
      close();
      activeEl = el;
      activeEl.classList.add("is-tooltip-active");
      if (tooltip.id && activeEl.setAttribute) {
        activeEl.setAttribute("aria-describedby", tooltip.id);
      }
      tooltip.innerHTML = html;
      tooltip.style.visibility = "hidden";
      tooltip.hidden = false;
      positionTooltip();
      tooltip.style.visibility = "";
    }

    view.addEventListener("pointerdown", function (event) {
      var el = event.target && event.target.closest ? event.target.closest(triggerSelector) : null;
      if (el) lastPointerDownTs = Date.now();
    });

    view.addEventListener("pointerover", function (event) {
      if (event.pointerType !== "mouse") return;
      var el = event.target && event.target.closest ? event.target.closest(triggerSelector) : null;
      if (!el || el === activeEl || el === pendingEl) return;
      clearHoverTimer();
      pendingEl = el;
      hoverTimer = window.setTimeout(function () {
        var target = pendingEl;
        pendingEl = null;
        hoverTimer = null;
        if (target && (!document.contains || document.contains(target))) {
          openFor(target);
        }
      }, HOVER_DELAY_MS);
    });

    view.addEventListener("pointerout", function (event) {
      if (event.pointerType !== "mouse") return;
      var related = event.relatedTarget;
      if (pendingEl && !(related && pendingEl.contains(related))) {
        clearHoverTimer();
      }
      if (activeEl) {
        var leftEl = event.target && event.target.closest ? event.target.closest(triggerSelector) : null;
        if (leftEl === activeEl && !(related && (activeEl.contains(related) || tooltip.contains(related)))) {
          close();
        }
      }
    });

    view.addEventListener("focusin", function (event) {
      var el = event.target && event.target.closest ? event.target.closest(triggerSelector) : null;
      if (!el) return;
      /* Pointer clicks focus the button right before emitting click; let click own toggling. */
      if (Date.now() - lastPointerDownTs < POINTER_FOCUS_SUPPRESS_MS) return;
      clearHoverTimer();
      openFor(el);
    });

    view.addEventListener("focusout", function (event) {
      if (!activeEl) return;
      var leftEl = event.target && event.target.closest ? event.target.closest(triggerSelector) : null;
      var related = event.relatedTarget;
      if (leftEl === activeEl && !(related && (activeEl.contains(related) || tooltip.contains(related)))) {
        close();
      }
    });

    view.addEventListener("click", function (event) {
      var el = event.target && event.target.closest ? event.target.closest(triggerSelector) : null;
      if (!el) return;
      clearHoverTimer();
      if (el === activeEl) {
        close();
      } else {
        openFor(el);
      }
    });

    tooltip.addEventListener("pointerout", function (event) {
      if (event.pointerType !== "mouse" || !activeEl) return;
      var related = event.relatedTarget;
      if (related && (tooltip.contains(related) || activeEl.contains(related))) return;
      close();
    });

    document.addEventListener("click", function (event) {
      if (!isOpen()) return;
      var target = event.target;
      if (tooltip.contains(target)) return;
      if (target && target.closest && target.closest(triggerSelector)) return;
      close();
    });

    window.addEventListener("scroll", positionTooltip, true);
    window.addEventListener("resize", positionTooltip);
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", positionTooltip);
      window.visualViewport.addEventListener("scroll", positionTooltip);
    }

    return {
      close: close,
      isOpen: isOpen,
      setWords: function (nextWords, nextConfig) {
        wordsPayload = nextWords || null;
        if (nextConfig !== undefined) classConfig = nextConfig || null;
        close();
      }
    };
  }

  window.GlobasaWordClasses = {
    GROUPS: GROUPS,
    DEFINITIONS: DEFINITIONS,
    CATEGORY_LABELS: CATEGORY_LABELS,
    categoryLabel: categoryLabel,
    formatMeaning: formatMeaning,
    describe: describe,
    list: list,
    grouped: grouped,
    attachTooltip: attachTooltip
  };
})();
