#!/usr/bin/env node
/* Unit, calibration, and CLI tests for tools/lexicon-lib.mjs (POS inference),
   tools/syntax-lib.mjs, and tools/check_syntax.mjs. */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { root, CSV_DETERMINER_TYPOS, inferWordInfo } from "./lexicon-lib.mjs";
import { RULES, cleanDoxoMarkdown, extractCanonicalSentences, validateSentence, validateText, buildRustSnippet, renderCheckedLinesHtml } from "./syntax-lib.mjs";

const CLI = path.join(root, "tools/globasa/check_syntax.mjs");

function ruleHits(text, ruleId, opts = {}) {
  return validateText(text, opts).diagnostics.filter((d) => d.rule === ruleId);
}

function assertFlags(text, ruleId, opts = {}) {
  const hits = ruleHits(text, ruleId, opts);
  assert.ok(hits.length > 0, `Expected rule "${ruleId}" to flag: ${JSON.stringify(text)}`);
}

function assertClean(text, ruleId, opts = {}) {
  const hits = ruleHits(text, ruleId, opts);
  assert.equal(hits.length, 0, `Expected rule "${ruleId}" NOT to flag ${JSON.stringify(text)}, got: ${hits.map((h) => h.message).join("; ")}`);
}

/* ------------------------------------------- 1. POS & morphology inference */

{
  // Roots
  assert.ok(inferWordInfo("kitabu").roles.has("noun"));
  assert.ok(!inferWordInfo("kitabu").roles.has("verb"), "kitabu (b) must not be a verb");
  assert.ok(inferWordInfo("yam").roles.has("v_tr"));
  assert.ok(inferWordInfo("idi").roles.has("v_intr"));
  assert.ok(inferWordInfo("buka").roles.has("v_ambi"));
  assert.ok(inferWordInfo("sen").roles.has("v_cop"));
  assert.ok(inferWordInfo("abil").roles.has("v_aux"));
  assert.ok(inferWordInfo("meli").roles.has("adj"));
  assert.ok(inferWordInfo("daymo").roles.has("adv"));
  assert.ok(inferWordInfo("maxim").roles.has("adv"));

  // Derivations
  assert.ok(inferWordInfo("termogi").roles.has("v_tr"));
  assert.ok(inferWordInfo("termocu").roles.has("v_intr"));
  assert.ok(inferWordInfo("doxodo").roles.has("adj"));
  assert.ok(inferWordInfo("termopul").roles.has("adj"));
  assert.ok(inferWordInfo("velosimo").roles.has("adv"));
  assert.ok(inferWordInfo("safeya").roles.has("noun"));
  assert.ok(inferWordInfo("inya").roles.has("verb"));
  assert.equal(inferWordInfo("beyam").passive, true);
  assert.ok(inferWordInfo("beyam").roles.has("verb"));
  assert.equal(inferWordInfo("duyam").durative, true);
  assert.ok(inferWordInfo("duyam").roles.has("verb"));

  // Hyphenated & fused compounds
  const hyph = inferWordInfo("basa-taytido");
  assert.equal(hyph.known, true);
  assert.equal(hyph.kind, "compound");
  assert.ok(hyph.roles.has("adj"));

  const fused = inferWordInfo("rubahelari");
  assert.equal(fused.known, true);
  assert.equal(fused.kind, "compound-fused");
  assert.ok(fused.roles.has("noun"));

  // Upstream CSV determiner typos treated as nouns
  assert.equal(CSV_DETERMINER_TYPOS.size, 7);
  for (const word of CSV_DETERMINER_TYPOS) {
    const info = inferWordInfo(word);
    assert.ok(info.roles.has("noun"), `${word} should have noun role`);
    assert.ok(!info.roles.has("det"), `${word} must not have det role`);
  }

  // Derived du- gerund entries also serve as durative/habitual verbs (Grammar Ch. 7)
  for (const duVerb of ["dudoxo", "dudanse", "duergo"]) {
    const info = inferWordInfo(duVerb);
    assert.ok(info.roles.has("verb"), `${duVerb} should have verb role`);
    assert.equal(info.durative, true, `${duVerb} should be marked durative`);
  }

  // Upstream CSV verb override (midiyam matches sobayam/axamyam = b.oj)
  assert.ok(inferWordInfo("midiyam").roles.has("v_tr"), "midiyam should have v_tr role");
  assertClean("Koski dur na midiyam, te loga.", "vp-missing-verb-after-marker");
}

