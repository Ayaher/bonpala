/* Globasa language pack registration. */
(function () {
  "use strict";

  if (!window.AppLanguages) return;

  var WC = window.GlobasaWordClasses;

  window.AppLanguages.register({
    id: "globasa",
    name: "Globasa",
    logo: "globasa.svg",
    tagline: "Globasa practice",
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
        { label: "Verb phrases", categories: ["vp"], enabled: true },
        { label: "Noun phrases", categories: ["np"], enabled: true },
        { label: "Clauses & word order", categories: ["clause"], enabled: true },
        { label: "Punctuation & repetition", categories: ["punctuation", "lexical-order"], enabled: true },
        { label: "Spelling", categories: ["lexicon"], enabledKey: "checkLexicon" }
      ],
      spellingTip: "Flags words that aren't in the Globasa dictionary (proper names are ignored).",
      poetryTip: "Allows poetic word order using 'el' (SOV/OSV) without flagging it as an error."
    },
    dictionarySource: {
      label: "word-list.csv",
      href: "https://github.com/Globasa-Team/cdn-files/blob/main/api2/word-list.csv"
    },
    footerAttribution: [
      { text: "An unofficial practice companion for " },
      { label: "Globasa", href: "https://globasa.net" },
      { text: ". Grammar summarized from the " },
      { label: "Complete Globasa Grammar", href: "https://xwexi.globasa.net/eng/gramati" },
      { text: "; vocabulary from the official " },
      { label: "word-list.csv", href: "https://github.com/Globasa-Team/cdn-files/blob/main/api2/word-list.csv" },
      { text: ". Word lookups: " },
      { label: "Menalari", href: "https://menalari.globasa.net/eng/" },
      { text: "." }
    ],
    exerciseDirections: {
      toTarget: "en-gl",
      fromTarget: "gl-en"
    },
    wordClasses: WC ? {
      languageName: "Globasa",
      groups: WC.GROUPS,
      definitions: WC.DEFINITIONS,
      categoryLabels: WC.CATEGORY_LABELS,
      sourceLabel: "word-list.csv",
      sourceHref: "https://github.com/Globasa-Team/cdn-files/blob/main/api2/word-list.csv"
    } : null,
    data: {
      words: window.GLOBASA_WORDS || null,
      curriculum: window.GLOBASA_CURRICULUM || null,
      grammar: window.GLOBASA_GRAMMAR || null,
      tenses: window.GLOBASA_TENSES || null,
      syntax: window.GlobasaSyntax || null
    }
  });
})();
