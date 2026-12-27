/* Renders every screen once and fails if an authoring marker survives into the
   markup — `{{Globasa}}` in data/curriculum.js or `globasa` in backticks in
   data/grammar.js / data/tenses.js. A leak means a view escaped authored text
   without going through prose()/inlineFormat(). */
import fs from "node:fs";
import vm from "node:vm";

const store = {};
const localStorage = {
  getItem: (key) => (key in store ? store[key] : null),
  setItem: (key, value) => { store[key] = String(value); },
  removeItem: (key) => { delete store[key]; }
};

const sandbox = {
  window: { localStorage },
  document: {
    title: "",
    /* navFor only highlights links; there is no DOM here. */
    querySelectorAll: () => []
  },
  localStorage,
  console
};
const context = vm.createContext(sandbox);

const FILES = [
  "data/words.js",
  "data/curriculum.js",
  "data/grammar.js",
  "data/tenses.js",
  "js/normalize.js",
  "js/diff.js",
  "js/storage.js",
  "js/exercise-engine.js",
  "js/review.js",
  "js/word-lookup.js",
  "js/text-reader.js",
  "js/views.js"
];

for (const file of FILES) {
  vm.runInContext(fs.readFileSync(file, "utf8"), context, { filename: file });
}

const curriculum = sandbox.window.GLOBASA_CURRICULUM;
const views = sandbox.window.GlobasaViews;
const engine = sandbox.window.GlobasaEngine;

const failures = [];

