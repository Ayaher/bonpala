#!/usr/bin/env node
/* Unit, morphology, corpus calibration, UI helper, and CLI smoke tests for
   data/baseyu/syntax.js and tools/baseyu/*.mjs. */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import {
  root,
  extractCorpusText,
  REFERENCE_TEXT_FILES
} from "./lexicon-lib.mjs";
import {
  RULES,
  defaultIndex,
  inferWordInfo,
  cleanTextMarkdown,
  extractBaseyuPhrases,
  validateSentence,
  validateText,
  buildRustSnippet,
  renderCheckedLinesHtml
} from "./syntax-lib.mjs";

const idx = defaultIndex();
let total = 0;
let failed = 0;

function check(label, actual, expected) {
  total += 1;
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) {
    failed += 1;
    console.error(`FAIL ${label}: got ${a}; expected ${e}`);
  }
}

function rulesOf(text, opts) {
  return validateText(text, opts).diagnostics.map((d) => d.rule);
}

/* 1. Rule catalog sanity */
check("17 Baseyu syntax rules defined", RULES.length, 17);
const ruleIds = new Set(RULES.map((r) => r.id));
check("all rule IDs unique", ruleIds.size, RULES.length);

/* 2. Positive & negative unit tests for ALL 17 rules */
const RULE_CASES = [
  // ortho-forbidden-letter-q
  ["q triggers ortho-forbidden-letter-q", "Mi quere kitab.", "ortho-forbidden-letter-q", true],
  ["kuasi does not trigger ortho-forbidden-letter-q", "Mi kuasi ariva.", "ortho-forbidden-letter-q", false],
  // ortho-non-ascii-letter
  ["accented letter triggers ortho-non-ascii-letter", "Mi viza café.", "ortho-non-ascii-letter", true],
  ["plain ASCII does not trigger ortho-non-ascii-letter", "Mi viza kape.", "ortho-non-ascii-letter", false],
  // ortho-forbidden-coda
  ["unknown word ending in x triggers ortho-forbidden-coda", "Mi viza balox.", "ortho-forbidden-coda", true],
  ["dictionary word babuj does not trigger ortho-forbidden-coda", "Mi viza babuj.", "ortho-forbidden-coda", false],
  // ortho-consonant-cluster
  ["unknown word with onset cluster triggers ortho-consonant-cluster", "Mi viza strona.", "ortho-consonant-cluster", true],
  ["valid (C)V(C) words do not trigger ortho-consonant-cluster", "Mi viza dosta i kitab.", "ortho-consonant-cluster", false],
  // vp-na-after-tense
  ["da na triggers vp-na-after-tense", "Mi da na kula.", "vp-na-after-tense", true],
  ["na da does not trigger vp-na-after-tense", "Mi na da kula.", "vp-na-after-tense", false],
  // vp-invalid-tense-stack
  ["da va triggers vp-invalid-tense-stack", "Mi da va kula.", "vp-invalid-tense-stack", true],
  ["zai da triggers vp-invalid-tense-stack", "Mi zai da kula.", "vp-invalid-tense-stack", true],
  ["da da triggers vp-invalid-tense-stack", "Mi da da kula.", "vp-invalid-tense-stack", true],
  ["attested da zai does not trigger vp-invalid-tense-stack", "Mi da zai kula.", "vp-invalid-tense-stack", false],
  ["attested be da does not trigger vp-invalid-tense-stack", "Kitab be da baca.", "vp-invalid-tense-stack", false],
  ["attested kan be does not trigger vp-invalid-tense-stack", "Kitab kan be baca.", "vp-invalid-tense-stack", false],
  ["attested wude be does not trigger vp-invalid-tense-stack", "Kitab wude be baca.", "vp-invalid-tense-stack", false],
  ["attested na zai does not trigger vp-invalid-tense-stack", "Mi na zai kula.", "vp-invalid-tense-stack", false],
  // vp-imperative-negation
  ["E na triggers vp-imperative-negation", "E na kula dat!", "vp-imperative-negation", true],
  ["Ne does not trigger vp-imperative-negation", "Ne kula dat!", "vp-imperative-negation", false],
  // vp-ne-position
  ["mid-clause ne triggers vp-ne-position", "Mi ne kula dat.", "vp-ne-position", true],
  ["sentence-start Ne does not trigger vp-ne-position", "Ne kula dat!", "vp-ne-position", false],
  ["post-comma ne does not trigger vp-ne-position", "Dosta, ne kula dat!", "vp-ne-position", false],
  // vp-no-as-verb-negation
  ["no before verb triggers vp-no-as-verb-negation", "Mi no faham Baseyu.", "vp-no-as-verb-negation", true],
  ["standalone No does not trigger vp-no-as-verb-negation", "No, mi na faham Baseyu.", "vp-no-as-verb-negation", false],
  // vp-dangling-particle
  ["trailing da triggers vp-dangling-particle", "Mi da.", "vp-dangling-particle", true],
  ["da before verb does not trigger vp-dangling-particle", "Mi da kula.", "vp-dangling-particle", false],
  // np-ni-with-numeral
  ["ni dua triggers np-ni-with-numeral", "Mi ave ni dua doma.", "np-ni-with-numeral", true],
  ["dua ni triggers np-ni-with-numeral", "Mi ave dua ni doma.", "np-ni-with-numeral", true],
  ["dua doma does not trigger np-ni-with-numeral", "Mi ave dua doma.", "np-ni-with-numeral", false],
  // np-predet-order
  ["miyo ala triggers np-predet-order", "Miyo ala dosta da komen.", "np-predet-order", true],
  ["ala miyo does not trigger np-predet-order", "Ala miyo dosta da komen.", "np-predet-order", false],
  // np-dangling-ni-or-di
  ["trailing ni triggers np-dangling-ni-or-di", "Mi viza ni.", "np-dangling-ni-or-di", true],
  ["di without numeral triggers np-dangling-ni-or-di", "Kitab di bon.", "np-dangling-ni-or-di", true],
  ["kitab di un does not trigger np-dangling-ni-or-di", "Dis es kitab di un.", "np-dangling-ni-or-di", false],
  ["kitab di 2 does not trigger np-dangling-ni-or-di", "Dis es kitab di 2.", "np-dangling-ni-or-di", false],
  // clause-dangling-prep-or-rel
  ["trailing ko triggers clause-dangling-prep-or-rel", "Mi da anda ko.", "clause-dangling-prep-or-rel", true],
  ["trailing en with yan allowed (Grammar Ch. 3)", "Dis es doma yan mi ju en.", "clause-dangling-prep-or-rel", false],
  ["trailing de with kahan question allowed (Baseyu phrases)", "Kahan es tu de?", "clause-dangling-prep-or-rel", false],
  // clause-question-particle-punct
  ["mid-sentence ma triggers clause-question-particle-punct", "Tu ma faham Baseyu?", "clause-question-particle-punct", true],
  ["final ma without ? triggers clause-question-particle-punct", "Tu faham Baseyu ma.", "clause-question-particle-punct", true],
  ["final ma with ? does not trigger clause-question-particle-punct", "Tu faham Baseyu ma?", "clause-question-particle-punct", false],
  // lex-globasa-interference
  ["Globasa le triggers lex-globasa-interference", "Mi le kula.", "lex-globasa-interference", true],
  ["Globasa plu triggers lex-globasa-interference", "Mi viza plu doma.", "lex-globasa-interference", true],
  ["English the triggers lex-globasa-interference", "Mi viza the doma.", "lex-globasa-interference", true],
  ["valid Baseyu sen/ji/fe/den/nil/sama do not trigger interference", "Mi viza den sama.", "lex-globasa-interference", false],
  // lex-unknown-word
  ["phonotactically valid unknown word triggers lex-unknown-word", "Mi viza talubo.", "lex-unknown-word", true],
  ["checkLexicon:false suppresses lex-unknown-word", "Mi viza talubo.", "lex-unknown-word", false, { checkLexicon: false }]
];