/* ------------------------------------------- 2. Minimal pairs for every rule */

const testedRules = new Set();
function testPair(ruleId, bad, good, opts = {}) {
  testedRules.add(ruleId);
  for (const b of bad) assertFlags(b, ruleId, opts);
  for (const g of good) assertClean(g, ruleId, opts);
}

testPair("vp-detached-affix", [
  "Pingo le be yam mi.",
  "Mi du yam pingo."
], [
  "Pingo le beyam mi.",
  "Mi duyam pingo."
]);

testPair("vp-no-before-tense", [
  "Mi no le yam pingo.",
  "Te no xa ata.",
  "Mi no ger idi.",
  "No am yam!",
  "Te no jale fini."
], [
  "Mi le no yam pingo.",
  "Te xa no ata.",
  "Mi ger no idi.",
  "Am no yam!",
  "Te jale no fini."
]);

testPair("vp-invalid-tense-stack", [
  "Am le yam pingo!",
  "Mi na xa idi.",
  "Mi na le yam.",
  "Te ger xa ata.",
  "Mi le nun xa yam.",
  "Te u le yam."
], [
  "Mi le nun yam pingo.",
  "Mi xa le yam pingo.",
  "Mi ger le yam pingo.",
  "Mi le jaxa buka dwer.",
  "Te sen yampul, fe na le yam total pitza.",
  "Am nun ofplasi rinjon."
]);

testPair("vp-missing-verb-after-marker", [
  "Mi le hox.",
  "Te xa bimar.",
  "To ger bon.",
  "Mi le kitabu.",
  "Am bon!"
], [
  "Mi le sen hox.",
  "Te xa sen bimar.",
  "To ger sen bon.",
  "Am sen bon!",
  "Te xa no.",
  "Te abil na huru ji pul evolugi sesu personya.",
  "Mi le dudoxo gazeta.",
  "Te esto na dudanse.",
  "Te sen yampul, fe na le yam total pitza."
]);

testPair("vp-modal-missing-na", [
  "Mi abil idi cel dom.",
  "Yu musi sen bon.",
  "Te ingay yam pingo.",
  "Mi abil doxo kitabu."
], [
  "Mi abil na idi cel dom.",
  "Yu musi na sen bon.",
  "Te ingay na yam pingo.",
  "Mi no abil.",
  "Te sen abil person."
]);

testPair("vp-passive-intransitive", [
  "Te le beidi.",
  "Kitabu le bekitabu."
], [
  "Pingo le beyam mi.",
  "Dwer le bebukagi."
]);

testPair("vp-passive-agent-fal", [
  "Pingo le beyam fal mi.",
  "Kitabu xa besafegi fal Ana."
], [
  "Pingo le beyam mi.",
  "Kitabu eskrido fal Ana."
]);

testPair("np-dangling-determiner", [
  "Mi suki hin.",
  "Te le oko den.",
  "Moy sen bon.",
  "Nil le ata."
], [
  "Mi suki hinto.",
  "Te le oko den kitabu.",
  "Moyte sen bon.",
  "Nilte le ata.",
  "To sen sama kom dento."
]);

testPair("np-dangling-possessive", [
  "To sen misu.",
  "Hin kitabu sen tesu."
], [
  "To sen misu to.",
  "Hin kitabu sen tesu to.",
  "Misu maxim bala doste le ata."
]);

testPair("np-specifier-order", [
  "Dua hin kitabu sen day.",
  "Plu misu doste le ata.",
  "Daymo kitabu sen hinloka.",
  "Mi hare godomo pingo."
], [
  "Hin dua kitabu sen day.",
  "Misu plu doste le ata.",
  "Multi kitabu sen hinloka.",
  "Daymo multi kitabu sen hinloka.",
  "Te befuraha multi den dao."
]);