function check(label, html) {
  if (!html) {
    failures.push(`${label}: rendered nothing`);
    return;
  }
  /* Braces or backticks anywhere in the markup — text or attributes — mean a
     marker reached the browser. */
  const braces = html.match(/.{0,50}\{\{.{0,50}/);
  if (braces) failures.push(`${label}: unrendered marker — ${braces[0]}`);
  const ticks = html.match(/.{0,50}`.{0,50}/);
  if (ticks) failures.push(`${label}: unrendered backtick — ${ticks[0]}`);
}

const dictState = { dict: { query: "", classFilter: "all", categoryFilter: "all", limit: 40 } };
const dashboardHtml = views.dashboard({});
check("dashboard", dashboardHtml);
const grammarHtml = views.grammar();
const settingsHtml = views.settings();
check("grammar", grammarHtml);
check("settings", settingsHtml);
check("reference", views.reference());
check("dictionary", views.dictionary(dictState));
const readerEditHtml = views.reader({ reader: { text: "", mode: "edit" } });
check("reader/edit", readerEditHtml);
if (!readerEditHtml.includes('id="reader-input"') || !readerEditHtml.includes('id="reader-read-btn"')) {
  failures.push("reader/edit: input or read button missing");
}
const readerReadHtml = views.reader({
  reader: { text: 'Mi lubi nendoste.\n<script>alert("x")</script>', mode: "read" }
});
check("reader/read", readerReadHtml);
if (!readerReadHtml.includes('data-gl-lookup-force="true"')) {
  failures.push("reader/read: missing data-gl-lookup-force container");
}
if (!readerReadHtml.includes("is-derived-lookup")) {
  failures.push("reader/read: missing derived lookup span");
}
if (readerReadHtml.includes("<script>") || !readerReadHtml.includes("&lt;script&gt;")) {
  failures.push("reader/read: failed to escape raw HTML");
}

const grammarData = sandbox.window.GLOBASA_GRAMMAR;
const grammarChapterIds = ["core"].concat(grammarData.sections.map((section) => section.id)).concat(["tenses", "study"]);
for (const chapterId of grammarChapterIds) {
  check(`grammar/${chapterId}`, views.grammar(chapterId));
}
if (!grammarHtml.includes('href="#/grammar/core"') || !grammarHtml.includes('href="#/grammar/tenses"')) {
  failures.push("grammar: chapter index links are missing");
}
if (grammarHtml.includes('id="g-sounds"')) {
  failures.push("grammar: chapter content should not be inlined on the index");
}
const tenseHtml = views.grammar("tenses");
if (!tenseHtml.includes('id="g-tenses"') || !tenseHtml.includes('id="tense-group-simple"')) {
  failures.push("grammar/tenses: tense chapter content is missing");
}
if (views.grammarChapterTitle("tenses") !== "Verb tenses, without conjugation") {
  failures.push("grammarChapterTitle: tense chapter title is missing");
}
if (!settingsHtml.includes('id="dynamic-toggle"') ||
  !settingsHtml.includes('data-action="reset-progress"') ||
  !settingsHtml.includes('data-action="sign-out"')) {
  failures.push("settings: practice, progress, or sign-out control is missing");
}

for (const area of curriculum.areas) {
  check(`area/${area.id}`, views.areaPage(area.id));
}

if (!dashboardHtml.includes('href="#/area/foundations"')) {
  failures.push("dashboard: compact area links are missing");
}
if (!/class="slot is-[a-z]+ is-challenge"/.test(dashboardHtml)) {
  failures.push("dashboard: challenge slot is missing");
}
if (dashboardHtml.includes("challenge-tag") || dashboardHtml.includes("slot-star")) {
  failures.push("dashboard: challenge chip or slot star should not be rendered");
}

const challengeConcept = curriculum.byId["chal-foundations"];
const foundationArea = views.areaPage("foundations");
if (!views.isChallenge(challengeConcept)) failures.push("isChallenge: chal-foundations was not detected");
if (views.isChallenge(curriculum.byId["read-s14-tyojan-de-bwaw"])) {
  failures.push("isChallenge: a story that mentions challenge was detected");
}
if (!/class="concept-card [^"]*is-challenge/.test(foundationArea)) {
  failures.push("area/foundations: challenge card styling is missing");
}
if (foundationArea.includes("challenge-tag")) {
  failures.push("area/foundations: challenge chip should not be rendered");
}

const firstConcept = curriculum.concepts[0];
const secondConcept = curriculum.concepts[1];
const lastConcept = curriculum.concepts[curriculum.concepts.length - 1];
if (!views.nextConcept(firstConcept.id) || views.nextConcept(firstConcept.id).id !== secondConcept.id) {
  failures.push("nextConcept: did not follow the curriculum order");
}
if (views.nextConcept(lastConcept.id) !== null) {
  failures.push("nextConcept: returned a concept after the last lesson");
}

sandbox.window.GlobasaStorage.finishLesson(firstConcept.id, 10, 10);
const masteredResults = views.results(firstConcept.id, null);
if (!masteredResults.includes(`href="#/lesson/${secondConcept.id}"`)) {
  failures.push("results: mastered lesson has no next-concept link");
}
if (!masteredResults.includes('aria-keyshortcuts="n"')) {
  failures.push("results: next-concept shortcut is missing");
}

let screens = 0;
let readingScreens = 0;
for (const concept of curriculum.concepts) {
  const item = curriculum.byId[concept.id];
  check(`lesson/${concept.id}`, views.lesson(concept.id));

  if (concept.area === "reading") {
    if (!views.hasReadingText(item)) failures.push(`hasReadingText: ${concept.id} returned false`);
    const readHtml = views.reading(concept.id);
    screens += 1;
    readingScreens += 1;
    check(`reading/${concept.id}`, readHtml);
    if (!readHtml.includes('class="reading-text" data-gl-lookup="all"')) {
      failures.push(`reading/${concept.id}: missing lookup-enabled .reading-text container`);
    }
    if (!readHtml.includes('data-action="start-questions"') || !readHtml.includes(">Next<")) {
      failures.push(`reading/${concept.id}: missing Next button`);
    }
    if (!readHtml.includes(`href="#/lesson/${concept.id}"`)) {
      failures.push(`reading/${concept.id}: missing back-to-lesson link`);
    }
    const enTitleInLookup = /data-gl-lookup="[^"]*"[^>]*>[^<]*reading-title-en/.test(readHtml) ||
      /data-gl-lookup="[^"]*">[^<]*<span class="reading-title-en">/.test(readHtml);
    if (enTitleInLookup) {
      failures.push(`reading/${concept.id}: .reading-title-en must not be inside data-gl-lookup`);
    }
  } else if (views.hasReadingText(item)) {
    failures.push(`hasReadingText: non-reading concept ${concept.id} returned true`);
  }

  concept.exercises.forEach((exercise, index) => {
    screens += 1;
    check(`exercise/${exercise.id}`, views.exercise(concept.id, index, engine.createSession(item, index)));

    /* Answer it wrong so the feedback branch — correct answer, diff, explanation
       — is checked too. */
    const session = engine.createSession(item, index);
    const rendered = engine.instance(session, exercise);
    session.response = rendered.type === "mcq" ? (rendered.correct + 1) % rendered.options.length : "definitely wrong";
    session.feedback = engine.evaluate(rendered, session.response);
    session.submitted = true;
    session.results[rendered.id] = session.feedback.correct;
    check(`feedback/${exercise.id}`, views.exercise(concept.id, index, session));
  });
}

if (!views.reading(firstConcept.id).includes("Page not found")) {
  failures.push("reading: non-reading concept did not return Page not found");
}
const sampleReading = curriculum.concepts.find((concept) => concept.area === "reading");
sandbox.window.GlobasaStorage.setWordLookup(true);
const readingHintOn = views.reading(sampleReading.id);
sandbox.window.GlobasaStorage.setWordLookup(false);
const readingHintOff = views.reading(sampleReading.id);
sandbox.window.GlobasaStorage.setWordLookup(true);
if (!readingHintOn.includes("Hover or tap any Globasa word for its definition.")) {
  failures.push("reading: word-lookup hint missing when enabled");
}
if (readingHintOff.includes("Hover or tap any Globasa word for its definition.")) {
  failures.push("reading: word-lookup hint shown when disabled");
}

if (failures.length) {
  console.error(`Render tests failed (${failures.length}):`);
  failures.slice(0, 25).forEach((line) => console.error("  " + line));
  process.exit(1);
}

console.log(`Render tests passed (${screens * 2 - readingScreens + 5 + curriculum.areas.length + grammarChapterIds.length} screens, ${curriculum.concepts.length} lessons, ${readingScreens} reading views, ${curriculum.areas.length} areas, ${grammarChapterIds.length} grammar chapters).`);