for (const [label, sentence, ruleId, shouldTrigger, opts] of RULE_CASES) {
  const hits = rulesOf(sentence, opts).includes(ruleId);
  check(label, hits, shouldTrigger);
}

/* 3. Morphology, acronyms & CSV_CLASS_OVERRIDES tests */
const DERIVED_CASES = [
  ["pagufikar", "derived", "n"],
  ["ubezazixin", "derived", "n"],
  ["kantane", "derived", "adj"],
  ["nafikar", "derived", "v"],
  ["dostaza", "derived", "v"],
  ["dostado", "dict", "adj"],
  ["fikaremo", "dict", "adv"],
  ["kuzin-sala", "dict", "n"],
  ["kuxi-kuxi", "reduplication", "adj"],
  ["dosta-kitab", "compound", "n"],
  [".KJ.", "acronym", "n"]
];
for (const [word, expectedSource, expectedClass] of DERIVED_CASES) {
  const info = inferWordInfo(word, idx);
  check(`inferWordInfo(${word}).known`, info.known, true);
  check(`inferWordInfo(${word}).source`, info.source, expectedSource);
  check(`inferWordInfo(${word}).classes includes ${expectedClass}`, info.classes.includes(expectedClass), true);
}

check("CSV override: ito has pron role", Boolean(inferWordInfo("ito", idx).roles.pron), true);
check("CSV override: dan has conj role", Boolean(inferWordInfo("dan", idx).roles.conj), true);
check("CSV override: xude has mood role", Boolean(inferWordInfo("xude", idx).roles.mood), true);
check("CSV override: dara has prep role", Boolean(inferWordInfo("dara", idx).roles.prep), true);
check("CSV override: anik has det role", Boolean(inferWordInfo("anik", idx).roles.det), true);