testPair("np-comparative-confusion", [
  "Mi hare maxmo kitabu.",
  "Mi hare maxmo to.",
  "Te sen max day.",
  "Te sen min bon kom mi."
], [
  "Mi hare max kitabu.",
  "Mi hare max to.",
  "Te sen maxmo day.",
  "Te sen minmo bon kom mi.",
  "Mi vole max bon xey."
]);

testPair("clause-hu-missing-resumptive", [
  "Te sen femixu hu lubi mi.",
  "Kitabu hu mi doxo sen day."
], [
  "Te sen femixu hu da lubi mi.",
  "Kitabu hu mi doxo da sen day.",
  "Denwatu hu mi ata, te somno.",
  "Kitabudom hu denloka mi ergo sen day.",
  "Imisu Patre, hu yu sen in Janatu."
]);

testPair("clause-ku-missing-reported-question", [
  "Mi no jixi kete le cudu to.",
  "Te swal keto mi vole."
], [
  "Mi no jixi ku kete le cudu to.",
  "Te swal ku keto mi vole.",
  "Kete le cudu to?",
  "Mi loga keto!?",
  "Te no jixi ku te xa ewreka sesu ogar kemaner."
]);

testPair("clause-ki-for-indirect-question", [
  "Mi no jixi ki hinto sen keto.",
  "Te jixi ki to le okur kewatu."
], [
  "Mi no jixi ku hinto sen keto.",
  "Te jixi ku to le okur kewatu."
]);

testPair("clause-kam-misplaced", [
  "Yu kam sen yamkal?",
  "Mi jixi kam yu ata."
], [
  "Kam yu sen yamkal?",
  "Mi no jixi ku kam yu ata.",
  "Kama yu ata kam no, mi xa idi."
]);

testPair("clause-preposition-dangling", [
  "Mi idi cel.",
  "Te sen in, ji mi sen ex."
], [
  "Mi idi cel dom.",
  "Fe folo, te le idi.",
  "Te le idi fe na lala.",
  "Kama ete xencu in kam ex gamiya."
]);

testPair("clause-el-in-svo", [
  "Mi yam el pingo.",
  "Patre mwa el matre."
], [
  "Mi yam pingo.",
  "Patre el matre mwa.",
  "El matre patre mwa."
]);
// Poetry mode allows poetic el-order without flagging
assertClean("El dento mi fikir.", "clause-el-in-svo", { mode: "poetry" });

testPair("clause-missing-copula-ke", [
  "Myaw keloka?",
  "Jaxnedin kewatu?",
  "Yu kepul?"
], [
  "Myaw sen keloka?",
  "Jaxnedin sen kewatu?",
  "Yu sen kepul?",
  "Keloka?"
]);

testPair("clause-unbalanced-delimiters", [
  "Mi le loga, \"Hinto sen bon.",
  "Te le ata (xafe midi."
], [
  "Mi le loga, \"Hinto sen bon.\"",
  "Te le ata (xafe midi).",
  "\"Hinto sen bon. Dento sen bur.\""
]);

testPair("lexical-duplicate-word", [
  "Mi yam yam pingo.",
  "Mi le oko pingo pingo."
], [
  "To sen daymo daymo teli.",
  "Mi le le yam pingo.",
  "Mas… mas… dento sen misu name!",
  "Ha ha, yu sen amusane."
]);

testPair("lexical-unknown-token", [
  "Mi le zorblax pingo."
], [
  "Mi le yam pingo.",
  "Ana le oko Rita."
], { checkLexicon: true });

// Ensure every declared rule ID in RULES is tested above
for (const rule of RULES) {
  assert.ok(testedRules.has(rule.id), `Missing minimal-pair test for rule "${rule.id}"`);
}

/* --------------------------------- 3. Official corpus regression tests */

