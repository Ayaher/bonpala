/* Baseyu language pack registration. */
(function () {
  "use strict";

  if (!window.AppLanguages) return;

  var GROUPS = [
    {
      id: "content",
      title: "Content words & verbs",
      intro: "Nouns, verbs, modal verbs, adjectives, and adverbs. Most Baseyu nouns and verbs convert freely without affixes."
    },
    {
      id: "function",
      title: "Pronouns, determiners & function words",
      intro: "Closed-class words that stand in for nouns, quantify, link clauses, mark tense/aspect/mood, or express reactions."
    },
    {
      id: "affixes",
      title: "Affixes",
      intro: "Prefixes and suffixes that adapt with optional connecting vowels or consonants to preserve Baseyu's (C)V(C) syllable structure."
    },
    {
      id: "combined",
      title: "Combined multi-class labels",
      intro: "Entries separated by a semicolon (;) can function in more than one word class depending on context."
    }
  ];

  var DEFINITIONS = {
    /* Content words & verbs */
    "n": {
      name: "Noun",
      meaning: "A word naming a person, place, thing, concept, or proper name (e.g., *dosta* \"friend\", *kitab* \"book\"). Baseyu forms plurals with *ni* before the noun, and most nouns can also act as verbs.",
      group: "content"
    },
    "v": {
      name: "Verb",
      meaning: "A word expressing an action, event, or state (e.g., *kula* \"eat\", *faham* \"understand\"). Tense, aspect, mood, negation, and passive voice are marked with particles before the verb.",
      group: "content"
    },
    "v.mod": {
      name: "Modal verb",
      meaning: "A helping verb placed before another verb to express mood or conditionality: *kude* (\"could\") and *wude* (\"would\").",
      group: "content"
    },
    "adj": {
      name: "Adjective",
      meaning: "A modifier describing a noun's quality, state, or origin (e.g., *abil* \"able\", *abitoyi* \"habitual\", *abonedo* \"subscribed\").",
      group: "content"
    },
    "adv": {
      name: "Adverb",
      meaning: "A word modifying a verb, adjective, another adverb, or clause for manner, time, frequency, or degree — often derived with *-(e)mo* (e.g., *abilemo* \"capably\", *silensumo* \"quietly\").",
      group: "content"
    },

    /* Function words */
    "pron": {
      name: "Pronoun",
      meaning: "A personal, possessive, demonstrative, or interrogative pronoun standing in for a noun phrase (e.g., *mi* \"I/me\", *hum* \"they/them\", *dis* \"this/these\").",
      group: "function"
    },
    "det": {
      name: "Determiner",
      meaning: "A word placed before a noun to specify quantity, number, or scope (e.g., *ala* \"all\", *adero* \"other\", *ata* \"eight\").",
      group: "function"
    },
    "prep": {
      name: "Preposition",
      meaning: "A function word placed before a noun phrase to mark location, direction, time, or relation (e.g., *a* \"at/to\", *an* \"on/onto\", *beza* \"without\").",
      group: "function"
    },
    "conj": {
      name: "Conjunction",
      meaning: "A connecting word joining words, phrases, or clauses (e.g., *agar* \"if/whether\", *ce* \"than\", *duran* \"during/while\").",
      group: "function"
    },
    "particle": {
      name: "Particle",
      meaning: "A short grammatical marker for tense, aspect, mood, negation, passive voice, ordinals, or question tone (e.g., *da* past, *va* future, *zai* continuous, *be* passive, *ba* confirmation).",
      group: "function"
    },
    "interj": {
      name: "Interjection",
      meaning: "A standalone exclamation, greeting, or conversational formula (e.g., *amen*, *abeg* \"please (slang)\", *awe* \"yes (slang)\").",
      group: "function"
    },

    /* Affixes */
    "pfx": {
      name: "Prefix",
      meaning: "An affix attached to the beginning of a root, often with an optional connecting vowel or consonant in parentheses to keep (C)V(C) syllables (e.g., *a(h)-*, *anti(y)-*, *pag(u)-*, *re(h)-*).",
      group: "affixes"
    },
    "sfx": {
      name: "Suffix",
      meaning: "An affix attached to the end of a root, with an optional connecting sound in parentheses (e.g., *-(a)bil* ability, *-(e)mo* adverb, *-(i)za* causative verb).",
      group: "affixes"
    },

    /* Combined multi-class labels */
    "n; interj": {
      name: "Noun; interjection",
      meaning: "Used either as a noun or as a standalone greeting, toast, or farewell (e.g., *cau* \"goodbye\", *kanbe* \"cheers\", *xexe* \"thanks\").",
      group: "combined"
    },
    "prep; conj": {
      name: "Preposition; conjunction",
      meaning: "Functions as a preposition before a noun phrase or as a conjunction linking clauses (e.g., *hata* \"until/even\", *sim a* \"similar to/like\").",
      group: "combined"
    },
    "adj; adv": {
      name: "Adjective; adverb",
      meaning: "Functions as either an adjective modifying a noun or an adverb modifying a verb or comparison (specifically *mas* \"more\" and *nista* \"next\").",
      group: "combined"
    },
    "adj; prep": {
      name: "Adjective; preposition",
      meaning: "Describes position as either an adjective modifier or a spatial preposition (specifically *atas* \"above/top\" and *nije* \"below/under\").",
      group: "combined"
    },
    "conj; particle": {
      name: "Conjunction; particle",
      meaning: "Introduces a subordinate clause while also serving as a structural clause particle (specifically *yan* for relative clauses and *cewa* for content clauses).",
      group: "combined"
    },
    "adj; interj": {
      name: "Adjective; interjection",
      meaning: "Used as a positive descriptive adjective or as an enthusiastic exclamation (specifically *lekeri* \"good, great, nice, awesome, tasty\").",
      group: "combined"
    },
    "adv; conj": {
      name: "Adverb; conjunction",
      meaning: "Marks prior time either as an adverb or as a clause-linking conjunction (specifically *kabela* \"before, previously\").",
      group: "combined"
    },
    "adv; particle": {
      name: "Adverb; particle",
      meaning: "Acts as a time adverb or as a pre-verbal perfect-aspect marker (specifically *ja* \"already\").",
      group: "combined"
    },
    "adv; prep": {
      name: "Adverb; preposition",
      meaning: "Expresses passage across something either adverbially or before a noun phrase (specifically *abura* \"through, across\").",
      group: "combined"
    },
    "n; adj; prep": {
      name: "Noun; adjective; preposition",
      meaning: "A multi-class spatial/extent word usable as a noun, modifier, or preposition (specifically *zaidi* \"beyond\").",
      group: "combined"
    },
    "pron; conj": {
      name: "Pronoun; conjunction",
      meaning: "Serves both as the distal demonstrative pronoun/determiner and as a clause conjunction (specifically *dat* \"that, those\").",
      group: "combined"
    }
  };

  var CATEGORY_LABELS = {
    "affix": "Affix",
    "compound": "Compound",
    "derived": "Derived",
    "other": "Other",
    "phrase": "Phrase",
    "proper word": "Proper word",
    "root": "Root"
  };

  window.AppLanguages.register({
    id: "baseyu",
    name: "Baseyu",
    logo: "baseyu.svg",
    tagline: "Baseyu practice",
    summary: "Course · Grammar · Dictionary · Reader",
    defaultRoute: "#/",
    capabilities: {
      home: true,
      grammar: true,
      dictionary: true,
      reader: true,
      syntaxCheck: true
    },
    readerConfig: {
      scopes: [
        { label: "Orthography & interference", categories: ["ortho"], enabled: true },
        { label: "Verb phrases", categories: ["vp"], enabled: true },
        { label: "Noun phrases", categories: ["np"], enabled: true },
        { label: "Clauses & punctuation", categories: ["clause"], enabled: true },
        { label: "Spelling", categories: ["lexicon"], enabledKey: "checkLexicon" }
      ],
      spellingTip: "Flags words that aren't in the Baseyu dictionary or productive derivations (proper names are ignored).",
      poetryTip: "Relaxes the trailing '?' requirement after sentence-final 'ma' for poetic or verse lines."
    },
    dictionarySource: {
      label: "Baseyu Word List",
      href: null
    },
    footerAttribution: [
      { text: "An unofficial practice companion for Baseyu. Vocabulary from the official Baseyu Word List; grammar reference co-written by Andrew Meyer and Vicente Costalago." }
    ],
    exerciseDirections: {
      toTarget: "en-by",
      fromTarget: "by-en"
    },
    wordClasses: {
      languageName: "Baseyu",
      groups: GROUPS,
      definitions: DEFINITIONS,
      categoryLabels: CATEGORY_LABELS,
      sourceLabel: "Baseyu Word List",
      sourceHref: null
    },
    data: {
      words: window.BASEYU_WORDS || null,
      curriculum: window.BASEYU_CURRICULUM || null,
      grammar: window.BASEYU_GRAMMAR || null,
      tenses: window.BASEYU_TENSES || null,
      syntax: window.BaseyuSyntax || null
    }
  });
})();