/* 4. Official Baseyu corpus regression checks */
for (const rel of REFERENCE_TEXT_FILES) {
  const text = cleanTextMarkdown(extractCorpusText(rel));
  const res = validateText(text, { checkLexicon: false });
  check(`${rel} has 0 S1 diagnostics`, res.summary.S1, 0);
}

const phrasesRaw = fs.readFileSync(path.join(root, "resources/baseyu/grammar/baseyu-phrases.md"), "utf8");
const phrasesRes = validateText(extractBaseyuPhrases(phrasesRaw).join("\n"), { checkLexicon: true });
check("baseyu-phrases.md has 0 S1 diagnostics", phrasesRes.summary.S1, 0);

/* 5. Reader UI helper tests (offsets, snippets, HTML escaping) */
const multiText = "Mi da kula.\nTu na <faham> quere.";
const multiRes = validateText(multiText);
const qDiag = multiRes.diagnostics.find((d) => d.rule === "ortho-forbidden-letter-q");
check("multiline qDiag found", Boolean(qDiag), true);
check("multiline qDiag line is 2", qDiag && qDiag.line, 2);
check("multiline qDiag span is quere", qDiag && qDiag.span, "quere");
const snip = buildRustSnippet(qDiag);
check("snippet carets match span length", snip.carets, "^^^^^");
const html = renderCheckedLinesHtml(multiText, multiRes.diagnostics);
check("rendered HTML escapes <faham>", html.includes("&lt;faham&gt;"), true);
check("rendered HTML includes is-s1 mark", html.includes("reader-diag-mark is-s1"), true);
check("rendered HTML includes line 2 gutter", html.includes('data-line="2"'), true);

/* 6. CLI smoke tests */
const runNode = (script, cliArgs) => {
  try {
    const out = execFileSync(process.execPath, [path.join(root, script), ...cliArgs], { encoding: "utf8" });
    return { status: 0, out };
  } catch (err) {
    return { status: err.status || 1, out: (err.stdout || "") + (err.stderr || "") };
  }
};