// 3a. 150 Canonical Sentences: 0 S1 diagnostics
{
  const canonicalRaw = fs.readFileSync(path.join(root, "resources/globasa/author-notes/150-canonical-sentences.md"), "utf8");
  const lines = extractCanonicalSentences(canonicalRaw);
  assert.ok(lines.length >= 140, `Expected >=140 canonical sentences, got ${lines.length}`);
  const canonicalErrors = [];
  for (const line of lines) {
    const res = validateText(line, { checkLexicon: false });
    for (const d of res.diagnostics) {
      if (d.severity === "S1") canonicalErrors.push({ line, ...d });
    }
  }
  assert.equal(canonicalErrors.length, 0, `Canonical sentences S1 errors: ${JSON.stringify(canonicalErrors, null, 2)}`);
}

// 3b. Doxo corpus (resources/globasa/doxo/*.md): strictly 0 S1 diagnostics across all 12 files.
{
  const doxoDir = path.join(root, "resources/globasa/doxo");
  const files = fs.readdirSync(doxoDir).filter((f) => f.endsWith(".md")).sort();
  assert.ok(files.length >= 12, `Expected >=12 Doxo files, got ${files.length}`);

  for (const file of files) {
    const cleaned = cleanDoxoMarkdown(fs.readFileSync(path.join(doxoDir, file), "utf8"));
    const res = validateText(cleaned, {
      mode: file.startsWith("poema-") ? "poetry" : "prose",
      checkLexicon: false
    });
    const s1 = res.diagnostics.filter((d) => d.severity === "S1");
    assert.equal(s1.length, 0, `Unexpected S1 diagnostics in ${file}: ${JSON.stringify(s1, null, 2)}`);
  }
}

/* ----------------------------------------------------- 4. CLI smoke tests */

{
  // Valid standalone sentence exits 0
  const okOut = execFileSync("node", [CLI, "Mi no abil na idi."], { encoding: "utf8" });
  assert.match(okOut, /S1=0/);

  // Invalid standalone sentence exits 1
  let failed = false;
  try {
    execFileSync("node", [CLI, "Mi no le yam pingo."], { encoding: "utf8", stdio: "pipe" });
  } catch (err) {
    failed = err.status === 1;
    assert.match(err.stdout, /vp-no-before-tense/);
  }
  assert.ok(failed, "Expected invalid sentence CLI run to exit 1");

  // --json structure
  const jsonOut = execFileSync("node", [CLI, "--json", "Mi le yam pingo."], { encoding: "utf8" });
  const parsed = JSON.parse(jsonOut);
  assert.equal(parsed.summary.ok, true);
  assert.equal(parsed.summary.S1, 0);
  assert.ok(Array.isArray(parsed.results));

  // --stdin
  const stdinOut = execFileSync("node", [CLI, "--stdin", "--json"], {
    input: "Mi le yam pingo.\nTe sen bon.\n",
    encoding: "utf8"
  });
  const stdinParsed = JSON.parse(stdinOut);
  assert.equal(stdinParsed.summary.targets, 2);
  assert.equal(stdinParsed.summary.S1, 0);

  // --rules
  const rulesOut = execFileSync("node", [CLI, "--rules", "--json"], { encoding: "utf8" });
  const rulesList = JSON.parse(rulesOut);
  assert.equal(rulesList.length, RULES.length);
}

// Validate single sentence API directly (quote check active in validateSentence)
assert.equal(validateSentence('Mi le loga, "Bon.').some((d) => d.rule === "clause-unbalanced-delimiters"), true);