const rRules = runNode("tools/baseyu/check_syntax.mjs", ["--rules"]);
check("CLI check_syntax --rules exits 0", rRules.status, 0);
check("CLI check_syntax --rules lists 17 rules", rRules.out.includes("(17)"), true);

const rBad = runNode("tools/baseyu/check_syntax.mjs", ["Mi da na kula."]);
check("CLI check_syntax flags 'da na' with exit 1", rBad.status, 1);

const rGood = runNode("tools/baseyu/check_syntax.mjs", ["Mi na da kula."]);
check("CLI check_syntax accepts 'na da' with exit 0", rGood.status, 0);

const rPhrases = runNode("tools/baseyu/check_syntax.mjs", ["--phrases"]);
check("CLI check_syntax --phrases exits 0", rPhrases.status, 0);

const rLookup = runNode("tools/baseyu/lookup_words.mjs", ["dosta", "maf", "pagufikar"]);
check("CLI lookup_words Baseyu exits 0", rLookup.status, 0);
check("CLI lookup_words shows DERIVED pagufikar", rLookup.out.includes("DERIVED  pagufikar"), true);

const rEng = runNode("tools/baseyu/lookup_words.mjs", ["--eng", "friend"]);
check("CLI lookup_words --eng friend exits 0", rEng.status, 0);
check("CLI lookup_words --eng friend returns dosta", rEng.out.includes("dosta"), true);

const rLexOk = runNode("tools/baseyu/check_lexicon.mjs", ["Mi da baca kitab nu ko miyo dosta."]);
check("CLI check_lexicon valid sentence exits 0", rLexOk.status, 0);

const rLexBad = runNode("tools/baseyu/check_lexicon.mjs", ["Mi da viza blorpo."]);
check("CLI check_lexicon unknown word exits 1", rLexBad.status, 1);

/* 7. All-17-rules baseline passage regression */
{
  const baselinePassage = [
    "Un tem, Simba da na lala en guba ko Mausa quere i café.",
    "Mausa strona balox da va talubo, i ta da da kula.",
    "Simba no faham: E na pau! Ta ne kiku, i ta da.",
    "Mausa ave ni dua doma, i miyo ala dosta viza ni.",
    "Dis es kitab di bon, i Anderokeles da anda ko.",
    "Simba le viza Mausa, i tu faham Baseyu ma."
  ].join("\n");

  const fullRes = validateText(baselinePassage, { checkLexicon: true });
  const hitRules = new Set(fullRes.diagnostics.map((d) => d.rule));
  const missing = RULES.map((r) => r.id).filter((id) => !hitRules.has(id));
  check("baseline passage covers all 17 rules", missing, []);
  check("baseline passage total diagnostics", fullRes.diagnostics.length, 19);
  check("baseline passage S1 count", fullRes.summary.S1, 15);
  check("baseline passage S2 count", fullRes.summary.S2, 4);

  const noLexRes = validateText(baselinePassage, { checkLexicon: false });
  check("baseline checkLexicon:false clears lex-unknown-word",
    noLexRes.diagnostics.some((d) => d.rule === "lex-unknown-word"),
    false
  );

  const poetryRes = validateText(baselinePassage, { checkLexicon: true, mode: "poetry" });
  check("baseline mode:poetry clears clause-question-particle-punct",
    poetryRes.diagnostics.some((d) => d.rule === "clause-question-particle-punct"),
    false
  );
}

if (failed > 0) {
  console.error(`\nBaseyu syntax tests FAILED: ${failed}/${total} checks failed.`);
  process.exit(1);
}
console.log(`Baseyu syntax tests passed (${total} checks: ${RULES.length} rules, morphology, 6 official corpora, baseline passage, UI helpers, CLI smoke tests).`);