/* ------------------------------ 5. Offsets & Reader diagnostic UI helpers */
{
  const sample = 'Mi le yam pingo.\nTe no le ata.\nMi le loga, "Bon.';
  const report = validateText(sample, { checkLexicon: false });
  assert.equal(report.diagnostics.length, 2);

  const d1 = report.diagnostics.find((d) => d.rule === "vp-no-before-tense");
  assert.ok(d1, "Expected vp-no-before-tense on line 2");
  assert.equal(d1.line, 2);
  assert.equal(d1.col, 4);
  assert.equal(sample.slice(d1.start, d1.end), "no le");
  assert.equal(d1.lineText, "Te no le ata.");

  const d2 = report.diagnostics.find((d) => d.rule === "clause-unbalanced-delimiters");
  assert.ok(d2, "Expected clause-unbalanced-delimiters on line 3");
  assert.equal(d2.line, 3);
  assert.equal(sample.slice(d2.start, d2.end), '"');

  const snip = buildRustSnippet(d1);
  assert.equal(snip.lineLabel, "2");
  assert.equal(snip.codeLine, "Te no le ata.");
  assert.equal(snip.caretPad, "   ");
  assert.equal(snip.carets, "^^^^^");

  const html = renderCheckedLinesHtml(sample, report.diagnostics);
  assert.ok(html.includes('id="reader-check-line-2"'));
  assert.ok(html.includes('class="reader-diag-mark is-s1"'));
  assert.ok(html.includes(`data-diag-id="${d1.id}"`));
  assert.ok(html.includes(`data-diag-rule="${d1.rule}"`));
  assert.ok(html.includes(`data-diag-severity="${d1.severity}"`));
  assert.ok(html.includes("data-diag-message="));
  assert.ok(!/class="reader-diag-mark[^"]*"[^>]*\stitle=/.test(html), "Must not emit native title attribute on .reader-diag-mark");
  assert.ok(html.includes(">no le</mark>"));

  const xssText = "<script>x</script>";
  const xssHtml = renderCheckedLinesHtml(xssText, validateText(xssText, { checkLexicon: true }).diagnostics);
  assert.ok(!xssHtml.includes("<script>"), "Must escape raw HTML");
  assert.ok(xssHtml.includes("&lt;") && xssHtml.includes("&gt;"), "Must escape angle brackets");

  // Overlapping diagnostics on the same line must still produce valid non-nested HTML
  const overlapHtml = renderCheckedLinesHtml("Mi no le yam.", [
    { id: "diag-0", severity: "S1", rule: "r1", message: "m1", start: 3, end: 8, line: 1 },
    { id: "diag-1", severity: "S2", rule: "r2", message: "m2", start: 5, end: 12, line: 1 }
  ]);
  assert.equal((overlapHtml.match(/<mark\b/g) || []).length, 1);
  assert.equal((overlapHtml.match(/<\/mark>/g) || []).length, 1);
}

/* ------------------------------ 6. All-21-rules baseline passage regression */
{
  const baselinePassage = [
    "Avayar le sen Tamil fempoemayen. Te jiwa fe cennyan 3 LND (lefe nunli daywatumon.",
    "Te sen daycinonpul, mas te le burfahuri. Ban din, te ger xa idi cel alo deha ji te musi cudu fruta.",
    "Te no le xoru na anda. Hay multi termo. Te rahatu bax daymo drevo.",
    "Drevo sen pul fe maxmo fruta, ji syahe prumu sen tesu. Te vole hin.",
    "Mannini hu folpasa le beata. Avayar du anda, ji te voka el mannini.",
    "Mannini le bevoka fal Avayar. Te peti of, cel na cudu bannumer fruta fruta. Fruta keloka?",
    "Nini swal keto te vole, mas Avayar no jixi ki fruta sen kepul.",
    "Avayar kam vole termodoo fruta or nentermodo fruta? Te haha ji loga, \"Kemaner to sen ible ki fruta sen termodo?\""
  ].join("\n");

  const fullRes = validateText(baselinePassage, { checkLexicon: true });
  const hitRules = new Set(fullRes.diagnostics.map((d) => d.rule));
  const missing = RULES.map((r) => r.id).filter((id) => !hitRules.has(id));
  assert.equal(missing.length, 0, `Baseline passage missed rule(s): ${missing.join(", ")}`);
  assert.equal(fullRes.diagnostics.length, 22);
  assert.equal(fullRes.summary.S1, 17);
  assert.equal(fullRes.summary.S2, 5);

  const noLexRes = validateText(baselinePassage, { checkLexicon: false });
  assert.equal(noLexRes.diagnostics.some((d) => d.rule === "lexical-unknown-token"), false);

  const poetryRes = validateText(baselinePassage, { checkLexicon: true, mode: "poetry" });
  assert.equal(poetryRes.diagnostics.some((d) => d.rule === "clause-el-in-svo"), false);
}

console.log(`Syntax tests passed (${RULES.length} rules, POS inference, 150 canonical sentences, 12 Doxo files, baseline passage, offsets/UI helpers, CLI smoke tests).`);
