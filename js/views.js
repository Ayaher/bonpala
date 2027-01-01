/* HTML rendering for every screen. Content is authored, but all user/dictionary text is escaped. */
(function () {
  "use strict";

  var WC = window.GlobasaWordClasses;
  var BACK_ICON = '<svg class="btn-back-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"></path></svg>';
  var KEYBOARD_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="2.5"></rect><path d="M6.5 9.5h.01M10 9.5h.01M13.5 9.5h.01M17 9.5h.01M7 13h.01M10.5 13h.01M14 13h.01M17.5 13h.01M8 16h8"></path></svg>';

  function activeLang() {
    if (window.AppLanguages && typeof window.AppLanguages.active === "function") {
      return window.AppLanguages.active();
    }
    return null;
  }

  function activeLangName() {
    var pack = activeLang();
    return (pack && pack.name) ? pack.name : "Globasa";
  }

  function activeWords() {
    var pack = activeLang();
    if (pack && pack.data && pack.data.words) return pack.data.words;
    return window.GLOBASA_WORDS || { count: 0, classes: {}, classCodes: {}, categories: {}, entries: [] };
  }

  function activeCurriculum() {
    var pack = activeLang();
    if (pack && pack.data && pack.data.curriculum) return pack.data.curriculum;
    return window.GLOBASA_CURRICULUM || { areas: [], concepts: [], byId: {}, totals: { concepts: 0, exercises: 0 } };
  }

  function activeGrammar() {
    var pack = activeLang();
    if (pack && pack.data && pack.data.grammar) return pack.data.grammar;
    return window.GLOBASA_GRAMMAR || null;
  }

  function activeTenses() {
    var pack = activeLang();
    if (pack && pack.data && pack.data.tenses) return pack.data.tenses;
    return window.GLOBASA_TENSES || null;
  }

  function activeWordClassesConfig() {
    var pack = activeLang();
    return (pack && pack.wordClasses) ? pack.wordClasses : null;
  }

  function activeSyntax() {
    var pack = activeLang();
    if (pack && pack.data && pack.data.syntax) return pack.data.syntax;
    return window.GlobasaSyntax || null;
  }

  function hasCapability(cap) {
    if (window.AppLanguages && typeof window.AppLanguages.hasCapability === "function") {
      return window.AppLanguages.hasCapability(cap);
    }
    return true;
  }

  function defaultRoute() {
    if (window.AppLanguages && typeof window.AppLanguages.defaultRouteFor === "function") {
      return window.AppLanguages.defaultRouteFor();
    }
    return "#/";
  }

  function hasMultipleLanguages() {
    return Boolean(window.AppLanguages && typeof window.AppLanguages.hasMultiple === "function" && window.AppLanguages.hasMultiple());
  }

  function exerciseKbInlineToggleHtml(extraClass) {
    return (
      '<button class="dict-widget-kb-toggle exercise-kb-inline-toggle' + (extraClass ? " " + extraClass : "") + '" id="exercise-kb-inline-toggle" type="button" aria-pressed="true" aria-label="Use compact keyboard" title="Use compact keyboard" hidden>' +
        KEYBOARD_ICON +
        '<span>Compact</span>' +
      '</button>'
    );
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  /* Prose with {{Globasa}} markers set in the citation face. Authoring rule:
     mark only text that sits inside English prose, never a whole Globasa line. */
  function prose(value) {
    return esc(value).replace(/\{\{(.+?)\}\}/g, '<span class="gl">$1</span>');
  }

  /* Word-list glosses mark italic hints with underscores: pen (_writing utensil_). */
  function gloss(value) {
    return esc(value).replace(/_([^_]+)_/g, "<em>$1</em>");
  }

  function area(areaId) {
    var C = activeCurriculum();
    return C.areas.filter(function (item) { return item.id === areaId; })[0] || { title: areaId, blurb: "" };
  }

  function concept(conceptId, session) {
    if (session && session.concept && session.concept.id === conceptId) return session.concept;
    return activeCurriculum().byId[conceptId] || null;
  }

  function recordFor(conceptId) {
    return window.GlobasaStorage.getConcept(conceptId) || { answers: {}, bestScore: null, lastScore: null, runs: 0 };
  }

  function answeredCount(record) {
    return Object.keys(record.answers || {}).length;
  }

  /* Challenge lessons carry a chal- id; titles alone are unreliable because some
     reading stories mention the word "challenge". */
  function isChallenge(item) {
    return Boolean(item && item.id.indexOf("chal-") === 0);
  }

  function conceptStatus(record) {
    if (record.bestScore === 10) return "mastered";
    if (answeredCount(record) > 0 || (record.runs || 0) > 0 || record.bestScore != null) return "started";
    return "new";
  }

  function nextConcept(conceptId) {
    var C = activeCurriculum();
    var index = C.concepts.findIndex(function (item) { return item.id === conceptId; });
    return index >= 0 && index < C.concepts.length - 1 ? C.concepts[index + 1] : null;
  }

  function typeLabel(type) {
    return type === "mcq" ? "Multiple choice" : type === "translate" ? "Translation" : "Fill in the blank";
  }

  function typeShort(type) {
    return type === "mcq" ? "MCQ" : type === "translate" ? "Translate" : "Fill";
  }

  function statusFor(record, exerciseId) {
    var answer = record.answers && record.answers[exerciseId];
    if (!answer) return "unseen";
    return answer.correct ? "correct" : "incorrect";
  }

  function bestLabel(record) {
    return record.bestScore == null ? "—" : record.bestScore + "/10";
  }

  /* Score summary that drops the redundant 10/10 for mastered lessons. */
  function plural(count, singular, many) {
    return count + " " + (count === 1 ? singular : (many || singular + "s"));
  }

  function scoreLabel(record) {
    if (record.bestScore == null) return "no score yet";
    return record.bestScore >= 10 ? "all answers correct" : "best " + record.bestScore + "/10";
  }

  function hashSeed(text) {
    var hash = 2166136261;
    for (var i = 0; i < text.length; i += 1) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function seededRandom(seed) {
    var state = seed >>> 0;
    return function () {
      state = (state + 0x6d2b79f5) >>> 0;
      var t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function seededShuffle(list, seed) {
    var random = seededRandom(seed);
    var copy = list.slice();
    for (var i = copy.length - 1; i > 0; i -= 1) {
      var j = Math.floor(random() * (i + 1));
      var swap = copy[i];
      copy[i] = copy[j];
      copy[j] = swap;
    }
    return copy;
  }

  /* Exercise ids grouped by type, keeping the authored recognition → production order. */
  function typeBlocks(item) {
    var order = [];
    var byType = {};
    item.exercises.forEach(function (exercise) {
      if (!byType[exercise.type]) {
        byType[exercise.type] = [];
        order.push(exercise.type);
      }
      byType[exercise.type].push(exercise.id);
    });
    return order.map(function (type) { return byType[type]; });
  }

  /* Run order: blocks stay in authored sequence, items shuffle inside each block. */
  function lessonOrder(item, attempt) {
    var record = recordFor(item.id);
    var run = attempt == null ? record.runs || 0 : attempt;
    var seed = hashSeed(item.id + ":" + run);
    return typeBlocks(item).reduce(function (ids, block, blockIndex) {
      return ids.concat(seededShuffle(block, hashSeed(seed + ":" + blockIndex)));
    }, []);
  }

  function sessionOrder(item, session) {
    if (session && Array.isArray(session.order) && session.order.length === item.exercises.length) {
      return session.order;
    }
    var order = lessonOrder(item);
    if (session) session.order = order;
    return order;
  }

  function authoredIndex(item, exerciseId) {
    return item.exercises.findIndex(function (exercise) { return exercise.id === exerciseId; });
  }

  function navFor(viewName) {
    var links = document.querySelectorAll(".main-nav a");
    for (var i = 0; i < links.length; i += 1) {
      var active = links[i].getAttribute("data-nav") === viewName;
      links[i].classList.toggle("active", active);
      if (active) links[i].setAttribute("aria-current", "page");
      else links[i].removeAttribute("aria-current");
    }
  }

  /* Decorative watermark glyphs; one per stat card tone. */
  var STAT_ICONS = {
    book:
      '<path d="M12 6.2C10.5 4.9 8.6 4.2 6.2 4.2H3.8v13h2.4c2.4 0 4.3.7 5.8 2 1.5-1.3 3.4-2 5.8-2h2.4v-13h-2.4c-2.4 0-4.3.7-5.8 2z"/>' +
      '<path d="M12 6.2v13"/>',
    check:
      '<path d="M4 6.6l1.7 1.7 3.4-3.4"/><path d="M12 7h8.2"/>' +
      '<path d="M4 13.1l1.7 1.7 3.4-3.4"/><path d="M12 13.5h8.2"/>' +
      '<path d="M4 19.6l1.7 1.7 3.4-3.4"/><path d="M12 20h8.2"/>',
    star: '<path d="M12 2.8L14.35 8.76L20.75 9.16L15.8 13.24L17.41 19.44L12 16L6.59 19.44L8.2 13.24L3.25 9.16L9.65 8.76Z"/>'
  };

  function statCard(opts) {
    var total = opts.total > 0 ? opts.total : 1;
    var pct = Math.max(0, Math.min(100, Math.round((opts.value / total) * 100)));
    return (
      '<div class="stat stat--' + esc(opts.tone) + '">' +
        '<svg class="stat-art" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
          STAT_ICONS[opts.icon] +
        '</svg>' +
        '<div class="stat-value">' + opts.value + '<span class="stat-total">/' + opts.total + '</span>' + (opts.suffix ? '<span class="stat-suffix">' + esc(opts.suffix) + '</span>' : "") + '</div>' +
        '<div class="stat-label">' + esc(opts.label) + '</div>' +
        '<div class="stat-meter" role="progressbar" aria-label="' + esc(opts.label) + '" aria-valuemin="0" aria-valuemax="' + opts.total + '" aria-valuenow="' + opts.value + '">' +
          '<div class="stat-meter-fill" style="width:' + pct + '%"></div>' +
        '</div>' +
      '</div>'
    );
  }

  var STATUS_STAR_ICON = '<svg class="status-pill-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false"><path d="M8 1.3l1.95 4.28 4.68.54-3.47 3.19.93 4.62L8 11.62l-4.09 2.31.93-4.62L1.37 6.12l4.68-.54L8 1.3z"/></svg>';
  var STATUS_CHECK_ICON = '<svg class="status-pill-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3.2 8.4l3.1 3.1 6.5-6.8"/></svg>';
  var CHALLENGE_DOT_ICON = '<svg class="challenge-dot" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false"><path d="M8 1.3l1.95 4.28 4.68.54-3.47 3.19.93 4.62L8 11.62l-4.09 2.31.93-4.62L1.37 6.12l4.68-.54L8 1.3z"/></svg>';
  var CHALLENGE_WATERMARK_ICON = '<svg class="challenge-watermark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + STAT_ICONS.star + '</svg>';

  function conceptCard(item) {
    var record = recordFor(item.id);
    var count = answeredCount(record);
    var complete = count >= item.exercises.length;
    var masteredCard = record.bestScore === 10;
    var pct = Math.round((count / item.exercises.length) * 100);
    var cardReview = window.GlobasaReview.dueLabel(record);
    var challenge = isChallenge(item);
    var status = masteredCard ? '<span class="status-pill best">' + STATUS_STAR_ICON + 'Mastered</span>' :
      complete ? '<span class="status-pill done">' + STATUS_CHECK_ICON + 'Complete</span>' :
      count ? '<span class="status-pill progress"><span class="status-pill-dot" aria-hidden="true"></span>In progress</span>' :
      '<span class="status-pill">New</span>';
    return (
      '<a class="concept-card area-' + esc(item.area) + (challenge ? " is-challenge" : "") + (complete ? " is-complete" : "") + (masteredCard ? " is-mastered" : "") + '" href="#/lesson/' + esc(item.id) + '">' +
        '<div class="concept-top">' +
          (challenge ? CHALLENGE_DOT_ICON : '<span class="area-dot" aria-hidden="true"></span>') +
          '<h3>' + esc(item.title) + '</h3>' +
          status +
        '</div>' +
        '<p class="blurb">' + prose(item.blurb) + '</p>' +
        (cardReview ? '<div class="chips"><span class="chip accent">' + esc(cardReview) + '</span></div>' : "") +
        '<div class="progress">' +
          '<div class="progress-meta"><span>' + count + ' of 10 answered</span><span class="progress-score' + (masteredCard ? " is-perfect" : "") + '">' + esc(scoreLabel(record)) + '</span></div>' +
          '<div class="progress-track"><div class="progress-bar" style="width:' + pct + '%"></div></div>' +
        '</div>' +
        (challenge ? CHALLENGE_WATERMARK_ICON : "") +
      '</a>'
    );
  }

  function slotStrip(items) {
    return '<span class="slot-strip" aria-hidden="true">' + items.map(function (item) {
      var status = conceptStatus(recordFor(item.id));
      return '<span class="slot is-' + status + (isChallenge(item) ? " is-challenge" : "") + '" title="' + esc(item.title + " · " + status) + '"></span>';
    }).join("") + '</span>';
  }

  function areaTrack(areaItem, items) {
    var mastered = items.filter(function (item) { return recordFor(item.id).bestScore === 10; }).length;
    var exercises = items.reduce(function (sum, item) { return sum + item.exercises.length; }, 0);
    return (
      '<a class="area-track area-' + esc(areaItem.id) + '" href="#/area/' + esc(areaItem.id) + '"' +
        ' aria-label="' + esc(areaItem.title + ": " + mastered + " of " + items.length + " concepts mastered. Open area.") + '">' +
        '<span class="area-track-head">' +
          '<span class="area-dot" aria-hidden="true"></span>' +
          '<span class="area-track-title">' + esc(areaItem.title) + '</span>' +
          '<span class="area-track-count">' + mastered + '/' + items.length + ' mastered</span>' +
        '</span>' +
        slotStrip(items) +
        '<span class="area-track-foot">' +
          '<span>' + items.length + ' concepts · ' + exercises + ' exercises</span>' +
          '<span class="area-track-cta">Open area →</span>' +
        '</span>' +
      '</a>'
    );
  }

  function areaPage(areaId) {
    navFor("home");
    var C = activeCurriculum();
    var areaItem = C.areas.filter(function (item) { return item.id === areaId; })[0];
    if (!areaItem) return notFound("That area does not exist.");
    var items = C.concepts.filter(function (item) { return item.area === areaItem.id; });
    var mastered = items.filter(function (item) { return recordFor(item.id).bestScore === 10; }).length;
    var cards = items.map(conceptCard).join("");
    return (
      '<div class="crumbs"><a href="#/">Home</a><span class="sep">/</span><span>' + esc(areaItem.title) + '</span></div>' +
      '<header class="area-hero area-' + esc(areaItem.id) + '">' +
        '<h1>' + esc(areaItem.title) + '</h1>' +
        '<p class="lead">' + prose(areaItem.blurb) + '</p>' +
        '<div class="chips" style="margin-top:14px">' +
          '<span class="chip">' + items.length + ' concepts</span>' +
          '<span class="chip">' + (items.length * 10) + ' exercises</span>' +
          '<span class="chip' + (mastered ? " accent" : "") + '">' + mastered + ' mastered</span>' +
        '</div>' +
        '<div class="button-row">' +
          '<a class="secondary btn-back" href="#/">' + BACK_ICON + 'Back to home</a>' +
        '</div>' +
      '</header>' +
      '<section class="area-section" aria-label="' + esc(areaItem.title) + ' concepts">' +
        '<div class="concept-grid">' + cards + '</div>' +
      '</section>'
    );
  }

  function dashboard() {
    navFor("home");
    var C = activeCurriculum();
    var concepts = C.concepts;
    var allRecords = concepts.map(function (item) { return recordFor(item.id); });
    var answered = concepts.reduce(function (sum, item, index) {
      return sum + answeredCount(allRecords[index]);
    }, 0);
    var done = concepts.filter(function (item, index) {
      return answeredCount(allRecords[index]) >= item.exercises.length;
    }).length;
    var mastered = allRecords.filter(function (record) { return record.bestScore === 10; }).length;
    var lastId = window.GlobasaStorage.getState().lastConcept;
    var lastConcept = lastId && concept(lastId);
    var startConcept = concepts.filter(function (item) {
      return answeredCount(recordFor(item.id)) < item.exercises.length;
    })[0] || concepts[0];

    var review = window.GlobasaReview;
    var plan = review.overview(concepts);
    var reviewHtml = "";
    if (plan.started === 0) {
      reviewHtml =
        '<section class="review-card is-idle">' +
          '<div>' +
            '<span class="card-label">Review</span>' +
            '<h2>Finish a lesson to start reviewing</h2>' +
            '<p>Once you\'ve tried a lesson, its questions show up here. Mastered lessons come back every ' + review.LADDER.join(", ") + ' days.</p>' +
          '</div>' +
        '</section>';
    } else {
      var headline;
      var detail;
      if (plan.dueCount > 0) {
        headline = plan.due > 0
          ? plural(plan.dueCount, "lesson") + " due for review"
          : plural(plan.learning, "lesson") + " ready to practise";
        detail = (plan.learning ? plural(plan.learning, "lesson") + " in progress" : "All started lessons mastered") +
          (plan.due ? " · " + plural(plan.due, "mastered lesson") + " due" : "") +
          ". A review session mixes up to 20 questions from these lessons.";
      } else {
        headline = "All caught up";
        detail = plural(plan.scheduled, "lesson") + " scheduled" +
          (plan.nextTitle ? " — next is " + plan.nextTitle + " in " + plural(plan.nextDays || 0, "day") : "") +
          ". You can still do a quick mixed session anytime.";
      }
      reviewHtml =
        '<section class="review-card">' +
          '<div>' +
            '<span class="card-label">Review</span>' +
            '<h2>' + esc(headline) + '</h2>' +
            '<p>' + esc(detail) + '</p>' +
          '</div>' +
          '<div class="review-card-side">' +
            '<button class="primary" type="button" data-action="start-review">' + (plan.dueCount > 0 ? "Start review" : "Practise anyway") + '</button>' +
          '</div>' +
        '</section>';
    }

    var continueHtml = "";
    if (lastConcept) {
      var lastRecord = recordFor(lastConcept.id);
      continueHtml =
        '<section class="continue-card">' +
          '<div>' +
            '<span class="card-label">Last lesson</span>' +
            '<h2>' + esc(lastConcept.title) + '</h2>' +
            '<p>' + answeredCount(lastRecord) + ' of 10 exercises answered · ' + esc(scoreLabel(lastRecord)) + '</p>' +
          '</div>' +
          '<div class="button-row">' +
            '<a class="primary" href="#/lesson/' + esc(lastConcept.id) + '">Resume lesson</a>' +
          '</div>' +
        '</section>';
    }

    var sections =
      '<section class="area-index-block" aria-labelledby="area-index-heading">' +
        '<div class="section-head">' +
          '<div><h2 id="area-index-heading">Areas</h2><p>Each square is one lesson. Pick an area to see its lessons.</p></div>' +
          '<div class="slot-legend" aria-hidden="true">' +
            '<span class="slot-legend-item"><span class="slot is-new"></span>New</span>' +
            '<span class="slot-legend-item"><span class="slot is-started"></span>Started</span>' +
            '<span class="slot-legend-item"><span class="slot is-mastered"></span>Mastered</span>' +
            '<span class="slot-legend-item"><span class="slot is-challenge"></span>Challenge</span>' +
          '</div>' +
        '</div>' +
        '<div class="area-index">' +
          C.areas.map(function (areaItem) {
            var items = concepts.filter(function (item) { return item.area === areaItem.id; });
            return areaTrack(areaItem, items);
          }).join("") +
        '</div>' +
      '</section>';

    var nextLabel = done >= concepts.length ? "Revisit" : "Next";

    return (
      '<header class="page-header hero">' +
        '<div class="hero-copy">' +
          '<h1>Practise ' + esc(activeLangName()) + '</h1>' +
          '<p class="lead">Ten-question lessons in grammar, vocabulary, and short stories. Read passages, translate both ways, and complete sentences.</p>' +
        '</div>' +
        '<div class="hero-side">' +
          '<a class="primary" href="#/lesson/' + esc(startConcept.id) + '">' + (answered ? "Continue learning" : "Start learning") + '</a>' +
          '<span class="hero-next">' + esc(nextLabel) + ': <strong>' + esc(startConcept.title) + '</strong></span>' +
        '</div>' +
      '</header>' +
      '<section class="stats-grid" aria-label="Progress summary">' +
        statCard({ label: "Lessons complete", value: done, total: concepts.length, tone: "lessons", icon: "book" }) +
        statCard({ label: "Exercises answered", value: answered, total: C.totals.exercises, tone: "exercises", icon: "check" }) +
        statCard({ label: "Perfect lessons", value: mastered, total: concepts.length, suffix: "mastered", tone: "perfect", icon: "star" }) +
      '</section>' +
      reviewHtml +
      continueHtml +
      sections
    );
  }

  function lesson(conceptId) {
    navFor("home");
    var item = concept(conceptId);
    if (!item) return notFound("That lesson does not exist.");
    var record = recordFor(item.id);
    var count = answeredCount(record);
    var areaItem = area(item.area);
    var challenge = isChallenge(item);
    var actionLabel = count === 0
      ? (challenge ? "Start challenge" : "Start lesson")
      : count >= 10
      ? (challenge ? "Retry challenge" : "Retry lesson")
      : (challenge ? "Continue challenge" : "Continue lesson");

    var notesHeading = item.area === "reading" ? "Reading notes" : "Grammar notes";
    var notes = item.notes.map(function (note) { return "<li>" + prose(note) + "</li>"; }).join("");
    var examples = item.examples.map(function (pair) {
      return '<div class="example"><span class="gl">' + esc(pair[0]) + '</span><span class="en">' + prose(pair[1]) + '</span></div>';
    }).join("");

    var reviewChip = window.GlobasaReview.dueLabel(record);

    return (
      '<div class="crumbs"><a href="#/">Home</a><span class="sep">/</span><a href="#/area/' + esc(areaItem.id) + '">' + esc(areaItem.title) + '</a><span class="sep">/</span><span>' + esc(item.title) + '</span></div>' +
      '<header class="lesson-header' + (challenge ? " is-challenge" : "") + '">' +
        '<h1>' + esc(item.title) + '</h1>' +
        '<p class="lead">' + prose(item.blurb) + '</p>' +
        '<div class="chips" style="margin-top:14px">' +
          '<span class="chip">' + count + ' of 10 answered</span>' +
          '<span class="chip">' + esc(scoreLabel(record)) + '</span>' +
          '<span class="chip">' + record.runs + ' attempt' + (record.runs === 1 ? "" : "s") + '</span>' +
          (reviewChip ? '<span class="chip">' + esc(reviewChip) + '</span>' : "") +
        '</div>' +
        '<div class="button-row">' +
          '<button class="primary" type="button" data-action="start-lesson" data-concept="' + esc(item.id) + '" aria-keyshortcuts="x">' + actionLabel + '<kbd class="keycap" aria-hidden="true">X</kbd></button>' +
          '<a class="ghost btn-back" href="#/" aria-keyshortcuts="Escape">' + BACK_ICON + 'Back to home<kbd class="keycap" aria-hidden="true">Esc</kbd></a>' +
        '</div>' +
      '</header>' +
      '<div class="lesson-grid">' +
        '<section class="panel"><h2>' + notesHeading + '</h2><ul class="notes">' + notes + '</ul></section>' +
        '<section class="panel"><h2>Model sentences</h2><div class="examples">' + examples + '</div></section>' +
      '</div>'
    );
  }

  function hasReadingText(item) {
    return Boolean(item && item.area === "reading" && Array.isArray(item.story) && item.story.length > 0);
  }

  function storyParagraphs(sentences) {
    var paragraphs = [];
    var current = [];
    var words = 0;
    for (var i = 0; i < sentences.length; i += 1) {
      var sentence = sentences[i];
      var count = sentence.trim().split(/\s+/).length;
      var startsQuote = sentence.charAt(0) === '"';
      var remaining = sentences.length - i;
      if (current.length && remaining > 1 && (words >= 52 || (startsQuote && words >= 24))) {
        paragraphs.push(current.join(" "));
        current = [];
        words = 0;
      }
      current.push(sentence);
      words += count;
    }
    if (current.length) paragraphs.push(current.join(" "));
    return paragraphs;
  }

  function reading(conceptId) {
    navFor("home");
    var item = concept(conceptId);
    if (!hasReadingText(item)) return notFound("That reading passage does not exist.");
    var areaItem = area(item.area);
    var paragraphs = storyParagraphs(item.story);
    var wordCount = item.story.join(" ").trim().split(/\s+/).length;
    var titleParts = item.title.split(" — ");
    var headingHtml = titleParts.length === 2
      ? '<h1><span data-gl-lookup="all">' + esc(titleParts[0]) + '</span><span class="reading-title-en"> — ' + esc(titleParts[1]) + '</span></h1>'
      : '<h1>' + esc(item.title) + '</h1>';
    var lookupOn = window.GlobasaStorage.getWordLookup();
    var hint = lookupOn
      ? "Read the complete text before starting the questions. Hover or tap any " + activeLangName() + " word for its definition."
      : "Read the complete text before starting the questions.";
    var body = paragraphs.map(function (paragraph) {
      return "<p>" + esc(paragraph) + "</p>";
    }).join("");

    return (
      '<div class="exercise-wrap">' +
        '<div class="exercise-top">' +
          '<div class="crumbs" style="margin:0"><a href="#/">Home</a><span class="sep">/</span><a href="#/area/' + esc(areaItem.id) + '">' + esc(areaItem.title) + '</a><span class="sep">/</span><a href="#/lesson/' + esc(item.id) + '">' + esc(item.title) + '</a></div>' +
          '<span class="meta">Complete text · ' + wordCount + ' words · ' + item.exercises.length + ' questions next</span>' +
        '</div>' +
        '<article class="exercise-card reading-card">' +
          headingHtml +
          '<p class="reading-hint">' + esc(hint) + '</p>' +
          '<div class="reading-text" data-gl-lookup="all">' + body + '</div>' +
          '<div class="actions">' +
            '<button class="primary" type="button" data-action="start-questions" data-concept="' + esc(item.id) + '" aria-keyshortcuts="Enter">Next</button>' +
            '<a class="ghost btn-back" href="#/lesson/' + esc(item.id) + '" aria-keyshortcuts="Escape">' + BACK_ICON + 'Back to lesson</a>' +
            '<span class="key-hint">Enter for questions · Esc to go back</span>' +
          '</div>' +
        '</article>' +
      '</div>'
    );
  }

  function feedbackHtml(exercise, feedback, response) {
    if (!feedback) return "";
    var title = feedback.correct ? "Correct" : "Not quite";
    var icon = feedback.correct ? "✓" : "×";
    var responseText = Array.isArray(response) ? response.join(" / ") : response;
    /* A wrong translation is shown as a diff so the typo is visible at a glance. */
    var diff = !feedback.correct && exercise.type === "translate" && responseText
      ? window.GlobasaDiff.compare(responseText, feedback.expected)
      : null;
    /* Nothing in common: a wall of red adds nothing, so show plain text instead. */
    if (diff && !diff.yours.some(function (word) { return word.type === "same"; })) diff = null;
    var answerHtml = "";
    if (exercise.type === "fill") {
      answerHtml = "<div class=\"answer\"><span class=\"answer-label\">Correct answer" + (exercise.blanks.length > 1 ? "s" : "") + "</span>" +
        exercise.blanks.map(function (blank, index) { return (index + 1) + ". " + esc(blank.answer); }).join("<br>") + "</div>";
    } else if (diff) {
      answerHtml = '<div class="answer diff"><span class="answer-label">Correct answer</span>' + window.GlobasaDiff.render(diff.correct) + '</div>';
    } else {
      answerHtml = '<div class="answer"><span class="answer-label">Correct answer</span>' + prose(feedback.expected) + '</div>';
    }
    var given = "";
    if (diff) {
      given = '<div class="answer diff is-yours"><span class="answer-label">Your answer</span>' + window.GlobasaDiff.render(diff.yours) + '</div>';
    } else if (!feedback.correct && responseText && exercise.type !== "mcq") {
      given = '<p class="small" style="color:var(--muted)">Your answer: ' + esc(responseText) + '</p>';
    }
    return (
      '<div class="feedback ' + (feedback.correct ? "correct" : "incorrect") + '" role="status" aria-live="polite" id="feedback-panel" tabindex="-1">' +
        '<div class="feedback-title" id="feedback-title">' + icon + " " + title + '</div>' +
        answerHtml +
        given +
        '<p>' + prose(exercise.explanation) + '</p>' +
      '</div>'
    );
  }

  function exercise(conceptId, index, session) {
    navFor("home");
    var item = concept(conceptId, session);
    if (!item) return notFound("That lesson does not exist.");
    var safeIndex = Math.max(0, Math.min(item.exercises.length - 1, index));
    if (!session || session.conceptId !== item.id) {
      session = window.GlobasaEngine.createSession(item, safeIndex);
    }
    /* Dynamic practice swaps text per attempt; the cache keeps render and scoring on the same variant. */
    var current = window.GlobasaEngine.instance(session, item.exercises[safeIndex]);
    var runOrder = sessionOrder(item, session);
    var position = runOrder.indexOf(current.id);
    if (position < 0) position = safeIndex;
    var pct = Math.round(((position + 1) / item.exercises.length) * 100);
    var response = session.response;
    var submitted = Boolean(session.submitted);
    var challenge = isChallenge(item);

    var body = "";
    if (current.type === "mcq") {
      var order = window.GlobasaEngine.optionOrder(session, current);
      var options = order.map(function (optionIndex, displayIndex) {
        var option = current.options[optionIndex];
        var classes = "option";
        var targetOnly = /^\s*\{\{[^{}]+\}\}[.!?]?\s*$/.test(String(option || ""));
        var checked = submitted && Number(response) === optionIndex ? " checked" : "";
        if (submitted) {
          if (optionIndex === current.correct) classes += " is-correct";
          else if (Number(response) === optionIndex) classes += " is-wrong";
        }
        return (
          '<label class="' + classes + '" ' + (submitted ? 'aria-disabled="true"' : "") + '>' +
            '<input type="radio" name="option" value="' + optionIndex + '" aria-keyshortcuts="' + (displayIndex + 1) + '"' + checked + (submitted ? " disabled" : "") + '>' +
            '<span class="option-key" aria-hidden="true">' + (displayIndex + 1) + '</span>' +
            '<span class="option-text' + (targetOnly ? " is-target-only" : "") + '">' + prose(option) + '</span>' +
          '</label>'
        );
      }).join("");
      body = '<fieldset class="options" ' + (submitted ? "disabled" : "") + '><legend class="sr-only">Choose one answer</legend>' + options + "</fieldset>";
    } else if (current.type === "translate") {
      var pack = activeLang();
      var langName = activeLangName();
      var toTarget = (pack && pack.exerciseDirections && pack.exerciseDirections.toTarget) || "en-gl";
      var isGlobasaWrite = current.direction === toTarget || current.direction === "en-gl" || current.direction === "en-target";
      var direction = isGlobasaWrite ? ("English → " + langName) : (langName + " → English");
      var value = submitted && typeof response === "string" ? response : "";
      var glAttrs = isGlobasaWrite ? ' data-globasa-input="true" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false"' : "";
      body =
        '<div class="exercise-input-meta">' +
          '<span class="chip accent">' + direction + '</span>' +
          (isGlobasaWrite && !submitted ? exerciseKbInlineToggleHtml() : "") +
        '</div>' +
        '<div class="translate-box">' +
          '<label class="sr-only" for="translation-input">Your translation</label>' +
          '<textarea id="translation-input" name="translation" placeholder="Type your translation…"' + glAttrs + (submitted ? " disabled" : "") + '>' + esc(value) + '</textarea>' +
          '<p class="instruction">Case, punctuation and spacing are ignored, as are articles (a / the), contractions (<em>don\'t</em> / <em>do not</em>) and UK/US spelling. The words themselves must match.</p>' +
        '</div>';
    } else {
      var pieces = current.prompt.split("___");
      var inputs = [];
      for (var i = 0; i < pieces.length; i += 1) {
        inputs.push(prose(pieces[i]));
        if (i < pieces.length - 1) {
          var blankValue = submitted && Array.isArray(response) ? response[i] || "" : "";
          var blankClasses = "blank-input";
          if (submitted && session.feedback && session.feedback.details) {
            blankClasses += session.feedback.details[i] ? " is-correct" : " is-wrong";
          }
          inputs.push('<input class="' + blankClasses + '" data-blank="' + i + '" data-globasa-input="true" type="text" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" aria-label="Blank ' + (i + 1) + '" value="' + esc(blankValue) + '"' + (submitted ? " disabled" : "") + '>');
        }
      }
      var fillHint = current.gloss ?
        "Complete the sentence so that it means the English line above." :
        "Type the missing word or phrase into each blank.";
      var fillLookup = current.gloss ? "all" : "inline";
      body = (current.gloss ? '<div class="fill-gloss"><span class="fill-gloss-label">English</span><span>' + prose(current.gloss) + '</span></div>' : "") +
        (!submitted ? exerciseKbInlineToggleHtml("exercise-kb-inline-toggle--fill") : "") +
        '<div class="fill-line" data-gl-lookup="' + fillLookup + '">' + inputs.join("") + '</div><p class="instruction">' + fillHint + '</p>';
    }

    var promptLookup = (challenge && current.type === "mcq") || (current.type === "fill" && Boolean(current.gloss)) ? "all" : "inline";
    var passageLookupAttr = (current.id === "bas-alphabet-6" || current.noLookup) ? "" : ' data-gl-lookup="all"';
    var passage = current.passage ? '<div class="passage"' + passageLookupAttr + '><span class="passage-label">Read the passage</span>' + prose(current.passage) + '</div>' : "";
    var backLink = item.review
      ? '<a class="ghost btn-back" href="#/">' + BACK_ICON + 'Back to home</a>'
      : '<a class="ghost btn-back" href="#/lesson/' + esc(item.id) + '">' + BACK_ICON + 'Back to lesson</a>';
    var actions;
    if (!submitted) {
      var hint = current.type === "translate" ? "Ctrl/⌘ + Enter to check" :
        current.type === "mcq" ? "Press 1–5 to choose · Enter to check" :
        "Enter to check";
      actions = '<div class="actions"><button class="primary" type="submit">Check answer</button>' + backLink + '<span class="key-hint">' + hint + '</span></div>';
    } else {
      var last = !item.exercises.some(function (exercise) {
        return exercise.id !== current.id && (session.results || {})[exercise.id] === undefined;
      });
      var nextHint = last ? "Enter to see results" : "Enter for next";
      actions = '<div class="actions"><button class="primary" type="button" data-action="next-exercise" data-concept="' + esc(item.id) + '">' + (last ? "See results" : "Next exercise") + '</button>' + backLink + '<span class="key-hint">' + nextHint + '</span></div>';
    }

    var areaItem = item.review ? null : area(item.area);
    var crumbs = item.review
      ? '<a href="#/">Home</a><span class="sep">/</span><span>Spaced review</span>'
      : '<a href="#/">Home</a><span class="sep">/</span><a href="#/area/' + esc(areaItem.id) + '">' + esc(areaItem.title) + '</a><span class="sep">/</span><a href="#/lesson/' + esc(item.id) + '">' + esc(item.title) + '</a>';
    var meta = 'Exercise ' + (position + 1) + ' of ' + item.exercises.length + ' · ' + typeLabel(current.type) +
      (challenge ? ' · Challenge' : "") +
      (current.reviewSourceTitle ? ' · from ' + esc(current.reviewSourceTitle) : "");

    return (
      '<div class="exercise-wrap' + (challenge ? " is-challenge" : "") + '">' +
        '<div class="exercise-top">' +
          '<div class="crumbs" style="margin:0">' + crumbs + '</div>' +
          '<span class="meta">' + meta + '</span>' +
        '</div>' +
        '<div class="progress" style="margin-bottom:16px"><div class="progress-track"><div class="progress-bar" style="width:' + pct + '%"></div></div></div>' +
        '<form class="exercise-card' + (challenge ? " is-challenge" : "") + '" id="answer-form" novalidate>' +
          '<h1 data-gl-lookup="' + promptLookup + '">' + prose(current.prompt) + '</h1>' +
          passage +
          '<div class="prompt">' + (current.type === "mcq" ? "Choose the best answer." : current.type === "translate" ? "Write your translation." : "Complete the sentence.") + '</div>' +
          body +
          actions +
          feedbackHtml(current, session.feedback, response) +
        '</form>' +
      '</div>'
    );
  }

  function reviewExpired() {
    navFor("home");
    return (
      '<div class="empty">' +
        '<h1 style="margin:0 0 8px">That review run has ended</h1>' +
        '<p>A review queue lives only for the length of one sitting, so a reload or a new tab starts over. Nothing was lost: your lesson progress and schedule are saved.</p>' +
        '<div class="button-row" style="justify-content:center;margin-top:16px">' +
          '<button class="primary" type="button" data-action="start-review">Start a new review</button>' +
          '<a class="ghost btn-back" href="#/">' + BACK_ICON + 'Back to home</a>' +
        '</div>' +
      '</div>'
    );
  }

  function outcomeLabel(outcome) {
    if (outcome.state === "learning") return "still learning";
    /* A lapse always retries tomorrow, whatever rung it fell back to. */
    if (outcome.state === "lapsed") return "retry tomorrow";
    return "next in " + outcome.interval + " day" + (outcome.interval === 1 ? "" : "s");
  }

  /* Review runs are scored per source lesson, not out of ten. */
  function reviewResults(session, item) {
    /* Lapses first, then what moved forward, then lessons with no schedule yet. */
    var rank = { lapsed: 0, advanced: 1, learning: 2 };
    var outcomes = (session.outcomes || []).slice().sort(function (a, b) {
      return (rank[a.state] == null ? 3 : rank[a.state]) - (rank[b.state] == null ? 3 : rank[b.state]);
    });
    var answered = Object.keys(session.results || {}).length;
    var correct = Object.keys(session.results || {}).filter(function (key) {
      return session.results[key];
    }).length;
    var passed = outcomes.filter(function (outcome) { return outcome.state === "advanced"; }).length;
    var lapsed = outcomes.filter(function (outcome) { return outcome.state === "lapsed"; }).length;
    var percent = answered ? Math.round((correct / answered) * 100) : 0;

    var rows = outcomes.map(function (outcome) {
      var mark = outcome.passed ? "✓" : "×";
      return (
        '<div class="breakdown-row ' + (outcome.passed ? "ok" : "no") + '">' +
          '<span class="mark">' + mark + '</span>' +
          '<span><a href="#/lesson/' + esc(outcome.conceptId) + '">' + esc(outcome.title) + '</a></span>' +
          '<span class="type">' + outcome.correct + "/" + outcome.total + '</span>' +
          '<span class="type">' + esc(outcomeLabel(outcome)) + '</span>' +
        '</div>'
      );
    }).join("");

    var message = !answered ? "No questions were answered." :
      percent === 100 ? "Every question landed. The schedule moved forward for each lesson you touched." :
      percent >= 70 ? "Solid recall. Lessons with a miss step back one rung and will be asked again tomorrow." :
      "Rough patch. Those lessons come back tomorrow, and the questions you missed will lead the next run.";

    return (
      '<div class="results-wrap">' +
        '<div class="crumbs"><a href="#/">Home</a><span class="sep">/</span><span>Review</span><span class="sep">/</span><span>Results</span></div>' +
        '<section class="results-card">' +
          '<div class="score-ring" style="--score:' + percent + '"><strong>' + correct + "/" + answered + '</strong></div>' +
          '<h1>Spaced review</h1>' +
          '<p class="lead">' + esc(message) + '</p>' +
          '<div class="chips" style="justify-content:center;margin-top:12px">' +
            '<span class="chip accent">' + answered + ' question' + (answered === 1 ? "" : "s") + '</span>' +
            '<span class="chip">' + passed + ' advanced</span>' +
            '<span class="chip">' + lapsed + ' to retry</span>' +
            '<span class="chip">' + outcomes.length + ' lesson' + (outcomes.length === 1 ? "" : "s") + '</span>' +
          '</div>' +
          (rows ? '<div class="breakdown">' + rows + '</div>' : "") +
          '<div class="button-row" style="justify-content:center;margin-top:22px">' +
            '<button class="primary" type="button" data-action="start-review" aria-keyshortcuts="r">Another review<kbd class="keycap" aria-hidden="true">R</kbd></button>' +
            '<a class="ghost btn-back" href="#/" aria-keyshortcuts="h">' + BACK_ICON + 'Home<kbd class="keycap" aria-hidden="true">H</kbd></a>' +
          '</div>' +
        '</section>' +
        '<p class="muted" style="text-align:center;margin-top:16px">A lesson advances only when every question asked from it was answered correctly. Lessons with no schedule yet stay in your normal rotation until a full 10/10 lesson run.</p>' +
      '</div>'
    );
  }

  function results(conceptId, session) {
    navFor("home");
    var item = concept(conceptId, session);
    if (!item) return notFound("That lesson does not exist.");
    if (item.review) {
      if (!session || session.kind !== "review" || !Object.keys(session.results || {}).length) return reviewExpired();
      return reviewResults(session, item);
    }
    var record = recordFor(item.id);
    var hasSession = session && session.conceptId === item.id && Object.keys(session.results || {}).length > 0;
    var hasSaved = record.lastScore != null;
    var hasScore = Boolean(hasSession || hasSaved);
    var score = hasSession ? window.GlobasaEngine.score(session, item) : (hasSaved ? record.lastScore : 0);
    var percent = hasScore ? Math.round((score / item.exercises.length) * 100) : 0;
    var challenge = isChallenge(item);
    var mastered = record.bestScore === 10;
    var next = mastered ? nextConcept(item.id) : null;
    var message = !hasScore ? "This lesson has not been completed yet. Start it when you are ready." :
      percent === 100 ? (challenge ? "Perfect challenge. You cleared the whole area." : "Perfect lesson. This pattern is solid.") :
      percent >= 80 ? "Strong work. Review the misses and lock it in." :
      percent >= 60 ? "Good progress. Another run will sharpen the pattern." :
      "This one needs another pass. Read the notes, then retry.";

    var breakdown = "";
    if (hasSession) {
      var runOrder = sessionOrder(item, session);
      breakdown = '<div class="breakdown">' + runOrder.map(function (id, position) {
        var ex = item.exercises[authoredIndex(item, id)];
        var ok = session.results[ex.id] === true;
        return '<div class="breakdown-row ' + (ok ? "ok" : "no") + '"><span class="mark">' + (ok ? "✓" : "×") + '</span><span>Exercise ' + (position + 1) + '</span><span class="type">' + typeShort(ex.type) + '</span></div>';
      }).join("") + '</div>';
    } else if (hasSaved) {
      breakdown = '<p class="muted" style="margin-top:18px">Reloading the page clears the current run breakdown, but your saved score is shown above.</p>';
    }

    var areaItem = area(item.area);
    return (
      '<div class="results-wrap">' +
        '<div class="crumbs"><a href="#/">Home</a><span class="sep">/</span><a href="#/area/' + esc(areaItem.id) + '">' + esc(areaItem.title) + '</a><span class="sep">/</span><a href="#/lesson/' + esc(item.id) + '">' + esc(item.title) + '</a><span class="sep">/</span><span>Results</span></div>' +
        '<section class="results-card' + (challenge ? " is-challenge" : "") + '">' +
          '<div class="score-ring" style="--score:' + percent + '"><strong>' + (hasScore ? score + "/10" : "—") + '</strong></div>' +
          '<h1>' + esc(item.title) + '</h1>' +
          '<p class="lead">' + esc(message) + '</p>' +
          '<div class="chips" style="justify-content:center;margin-top:12px">' +
            (hasScore ? '<span class="chip accent">This run: ' + score + '/10</span>' : '<span class="chip">Not attempted</span>') +
            '<span class="chip">Best: ' + esc(bestLabel(record)) + '</span>' +
            '<span class="chip">Attempts: ' + record.runs + '</span>' +
            (window.GlobasaReview.dueLabel(record) ? '<span class="chip accent">' + esc(window.GlobasaReview.dueLabel(record)) + '</span>' : "") +
          '</div>' +
          breakdown +
          '<div class="button-row" style="justify-content:center;margin-top:22px">' +
            (next ? '<a class="primary" href="#/lesson/' + esc(next.id) + '" aria-keyshortcuts="n" title="Next: ' + esc(next.title) + '">Next concept<kbd class="keycap" aria-hidden="true">N</kbd></a>' : "") +
            '<button class="' + (next ? "secondary" : "primary") + '" type="button" data-action="retry-lesson" data-concept="' + esc(item.id) + '" aria-keyshortcuts="r">' + (hasScore ? "Retry lesson" : "Start lesson") + '<kbd class="keycap" aria-hidden="true">R</kbd></button>' +
            '<a class="secondary" href="#/lesson/' + esc(item.id) + '" aria-keyshortcuts="Escape">Review notes<kbd class="keycap" aria-hidden="true">Esc</kbd></a>' +
            '<a class="ghost btn-back" href="#/" aria-keyshortcuts="h">' + BACK_ICON + 'Home<kbd class="keycap" aria-hidden="true">H</kbd></a>' +
          '</div>' +
        '</section>' +
      '</div>'
    );
  }

  function inlineFormat(value) {
    return prose(value)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function grammarExamples(examples) {
    if (!examples || !examples.length) return "";
    return '<div class="grammar-examples">' + examples.map(function (pair) {
      return '<div class="grammar-example"><span class="gl">' + esc(pair[0]) + '</span><span class="en">' + prose(pair[1]) + '</span></div>';
    }).join("") + '</div>';
  }

  function grammarTable(table, id) {
    var head = "<tr>" + table.head.map(function (cell) { return "<th>" + inlineFormat(cell) + "</th>"; }).join("") + "</tr>";
    var rows = table.rows.map(function (row) {
      return "<tr>" + row.map(function (cell) { return "<td>" + inlineFormat(cell) + "</td>"; }).join("") + "</tr>";
    }).join("");
    return (
      '<div class="grammar-table-block"' + (id ? ' id="' + esc(id) + '"' : "") + '>' +
        (table.title ? '<h3>' + inlineFormat(table.title) + '</h3>' : "") +
        '<div class="grammar-table-wrap"><table class="grammar-table"><thead>' + head + '</thead><tbody>' + rows + '</tbody></table></div>' +
        (table.note ? '<p class="grammar-table-note">' + inlineFormat(table.note) + '</p>' : "") +
      '</div>'
    );
  }

  function grammarCoreBlock(G) {
    var core = G.coreRules.map(function (rule, index) {
      return (
        '<article class="grammar-core-card" id="g-core-' + (index + 1) + '">' +
          '<span class="grammar-core-num">' + String(index + 1).padStart(2, "0") + '</span>' +
          '<h3>' + inlineFormat(rule.title) + '</h3>' +
          '<p>' + inlineFormat(rule.text) + '</p>' +
          grammarExamples(rule.examples || (rule.example ? [rule.example] : [])) +
        '</article>'
      );
    }).join("");
    return (
      '<section class="grammar-section" id="g-core-rules">' +
        '<div class="grammar-core-grid">' + core + '</div>' +
      '</section>'
    );
  }

  function grammarSectionBlock(section) {
    var ruleItems = (section.rules || []).map(function (rule, index) {
      return (
        '<article class="grammar-rule" id="g-' + esc(section.id) + '-rule-' + index + '">' +
          '<h3>' + inlineFormat(rule.title) + '</h3>' +
          '<p>' + inlineFormat(rule.text) + '</p>' +
          grammarExamples(rule.examples) +
        '</article>'
      );
    }).join("");
    var rules = ruleItems ? '<div class="grammar-rules-grid">' + ruleItems + '</div>' : "";
    var tables = (section.tables || []).map(function (table, index) {
      return grammarTable(table, "g-" + section.id + "-table-" + index);
    }).join("");
    var notes = section.notes && section.notes.length ?
      '<ul class="grammar-notes" id="g-' + esc(section.id) + '-notes">' + section.notes.map(function (note) { return '<li>' + inlineFormat(note) + '</li>'; }).join("") + '</ul>' : "";
    var links = section.links && section.links.length ?
      '<div class="grammar-section-links">' + section.links.map(function (link) {
        return '<a class="secondary" href="' + esc(link.href) + '"' + (link.scroll ? ' data-scroll="' + esc(link.scroll) + '"' : "") + '>' + esc(link.label) + '</a>';
      }).join("") + '</div>' : "";
    return (
      '<section class="grammar-section" id="g-' + esc(section.id) + '">' +
        rules + tables + notes + links +
      '</section>'
    );
  }

  function grammarCoreToc(G) {
    return (G.coreRules || []).map(function (rule, index) {
      return '<a href="#/grammar/core" data-scroll="g-core-' + (index + 1) + '">' + inlineFormat(rule.title) + '</a>';
    }).join("");
  }

  function grammarSectionToc(section) {
    var href = "#/grammar/" + section.id;
    var items = [];
    (section.rules || []).forEach(function (rule, index) {
      items.push('<a href="' + esc(href) + '" data-scroll="g-' + esc(section.id) + '-rule-' + index + '">' + inlineFormat(rule.title) + '</a>');
    });
    (section.tables || []).forEach(function (table, index) {
      items.push('<a href="' + esc(href) + '" data-scroll="g-' + esc(section.id) + '-table-' + index + '">' + inlineFormat(table.title || "Reference table") + '</a>');
    });
    if (section.notes && section.notes.length) {
      items.push('<a href="' + esc(href) + '" data-scroll="g-' + esc(section.id) + '-notes">Notes</a>');
    }
    return items.join("");
  }

  function grammarChapters(G) {
    var T = activeTenses();
    var tenseInserted = false;
    var chapters = [{
      id: "core",
      kind: "core",
      title: "Core rules",
      lead: (G && G.coreLead) || ("Ten key rules that cover most everyday " + activeLangName() + " sentences."),
      href: "#/grammar/core"
    }];
    G.sections.forEach(function (section) {
      if (T && !tenseInserted && section.id === "verbforms") {
        chapters.push({
          id: "tenses",
          kind: "tenses",
          title: T.title || "Verb tenses",
          lead: T.subtitle,
          href: "#/grammar/tenses"
        });
        tenseInserted = true;
      }
      chapters.push({
        id: section.id,
        kind: "section",
        title: section.title,
        lead: section.lead,
        href: "#/grammar/" + section.id,
        section: section
      });
    });
    if (T && !tenseInserted) {
      chapters.push({
        id: "tenses",
        kind: "tenses",
        title: T.title || "Verb tenses",
        lead: T.subtitle,
        href: "#/grammar/tenses"
      });
    }
    return chapters;
  }

  function grammarChapterTitle(chapterId) {
    var G = activeGrammar();
    if (!G || !chapterId) return null;
    var chapter = grammarChapters(G).filter(function (item) { return item.id === chapterId; })[0];
    return chapter ? chapter.title : null;
  }

  function grammarIndex(G, chapters) {
    var cards = chapters.map(function (chapter) {
      return (
        '<a class="grammar-chapter-card" href="' + esc(chapter.href) + '">' +
          '<h2>' + inlineFormat(chapter.title) + '</h2>' +
          '<p>' + inlineFormat(chapter.lead) + '</p>' +
          '<span class="grammar-chapter-cta">Open chapter →</span>' +
        '</a>'
      );
    }).join("");
    var sourceTail = G.sourceText
      ? " " + esc(G.sourceText)
      : ' Summarised from the <a href="https://xwexi.globasa.net/eng/gramati" target="_blank" rel="noopener noreferrer">Complete Globasa Grammar</a>.';
    return (
      '<header class="page-header grammar-hero" id="g-grammar-top">' +
        '<h1>Grammar</h1>' +
        '<p class="lead">' + esc(G.subtitle) + sourceTail + '</p>' +
        '<div class="button-row">' +
          '<a class="secondary" href="#/reference">Quick reference tables</a>' +
        '</div>' +
      '</header>' +
      '<section class="grammar-chapter-index" aria-labelledby="grammar-chapters-heading">' +
        '<div class="section-head"><div><h2 id="grammar-chapters-heading">Chapters</h2><p>Pick a chapter to read.</p></div></div>' +
        '<div class="grammar-index">' + cards + '</div>' +
      '</section>'
    );
  }

  function grammarChapterView(G, chapters, chapter) {
    var tense = chapter.kind === "tenses" ? tenseStudy() : null;
    var content = "";
    if (chapter.kind === "core") content = grammarCoreBlock(G);
    else if (chapter.kind === "section") content = grammarSectionBlock(chapter.section);
    else if (chapter.kind === "tenses" && tense) content = tense.content;

    var nav = chapters.map(function (item) {
      var current = item.id === chapter.id;
      return '<a href="' + esc(item.href) + '" data-scroll="g-chapter-top"' + (current ? ' class="is-active" aria-current="page"' : "") + '>' + inlineFormat(item.title) + '</a>';
    }).join("");
    var localTocLinks = "";
    if (chapter.kind === "core") localTocLinks = grammarCoreToc(G);
    else if (chapter.kind === "section") localTocLinks = grammarSectionToc(chapter.section);
    else if (chapter.kind === "tenses" && tense) localTocLinks = tense.toc;
    var localToc = localTocLinks ?
      '<h2 class="grammar-toc-sub">On this page</h2><nav>' + localTocLinks + '</nav>' : "";
    var index = chapters.indexOf(chapter);
    var previous = chapters[index - 1];
    var next = chapters[index + 1];
    var chapterNav =
      '<nav class="grammar-chapter-nav" aria-label="Chapter navigation">' +
        (previous ? '<a class="secondary" href="' + esc(previous.href) + '">← ' + inlineFormat(previous.title) + '</a>' : '<span></span>') +
        (next ? '<a class="secondary" href="' + esc(next.href) + '">' + inlineFormat(next.title) + ' →</a>' : '<span></span>') +
      '</nav>';

    return (
      '<div class="crumbs"><a href="#/grammar">Grammar</a><span class="sep">/</span><span>' + inlineFormat(chapter.title) + '</span></div>' +
      '<header class="page-header grammar-chapter-head">' +
        '<h1>' + inlineFormat(chapter.title) + '</h1>' +
        '<p class="lead">' + inlineFormat(chapter.lead) + '</p>' +
        '<div class="button-row"><a class="secondary btn-back" href="#/grammar">' + BACK_ICON + 'All chapters</a></div>' +
      '</header>' +
      '<div class="grammar-layout">' +
        '<aside class="grammar-toc"><h2>Chapters</h2><nav>' + nav + '<a href="#/reference">Quick reference</a></nav>' + localToc + '</aside>' +
        '<div class="grammar-content" id="g-chapter-top">' + content + chapterNav + '</div>' +
      '</div>'
    );
  }

  function grammar(chapterId) {
    navFor("grammar");
    var G = activeGrammar();
    if (!G) return notFound("The grammar summary data is missing.");
    var chapters = grammarChapters(G);
    if (!chapterId) return grammarIndex(G, chapters);
    var chapter = chapters.filter(function (item) { return item.id === chapterId; })[0];
    if (!chapter) return notFound("That grammar chapter does not exist.");
    return grammarChapterView(G, chapters, chapter);
  }

  function tenseCard(card) {
    return (
      '<article class="tense-card" id="tense-card-' + esc(card.id) + '">' +
        '<div class="tense-card-top">' +
          '<h3>' + inlineFormat(card.name) + '</h3>' +
          '<span class="tense-marker">' + inlineFormat(card.marker) + '</span>' +
        '</div>' +
        '<p class="tense-formula"><code>' + esc(card.formula) + '</code></p>' +
        '<p class="tense-summary">' + inlineFormat(card.summary) + '</p>' +
        '<p class="tense-detail">' + inlineFormat(card.detail) + '</p>' +
        grammarExamples(card.examples) +
        '<p class="tense-watch"><strong>Watch:</strong> ' + inlineFormat(card.watch) + '</p>' +
      '</article>'
    );
  }

  /* Tense reference content lives inside the grammar page; #/tenses redirects here. */
  function tenseStudy() {
    var T = activeTenses();
    if (!T) return null;

    var toc =
      '<a href="#/grammar/tenses" data-scroll="g-tenses">Overview</a>' +
      '<a href="#/grammar/tenses" data-scroll="tense-overview">How tense works</a>' +
      T.groups.map(function (group) {
        return '<a href="#/grammar/tenses" data-scroll="tense-group-' + esc(group.id) + '">' + inlineFormat(group.title) + '</a>';
      }).join("") +
      '<a href="#/grammar/tenses" data-scroll="tense-order">Tense word order</a>' +
      '<a href="#/grammar/tenses" data-scroll="tense-choosing">Choosing a tense</a>' +
      '<a href="#/grammar/tenses" data-scroll="tense-traps">Tense traps</a>';

    var principles = T.principles.map(function (principle, index) {
      return (
        '<article class="grammar-core-card">' +
          '<span class="grammar-core-num">' + String(index + 1).padStart(2, "0") + '</span>' +
          '<h3>' + inlineFormat(principle.title) + '</h3>' +
          '<p>' + inlineFormat(principle.text) + '</p>' +
        '</article>'
      );
    }).join("");
    var groups = T.groups.map(function (group) {
      return (
        '<section class="grammar-section" id="tense-group-' + esc(group.id) + '">' +
          '<h2>' + inlineFormat(group.title) + '</h2>' +
          '<p class="grammar-lead">' + inlineFormat(group.lead) + '</p>' +
          '<div class="tense-grid">' + group.cards.map(tenseCard).join("") + '</div>' +
        '</section>'
      );
    }).join("");

    var content =
      '<section class="grammar-section" id="g-tenses">' +
        '<article class="grammar-rule"><h3>Overview</h3><p>' + inlineFormat(T.intro) + '</p></article>' +
      '</section>' +
      '<section class="grammar-section" id="tense-overview">' +
        '<h2>How tense works</h2>' +
        '<p class="grammar-lead">' + inlineFormat(T.principlesLead || (activeLangName() + " marks tense with particles and prefixes around an unchanging verb. Learn these three principles before memorising the cards below.")) + '</p>' +
        '<div class="grammar-core-grid">' + principles + '</div>' +
      '</section>' +
      groups +
      '<section class="grammar-section" id="tense-order">' +
        '<h2>' + inlineFormat(T.order.title) + '</h2>' +
        '<p class="grammar-lead">' + inlineFormat(T.order.lead) + '</p>' +
        grammarTable({ head: T.order.head, rows: T.order.rows, note: T.order.note }) +
      '</section>' +
      '<section class="grammar-section" id="tense-choosing">' +
        '<h2>' + inlineFormat(T.choosing.title) + '</h2>' +
        '<p class="grammar-lead">' + inlineFormat(T.choosing.lead) + '</p>' +
        grammarTable({ head: T.choosing.head, rows: T.choosing.rows }) +
      '</section>' +
      '<section class="grammar-section" id="tense-traps">' +
        '<h2>Tense traps</h2>' +
        '<ul class="grammar-notes">' + T.traps.map(function (trap) { return '<li>' + inlineFormat(trap) + '</li>'; }).join("") + '</ul>' +
      '</section>';

    return { toc: toc, content: content };
  }

  function clearableSearch(id, label, placeholder, value) {
    var val = value == null ? "" : String(value);
    return (
      '<div class="search-field">' +
        '<label class="sr-only" for="' + esc(id) + '">' + esc(label) + '</label>' +
        '<input class="search-input" id="' + esc(id) + '" type="search" placeholder="' + esc(placeholder) + '" value="' + esc(val) + '" autocomplete="off">' +
        '<button class="search-clear" type="button" data-action="clear-search" data-target="' + esc(id) + '" aria-label="Clear search"' + (val ? "" : " hidden") + '>' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>' +
        '</button>' +
      '</div>'
    );
  }

  function dictionarySourceHtml(pack) {
    var src = pack && pack.dictionarySource;
    if (src && src.href) {
      return '<a href="' + esc(src.href) + '" target="_blank" rel="noopener noreferrer"><code>' + esc(src.label) + '</code></a>';
    }
    if (src && src.label) {
      return 'the official <strong>' + esc(src.label) + '</strong>';
    }
    return '<a href="https://github.com/Globasa-Team/cdn-files/blob/main/api2/word-list.csv" target="_blank" rel="noopener noreferrer"><code>word-list.csv</code></a>';
  }

  function dictionary(state) {
    navFor("dictionary");
    var pack = activeLang();
    var langName = activeLangName();
    var W = activeWords();
    var wcCfg = activeWordClassesConfig();
    var classes = Object.keys(W.classes).map(function (item) {
      return {
        value: item,
        label: WC && typeof WC.describe === "function" ? WC.describe(item, W, wcCfg).name : item
      };
    }).sort(function (a, b) {
      return a.label.localeCompare(b.label);
    });
    var categories = Object.keys(W.categories).map(function (item) {
      return {
        value: item,
        label: WC && typeof WC.categoryLabel === "function" ? WC.categoryLabel(item, wcCfg) : item
      };
    }).sort(function (a, b) {
      return a.label.localeCompare(b.label);
    });
    var classOptions = '<option value="all">All word classes</option>' + classes.map(function (item) {
      return '<option value="' + esc(item.value) + '"' + (state.dict.classFilter === item.value ? " selected" : "") + '>' + esc(item.label) + '</option>';
    }).join("");
    var categoryOptions = '<option value="all">All categories</option>' + categories.map(function (item) {
      return '<option value="' + esc(item.value) + '"' + (state.dict.categoryFilter === item.value ? " selected" : "") + '>' + esc(item.label) + '</option>';
    }).join("");
    var sourceDesc = pack && pack.dictionarySource && !pack.dictionarySource.href
      ? 'Entries come from ' + dictionarySourceHtml(pack) + '.'
      : 'Entries come from the official ' + dictionarySourceHtml(pack) + '.';

    return (
      '<header class="page-header dictionary-header">' +
        '<h1>Dictionary</h1>' +
        '<p class="lead">Search in ' + esc(langName) + ' or English. ' + sourceDesc + '</p>' +
        '<div class="button-row">' +
          '<a class="secondary" href="#/dictionary/classes">Word classes guide</a>' +
        '</div>' +
      '</header>' +
      '<div class="dictionary-toolbar">' +
        clearableSearch("dict-search", "Search dictionary", "Search in " + langName + " or English…", state.dict.query) +
        '<label class="sr-only" for="dict-class">Word class</label>' +
        '<select class="select" id="dict-class">' + classOptions + '</select>' +
        '<label class="sr-only" for="dict-category">Category</label>' +
        '<select class="select" id="dict-category">' + categoryOptions + '</select>' +
      '</div>' +
      '<div id="dict-results">' + dictionaryResults(state) + '</div>'
    );
  }

  function classNameFor(code) {
    var W = activeWords();
    var wcCfg = activeWordClassesConfig();
    return WC && typeof WC.describe === "function" ? WC.describe(code, W, wcCfg).name : code;
  }

  function categoryNameFor(cat) {
    var wcCfg = activeWordClassesConfig();
    return WC && typeof WC.categoryLabel === "function" ? WC.categoryLabel(cat, wcCfg) : cat;
  }

  function colTipHeader(label, body) {
    return (
      '<th>' +
        '<button class="col-tip-trigger" type="button" data-tip-title="' + esc(label) + '" data-tip-body="' + esc(body) + '">' +
          '<span>' + esc(label) + '</span>' +
          '<svg class="col-tip-icon" viewBox="0 0 16 16" aria-hidden="true">' +
            '<circle cx="8" cy="8" r="6.5"></circle>' +
            '<path d="M8 7.2v4M8 4.8h.01"></path>' +
          '</svg>' +
        '</button>' +
      '</th>'
    );
  }

  function dictionaryResults(state) {
    var W = activeWords();
    var q = state.dict.query.trim().toLowerCase();
    var filtered = W.entries.filter(function (entry) {
      if (state.dict.classFilter !== "all" && entry[1] !== state.dict.classFilter) return false;
      if (state.dict.categoryFilter !== "all" && entry[3] !== state.dict.categoryFilter) return false;
      if (!q) return true;
      return entry[0].toLowerCase().indexOf(q) !== -1 ||
        entry[2].toLowerCase().indexOf(q) !== -1 ||
        entry[1].toLowerCase().indexOf(q) !== -1 ||
        classNameFor(entry[1]).toLowerCase().indexOf(q) !== -1;
    });
    var shown = filtered.slice(0, state.dict.limit);
    var rows = shown.map(function (entry) {
      return '<tr><td><span class="dict-word">' + esc(entry[0]) + '</span></td><td><button class="dict-class dict-class-trigger" type="button" data-word-class="' + esc(entry[1]) + '">' + esc(classNameFor(entry[1])) + '</button></td><td><span class="dict-gloss">' + gloss(entry[2]) + '</span></td><td class="hide-mobile"><span class="dict-cat">' + esc(categoryNameFor(entry[3])) + '</span></td></tr>';
    }).join("");
    var more = filtered.length > state.dict.limit ?
      '<button class="secondary" type="button" data-action="dict-more">Show more</button>' :
      '<span></span>';
    return (
      '<p class="dictionary-meta">' + filtered.length.toLocaleString() + ' results' + (filtered.length > shown.length ? ' · showing ' + shown.length.toLocaleString() : '') + ' · <span class="dict-class-hint">Hover or tap any class label for details.</span></p>' +
      '<div class="table-wrap">' +
        '<table class="dict-table"><thead><tr><th>Word</th><th>Class</th><th>English</th><th class="hide-mobile">Category</th></tr></thead><tbody>' +
        (rows || '<tr><td colspan="4"><div class="empty"><h2>No matches</h2><p>Try a shorter search or clear a filter.</p></div></td></tr>') +
        '</tbody></table>' +
      '</div>' +
      '<div class="pagination"><span>Showing ' + shown.length.toLocaleString() + ' of ' + filtered.length.toLocaleString() + '</span>' + more + '</div>'
    );
  }

  function classMeaning(value) {
    if (WC && typeof WC.formatMeaning === "function") {
      return WC.formatMeaning(value, esc);
    }
    return esc(value).replace(/\*([^*]+)\*/g, "<em>$1</em>");
  }

  function dictionaryClasses(state) {
    navFor("dictionary");
    var pack = activeLang();
    var langName = activeLangName();
    var q = state && state.dict ? (state.dict.classesQuery || "") : "";
    return (
      '<div class="crumbs"><a href="#/dictionary">Dictionary</a><span class="sep">/</span><span>Word classes</span></div>' +
      '<header class="page-header dictionary-classes-header">' +
        '<h1>Word classes</h1>' +
        '<p class="lead">Globayu maps the raw class codes from ' + dictionarySourceHtml(pack) + ' into clear dictionary labels and full grammatical names. Each row below shows the short class code (with its raw CSV code), its full name, and how it works in ' + esc(langName) + '.</p>' +
        '<div class="button-row">' +
          '<a class="secondary btn-back" href="#/dictionary">' + BACK_ICON + 'Back to Dictionary</a>' +
        '</div>' +
      '</header>' +
      '<div class="class-guide-toolbar">' +
        clearableSearch("dict-classes-search", "Filter word classes", "Filter classes by code, CSV code, name, or meaning…", q) +
      '</div>' +
      '<div id="dict-classes-results">' + dictionaryClassesTables(state) + '</div>'
    );
  }

  function dictionaryClassesTables(state) {
    if (!WC || typeof WC.grouped !== "function") {
      return '<div class="empty"><h2>Unavailable</h2><p>Word-class definitions did not load.</p></div>';
    }
    var W = activeWords();
    var wcCfg = activeWordClassesConfig();
    var langName = activeLangName();
    var srcLabel = (wcCfg && wcCfg.sourceLabel) || "word-list.csv";
    var rawQuery = state && state.dict ? (state.dict.classesQuery || "") : "";
    var q = rawQuery.trim().toLowerCase();
    var groups = WC.grouped(W, wcCfg);
    var totalMatched = 0;

    var sections = groups.map(function (group) {
      var matched = group.items.filter(function (item) {
        if (!q) return true;
        var haystack = [
          item.code,
          (item.csvCodes || []).join(" "),
          item.name,
          item.meaning
        ].join(" ").toLowerCase();
        return haystack.indexOf(q) !== -1;
      });
      if (!matched.length) return "";
      totalMatched += matched.length;
      var rows = matched.map(function (item) {
        var csvText = item.csvCodes && item.csvCodes.length ? item.csvCodes.join(", ") : "";
        var csvHtml = csvText ? '<span class="cg-csv">CSV: <code>' + esc(csvText) + '</code></span>' : "";
        var countLabel = item.count.toLocaleString() + (item.count === 1 ? " word" : " words");
        var countHtml = item.count > 0 ?
          '<button class="cg-count-link" type="button" data-action="dict-filter-class" data-class="' + esc(item.code) + '">' + esc(countLabel) + '</button>' :
          "";
        var metaHtml = (csvHtml || countHtml) ? '<span class="cg-meta">' + csvHtml + countHtml + '</span>' : "";
        return (
          '<tr>' +
            '<td class="cg-code-cell">' +
              '<span class="dict-class">' + esc(item.code) + '</span>' +
              metaHtml +
            '</td>' +
            '<td class="cg-name-cell"><span class="cg-name">' + esc(item.name) + '</span></td>' +
            '<td class="cg-meaning-cell"><span class="cg-meaning">' + classMeaning(item.meaning) + '</span></td>' +
          '</tr>'
        );
      }).join("");
      return (
        '<section class="class-guide-section">' +
          '<div class="class-guide-head">' +
            '<h2>' + esc(group.title) + '</h2>' +
            '<p class="class-guide-lead">' + esc(group.intro) + '</p>' +
          '</div>' +
          '<div class="table-wrap">' +
            '<table class="dict-table class-guide-table">' +
              '<thead><tr>' +
                colTipHeader("Class", "The short dictionary class label, its raw *" + srcLabel + "* code, and the number of matching entries — click the count to filter the Dictionary.") +
                colTipHeader("Full name", "The full grammatical name displayed in the Dictionary table and word-class filter menu.") +
                colTipHeader("Meaning", "A plain-English explanation of the grammatical concept and how words in this class work in " + langName + ".") +
              '</tr></thead>' +
              '<tbody>' + rows + '</tbody>' +
            '</table>' +
          '</div>' +
        '</section>'
      );
    }).join("");

    if (!totalMatched) {
      return '<div class="empty"><h2>No matching word classes</h2><p>Try a shorter filter or clear the search box.</p></div>';
    }
    var summary = q ?
      '<p class="dictionary-meta">' + totalMatched.toLocaleString() + ' matching class' + (totalMatched === 1 ? "" : "es") + '</p>' :
      '<p class="dictionary-meta">' + totalMatched.toLocaleString() + ' word classes across ' + groups.length + ' groups</p>';
    return summary + sections;
  }

  var WIDGET_LIMIT = 30;

  function glossHasWord(gloss, query) {
    return gloss.split(/[^a-z0-9]+/).indexOf(query) !== -1;
  }

  function widgetRank(entry, query) {
    var word = entry[0].toLowerCase();
    var gloss = entry[2].toLowerCase();
    if (word === query) return 0;
    if (word.indexOf(query) === 0) return 1;
    if (gloss === query) return 2;
    if (glossHasWord(gloss, query)) return 3;
    if (word.indexOf(query) !== -1) return 4;
    if (gloss.indexOf(query) !== -1) return 5;
    return 6;
  }

  /* Apple keyboards spell this shortcut with ⌘; Windows and Linux use Ctrl. Unknown platforms keep ⌘. */
  function shortcutLabel() {
    var platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
    var agent = navigator.userAgent || "";
    if (/iphone|ipad|ipod|mac/i.test(platform)) return "Ctrl + \u2318 + /";
    if (/iphone|ipad|ipod/i.test(agent)) return "Ctrl + \u2318 + /";
    if (/^win|windows|linux|cros/i.test(platform)) return "Ctrl + /";
    if (/windows|android|x11|linux|cros/i.test(agent)) return "Ctrl + /";
    return "Ctrl + \u2318 + /";
  }

  function dictionaryWidget(query) {
    var W = activeWords();
    var langName = activeLangName();
    var q = String(query || "").trim().toLowerCase();
    if (!q) {
      return '<p class="dw-empty"><strong>Look up a word</strong> while you answer. Search in ' + esc(langName) + ' or English; results show the word, its class, and its gloss.<span class="dw-empty-kbd"> Press <kbd>' + shortcutLabel() + '</kbd> to reopen this panel, and <kbd>Esc</kbd> to close it.</span></p>';
    }
    var matches = W.entries.filter(function (entry) {
      return entry[0].toLowerCase().indexOf(q) !== -1 ||
        entry[2].toLowerCase().indexOf(q) !== -1 ||
        entry[1].toLowerCase().indexOf(q) !== -1 ||
        classNameFor(entry[1]).toLowerCase().indexOf(q) !== -1;
    });
    if (!matches.length) {
      return '<p class="dw-empty"><strong>No matches.</strong> Try a shorter search or a different spelling.</p>';
    }
    matches.sort(function (a, b) {
      var diff = widgetRank(a, q) - widgetRank(b, q);
      return diff !== 0 ? diff : a[0].localeCompare(b[0]);
    });
    var shown = matches.slice(0, WIDGET_LIMIT);
    var rows = shown.map(function (entry) {
      return (
        '<li class="dw-row">' +
          '<span class="dw-top"><span class="dw-word">' + esc(entry[0]) + '</span><span class="dw-class">' + esc(classNameFor(entry[1])) + '</span></span>' +
          '<span class="dw-gloss">' + gloss(entry[2]) + '</span>' +
        '</li>'
      );
    }).join("");
    var count = matches.length > shown.length ?
      '<p class="dw-count">Showing ' + shown.length + ' of ' + matches.length.toLocaleString() + ' matches — keep typing to narrow.</p>' :
      '<p class="dw-count">' + matches.length.toLocaleString() + ' match' + (matches.length === 1 ? "" : "es") + '</p>';
    return count + '<ul class="dw-list">' + rows + '</ul>';
  }

  var corrColumns = [
    { key: "ke", label: "ke- (which)" },
    { key: "hin", label: "hin- (this)" },
    { key: "den", label: "den- (that)" },
    { key: "ban", label: "ban- (some)" },
    { key: "moy", label: "moy- (every)" },
    { key: "nil", label: "nil- (no)" },
    { key: "alo", label: "alo- (other)" },
    { key: "sama", label: "sama- (same)" }
  ];

  var corrRows = [
    ["Any noun (determiner)", ["ke|which", "hin|this", "den|that", "ban|some", "moy|every", "nil|no", "alo|another", "sama|same"]],
    ["Thing (-to)", ["keto|what", "hinto|this thing", "dento|that thing", "banto|something", "moyto|everything", "nilto|nothing", "aloto|something else", "samato|the same thing"]],
    ["Plural thing (-oto)", ["keoto|what things", "hinoto|these things", "denoto|those things", "banoto|some things", "moyoto|all things", "niloto|none of them", "alooto|other things", "samaoto|the same things"]],
    ["Animate being (-te)", ["kete|who", "hinte|this one", "dente|that one", "bante|somebody", "moyte|everybody", "nilte|nobody", "alote|somebody else", "samate|the same one"]],
    ["Plural animate (-ete)", ["keete|who (pl.)", "hinete|these ones", "denete|those ones", "banete|some of them", "moyete|they all", "nilete|none of them", "aloete|others", "samaete|the same ones"]],
    ["Possession (-su)", ["kesu|whose", "hinsu|this one's", "densu|that one's", "bansu|somebody's", "moysu|everybody's", "nilsu|nobody's", "alosu|somebody else's", "samasu|the same person's"]],
    ["Kind / way (-pul)", ["kepul|what kind; how", "hinpul|this kind; like this", "denpul|that kind; like that", "banpul|some kind", "moypul|every kind", "nilpul|no kind", "alopul|a different kind", "samapul|the same kind"]],
    ["Degree (-mo)", ["kemo|how; to what degree", "hinmo|to this degree", "denmo|to that degree; as", "banmo|somewhat", "moymo|to every degree", "nilmo|to no degree", "alomo|to a different degree", "samamo|to the same degree"]],
    ["Quantity (-kwanti)", ["kekwanti|how much", "hinkwanti|this much", "denkwanti|that much", "bankwanti|some amount", "moykwanti|the entire amount", "nilkwanti|no amount", "alokwanti|a different amount", "samakwanti|the same amount"]],
    ["Number (-numer)", ["kenumer|how many", "hinnumer|this many", "dennumer|that many", "bannumer|some number", "moynumer|all of them", "nilnumer|none of them", "alonumer|a different number", "samanumer|the same number"]],
    ["Location (-loka)", ["keloka|where", "hinloka|here", "denloka|there", "banloka|somewhere", "moyloka|everywhere", "nilloka|nowhere", "aloloka|elsewhere", "samaloka|in the same place"]],
    ["Time (-watu)", ["kewatu|when", "hinwatu|now", "denwatu|then", "banwatu|sometime", "moywatu|always", "nilwatu|never", "alowatu|at other times", "samawatu|at the same time"]],
    ["Reason (-seba)", ["keseba|why", "hinseba|for this reason", "denseba|for that reason", "banseba|for some reason", "moyseba|for every reason", "nilseba|for no reason", "aloseba|for another reason", "samaseba|for the same reason"]],
    ["Manner (-maner)", ["kemaner|how (by what manner)", "hinmaner|like this", "denmaner|like that", "banmaner|somehow", "moymaner|by every manner", "nilmaner|by no manner", "alomaner|by another manner", "samamaner|by the same manner"]]
  ];

  function reference() {
    navFor("grammar");
    var G = activeGrammar();
    if (G && G.quickReference) {
      var qr = G.quickReference;
      var qrTables = (qr.tables || []).map(function (table) {
        return (
          '<h2 style="font-size:25px;margin:22px 0 10px">' + inlineFormat(table.title || "Reference table") + '</h2>' +
          grammarTable({ head: table.head, rows: table.rows, note: table.note })
        );
      }).join("");
      var qrPanels = (qr.panels || []).map(function (panel) {
        var inner = "";
        if (panel.examples && panel.examples.length) {
          inner += '<div class="examples">' + panel.examples.map(function (pair) {
            return '<div class="example"><span class="gl">' + esc(pair[0]) + '</span><span class="en">' + inlineFormat(pair[1]) + '</span></div>';
          }).join("") + '</div>';
        }
        if (panel.notes && panel.notes.length) {
          inner += '<ul class="notes">' + panel.notes.map(function (note) {
            return '<li>' + inlineFormat(note) + '</li>';
          }).join("") + '</ul>';
        }
        return '<section class="panel"><h2>' + inlineFormat(panel.title || "") + '</h2>' + inner + '</section>';
      }).join("");
      return (
        '<div class="crumbs"><a href="#/grammar">Grammar</a><span class="sep">/</span><span>Quick reference</span></div>' +
        '<header class="page-header reference-header">' +
          '<h1>Quick reference</h1>' +
          '<p class="lead">' + inlineFormat(qr.subtitle || "") + '</p>' +
          '<div class="button-row"><a class="secondary btn-back" href="#/grammar">' + BACK_ICON + 'Back to Grammar</a></div>' +
        '</header>' +
        qrTables +
        (qrPanels ? '<div class="reference-grid">' + qrPanels + '</div>' : "")
      );
    }

    var head = "<tr><th>Row / suffix</th>" + corrColumns.map(function (col) { return "<th>" + esc(col.label) + "</th>"; }).join("") + "</tr>";
    var body = corrRows.map(function (row) {
      var cells = row[1].map(function (cell) {
        var split = cell.split("|");
        return '<td><span class="gl">' + esc(split[0]) + '</span><span class="en">' + prose(split[1]) + '</span></td>';
      }).join("");
      return "<tr><td>" + esc(row[0]) + "</td>" + cells + "</tr>";
    }).join("");

    return (
      '<div class="crumbs"><a href="#/grammar">Grammar</a><span class="sep">/</span><span>Quick reference</span></div>' +
      '<header class="page-header reference-header">' +
        '<h1>Quick reference</h1>' +
        '<p class="lead">Correlatives, relative clauses, and basic word order in one place.</p>' +
        '<div class="button-row"><a class="secondary btn-back" href="#/grammar">' + BACK_ICON + 'Back to Grammar</a></div>' +
      '</header>' +
      '<h2 style="font-size:25px;margin:22px 0 10px">Table of correlatives</h2>' +
      '<div class="corr-wrap"><table class="corr-table"><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div>' +
      '<div class="reference-grid">' +
        '<section class="panel"><h2>Relative clause patterns</h2>' +
          '<div class="examples">' +
            '<div class="example"><span class="gl">femixu hu da lubi mi</span><span class="en">the woman who loves me (subject gap → da)</span></div>' +
            '<div class="example"><span class="gl">femixu hu mi lubi da</span><span class="en">the woman whom I love (object gap → da)</span></div>' +
            '<div class="example"><span class="gl">manixu hu dasu sodar kone mi</span><span class="en">the man whose brother knows me (possessor → dasu)</span></div>' +
            '<div class="example"><span class="gl">kitabudom hu mi ergo denloka</span><span class="en">the library where I work (place → denloka)</span></div>' +
            '<div class="example"><span class="gl">restoran feki imi le yam</span><span class="en">the restaurant where we ate (short feki clause)</span></div>' +
          '</div>' +
        '</section>' +
        '<section class="panel"><h2>Rigid syntax checklist</h2><ul class="notes">' +
          '<li>Subject + Verb + Object, with the object immediately after the verb.</li>' +
          '<li>Adjectives precede nouns; complex adjective phrases follow them.</li>' +
          '<li>Use sen before any non-verbal predicate: noun, adjective, prepositional phrase, or clause.</li>' +
          '<li>Determiners (ke, hin, den, ban, moy, nil, alo, sama) always need a following noun or pronoun.</li>' +
          '<li>Relative clauses keep normal order and use resumptive da, dasu, or a correlative adverb.</li>' +
        '</ul></section>' +
      '</div>'
    );
  }

  function reader(state) {
    navFor("reader");
    var pack = activeLang();
    var langName = activeLangName();
    var readerCfg = (pack && pack.readerConfig) ? pack.readerConfig : null;
    var readerState = state && state.reader ? state.reader : { text: "", mode: "edit", checkLexicon: true, poetry: false };
    var text = typeof readerState.text === "string" ? readerState.text : "";
    var hasText = Boolean(text.trim());
    var requestedMode = readerState.mode === "read" || readerState.mode === "check" ? readerState.mode : "edit";
    var mode = hasText ? requestedMode : "edit";
    var checkLexicon = readerState.checkLexicon !== false;
    var poetry = Boolean(readerState.poetry);
    var TR = window.GlobasaTextReader;
    var Syntax = activeSyntax();
    var wordCount = TR ? TR.countWords(text) : 0;
    var countLabel = wordCount ? plural(wordCount, "word") : "No text yet";
    var bodyHtml;

    if (mode === "edit") {
      bodyHtml =
        '<label class="sr-only" for="reader-input">' + esc(langName) + ' text</label>' +
        '<div class="reader-editor-shell">' +
          '<div class="reader-editor-gutter" id="reader-editor-gutter" aria-hidden="true"><div class="reader-gutter-row">1</div></div>' +
          '<div class="reader-editor-input-wrap">' +
            '<div class="reader-editor-mirror" id="reader-editor-mirror" aria-hidden="true"></div>' +
            '<textarea class="reader-textarea" id="reader-input" placeholder="Paste or type ' + esc(langName) + ' text here\u2026" spellcheck="false">' + esc(text) + '</textarea>' +
          '</div>' +
        '</div>' +
        '<div class="actions">' +
          '<button class="primary" id="reader-read-btn" type="button" data-action="reader-read"' + (hasText ? "" : " disabled") + '>Read text</button>' +
          '<button class="secondary" id="reader-check-btn" type="button" data-action="reader-check"' + (hasText ? "" : " disabled") + '>Check text</button>' +
          '<span class="key-hint">Ctrl/\u2318 + Enter to read \u00b7 Saved locally on this device</span>' +
        '</div>';
    } else if (mode === "read") {
      var annotated = TR ? TR.renderAnnotatedHtml(text, TR.defaultIndex(), esc) : "<p>" + esc(text) + "</p>";
      bodyHtml =
        '<p class="reading-hint">Hover or tap any underlined word for its definition. Gold-underlined words are not in the dictionary and show a possible affix breakdown.</p>' +
        '<div class="reading-text reader-output has-word-lookup" data-gl-lookup-force="true">' + annotated + '</div>' +
        '<div class="actions">' +
          '<button class="secondary" type="button" data-action="reader-mode" data-mode="check">Check text</button>' +
          '<button class="secondary" type="button" data-action="reader-mode" data-mode="edit">Edit text</button>' +
          '<button class="ghost" type="button" data-action="reader-clear">Clear</button>' +
        '</div>';
    } else {
      var report = Syntax
        ? Syntax.validateText(text, { checkLexicon: checkLexicon, mode: poetry ? "poetry" : "prose" })
        : { diagnostics: [], summary: { S1: 0, S2: 0, S3: 0, ok: true } };
      var diags = report.diagnostics || [];
      var errCount = report.summary.S1 || 0;
      var warnCount = report.summary.S2 || 0;
      var badgesHtml = "";
      if (diags.length === 0) {
        badgesHtml = '<span class="reader-pill is-ok">No issues found</span>';
      } else {
        if (errCount > 0) badgesHtml += '<span class="reader-pill is-error">' + esc(plural(errCount, "error")) + '</span>';
        if (warnCount > 0) badgesHtml += '<span class="reader-pill is-warn">' + esc(plural(warnCount, "warning")) + '</span>';
      }
      var checkedHtml = Syntax
        ? Syntax.renderCheckedLinesHtml(text, diags, esc)
        : '<div class="reader-check-line" data-line="1" id="reader-check-line-1"><span class="reader-gutter" aria-hidden="true">1</span><span class="reader-line-content">' + esc(text) + '</span></div>';

      var rawScopes = (readerCfg && Array.isArray(readerCfg.scopes)) ? readerCfg.scopes : [
        { label: "Verb phrases", categories: ["vp"], enabled: true },
        { label: "Noun phrases", categories: ["np"], enabled: true },
        { label: "Clauses & word order", categories: ["clause"], enabled: true },
        { label: "Punctuation & repetition", categories: ["punctuation", "lexical-order"], enabled: true },
        { label: "Spelling", categories: ["lexicon"], enabledKey: "checkLexicon" }
      ];
      var scopes = rawScopes.map(function (scope) {
        return {
          label: scope.label,
          categories: scope.categories,
          enabled: scope.enabledKey === "checkLexicon" ? checkLexicon : (scope.enabled !== false)
        };
      });
      var spellingTip = (readerCfg && readerCfg.spellingTip)
        ? readerCfg.spellingTip
        : "Flags words that aren't in the " + langName + " dictionary (proper names are ignored).";
      var poetryTip = (readerCfg && readerCfg.poetryTip)
        ? readerCfg.poetryTip
        : "Allows poetic word order using 'el' (SOV/OSV) without flagging it as an error.";
      var scopeIcons = {
        ok: '<svg class="reader-scope-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.2 8.4 6.4 11.6 12.8 4.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        error: '<svg class="reader-scope-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.2 4.2 11.8 11.8M11.8 4.2 4.2 11.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
        warn: '<svg class="reader-scope-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.6v5.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="8" cy="11.9" r="1.1" fill="currentColor"/></svg>',
        off: '<svg class="reader-scope-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8h8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
      };
      var scopeItemsHtml = [];
      for (var sc = 0; sc < scopes.length; sc += 1) {
        var scope = scopes[sc];
        var scState = "ok";
        var scMeta = "";
        if (!scope.enabled) {
          scState = "off";
          scMeta = '<span class="scope-meta">Off</span>';
        } else {
          var scS1 = 0;
          var scS2 = 0;
          for (var sd = 0; sd < diags.length; sd += 1) {
            if (scope.categories.indexOf(diags[sd].category) !== -1) {
              if (diags[sd].severity === "S1") scS1 += 1;
              else scS2 += 1;
            }
          }
          if (scS1 > 0) {
            scState = "error";
            scMeta = '<span class="scope-meta">' + (scS1 + scS2) + '</span>';
          } else if (scS2 > 0) {
            scState = "warn";
            scMeta = '<span class="scope-meta">' + scS2 + '</span>';
          }
        }
        scopeItemsHtml.push(
          '<li class="reader-scope-item is-' + scState + '">' +
            scopeIcons[scState] +
            '<span>' + esc(scope.label) + '</span>' +
            scMeta +
          '</li>'
        );
      }
      var checklistHtml = '<ul class="reader-scope-checklist" aria-label="Validation scopes">' + scopeItemsHtml.join("") + '</ul>';

      var panelHtml = checklistHtml;
      if (diags.length > 0) {
        var cards = [];
        for (var i = 0; i < diags.length; i += 1) {
          var d = diags[i];
          var isErr = d.severity === "S1";
          var sevClass = isErr ? "is-s1" : "is-s2";
          var kindLabel = isErr ? "error" : "warning";
          var kindIcon = isErr ? scopeIcons.error : scopeIcons.warn;
          var snip = Syntax.buildRustSnippet(d);
          var diagId = d.id || ("diag-" + i);
          var locLine = snip.line + ":" + snip.col;
          cards.push(
            '<article class="reader-diag-card ' + sevClass + '" id="reader-diag-card-' + esc(diagId) + '" data-diag-id="' + esc(diagId) + '" role="listitem">' +
              '<div class="diag-header">' +
                '<button class="diag-header-focus" type="button" data-action="reader-focus-diag" data-diag-id="' + esc(diagId) + '" data-line="' + esc(snip.line) + '" data-source="panel">' +
                  '<span class="diag-pill">' + kindIcon + '<span>' + kindLabel + '</span></span>' +
                  '<span class="diag-rule">' + esc(d.rule) + '</span>' +
                '</button>' +
                '<button class="ghost diag-edit-btn" type="button" data-action="reader-edit-line" data-line="' + esc(snip.line) + '" data-col="' + esc(snip.col) + '">Edit line ' + esc(snip.line) + '</button>' +
              '</div>' +
              '<button class="diag-body" type="button" data-action="reader-focus-diag" data-diag-id="' + esc(diagId) + '" data-line="' + esc(snip.line) + '" data-source="panel">' +
                '<div class="diag-message">' + esc(d.message) + '</div>' +
                '<pre class="diag-snippet">' +
                  '<span class="diag-loc">' + esc(snip.gutterPad) + ' --&gt; line ' + esc(locLine) + '</span>\n' +
                  '<span class="diag-pipe">' + esc(snip.gutterPad) + ' |</span>\n' +
                  '<span class="diag-pipe">' + esc(snip.lineLabel) + ' | </span><span class="diag-code">' + esc(snip.codeLine) + '</span>\n' +
                  '<span class="diag-pipe">' + esc(snip.gutterPad) + ' | </span><span class="diag-caret">' + esc(snip.caretPad + snip.carets) + '</span>' +
                '</pre>' +
              '</button>' +
            '</article>'
          );
        }
        panelHtml += '<div class="reader-diag-list" role="list" aria-label="Diagnostics">' + cards.join("") + '</div>';
      }

      bodyHtml =
        '<p class="reading-hint">Select any underlined text or issue below to view it in context. Switch back to Read whenever you want word definitions.</p>' +
        '<div class="reader-check-bar">' +
          '<div class="reader-check-badges">' + badgesHtml + '</div>' +
          '<div class="reader-check-toggles">' +
            '<label class="reader-check-opt">' +
              '<input type="checkbox" id="reader-check-lexicon" aria-describedby="reader-tip-spelling"' + (checkLexicon ? " checked" : "") + '>' +
              '<span>Spelling</span>' +
              '<span class="reader-opt-info" aria-hidden="true">?</span>' +
              '<span class="reader-opt-tip" role="tooltip" id="reader-tip-spelling">' + esc(spellingTip) + '</span>' +
            '</label>' +
            '<label class="reader-check-opt">' +
              '<input type="checkbox" id="reader-check-poetry" aria-describedby="reader-tip-poetry"' + (poetry ? " checked" : "") + '>' +
              '<span>Poetry mode</span>' +
              '<span class="reader-opt-info" aria-hidden="true">?</span>' +
              '<span class="reader-opt-tip" role="tooltip" id="reader-tip-poetry">' + esc(poetryTip) + '</span>' +
            '</label>' +
          '</div>' +
        '</div>' +
        '<div class="reading-text reader-check-box" id="reader-check-box" role="region" aria-label="Checked ' + esc(langName) + ' text">' + checkedHtml + '</div>' +
        '<section class="reader-diag-panel" id="reader-diag-panel" aria-label="Validation diagnostics">' + panelHtml + '</section>' +
        '<div class="actions">' +
          '<button class="secondary" type="button" data-action="reader-mode" data-mode="edit">Edit text</button>' +
          '<button class="secondary" type="button" data-action="reader-mode" data-mode="read">Read text</button>' +
          '<button class="ghost" type="button" data-action="reader-clear">Clear</button>' +
        '</div>';
    }

    return (
      '<header class="page-header reader-header">' +
        '<h1>Reader</h1>' +
        '<p class="lead">Paste or write ' + esc(langName) + ' text to look up words as you read, or check grammar and spelling.</p>' +
      '</header>' +
      '<section class="exercise-card reader-card">' +
        '<div class="reader-toolbar">' +
          '<div class="reader-mode-switch" role="group" aria-label="Reader mode">' +
            '<button class="reader-mode-btn' + (mode === "edit" ? " is-active" : "") + '" type="button" data-action="reader-mode" data-mode="edit" aria-pressed="' + (mode === "edit" ? "true" : "false") + '">Edit</button>' +
            '<button class="reader-mode-btn' + (mode === "read" ? " is-active" : "") + '" type="button" data-action="reader-mode" data-mode="read" aria-pressed="' + (mode === "read" ? "true" : "false") + '">Read</button>' +
            '<button class="reader-mode-btn' + (mode === "check" ? " is-active" : "") + '" type="button" data-action="reader-mode" data-mode="check" aria-pressed="' + (mode === "check" ? "true" : "false") + '">Check</button>' +
          '</div>' +
          '<div class="reader-toolbar-meta">' +
            '<span class="meta" id="reader-word-count">' + esc(countLabel) + '</span>' +
            '<button class="ghost" id="reader-copy-btn" type="button" data-action="reader-copy"' + (text ? "" : " disabled") + '>Copy</button>' +
            '<button class="ghost" id="reader-clear-btn" type="button" data-action="reader-clear"' + (text ? "" : " disabled") + '>Clear</button>' +
          '</div>' +
        '</div>' +
        bodyHtml +
      '</section>'
    );
  }

  function themeSwatchHtml(theme, isSelected) {
    var p = theme.preview;
    var style =
      "--swatch-bg:" + esc(p.bg) + ";" +
      "--swatch-surface:" + esc(p.surface) + ";" +
      "--swatch-ink:" + esc(p.ink) + ";" +
      "--swatch-line:" + esc(p.line) + ";" +
      "--swatch-accent:" + esc(p.accent) + ";" +
      "--swatch-secondary:" + esc(p.secondary) + ";";
    return (
      '<button class="theme-swatch' + (isSelected ? " is-active" : "") + '" type="button"' +
        ' data-action="select-theme" data-theme-id="' + esc(theme.id) + '"' +
        ' aria-pressed="' + (isSelected ? "true" : "false") + '"' +
        ' style="' + style + '">' +
        '<span class="theme-swatch-name">' + esc(theme.name) + '</span>' +
        '<span class="theme-swatch-dots" aria-hidden="true">' +
          '<span class="theme-swatch-dot theme-swatch-dot--accent"></span>' +
          '<span class="theme-swatch-dot theme-swatch-dot--secondary"></span>' +
          '<span class="theme-swatch-dot theme-swatch-dot--surface"></span>' +
        '</span>' +
      '</button>'
    );
  }

  function themeGrid(activeSetting, resolvedTheme) {
    var Themes = window.GlobasaThemes;
    if (!Themes) return "";
    var active = resolvedTheme || Themes.resolve(activeSetting, false);
    var summary = "Active: " + active.name;
    var lightSwatches = Themes.listByScheme("light").map(function (theme) {
      return themeSwatchHtml(theme, active.id === theme.id);
    }).join("");
    var darkSwatches = Themes.listByScheme("dark").map(function (theme) {
      return themeSwatchHtml(theme, active.id === theme.id);
    }).join("");

    return (
      '<div class="theme-controls-top">' +
        '<span class="theme-active-summary">' + esc(summary) + '</span>' +
      '</div>' +
      '<div class="theme-group">' +
        '<span class="theme-group-label">Light</span>' +
        '<div class="theme-grid">' + lightSwatches + '</div>' +
      '</div>' +
      '<div class="theme-group">' +
        '<span class="theme-group-label">Dark</span>' +
        '<div class="theme-grid">' + darkSwatches + '</div>' +
      '</div>'
    );
  }

  function isDefaultAppearance(themeSetting, fontSetting, customFont, bgSetting) {
    return (themeSetting || "auto") === "auto" &&
      (fontSetting || "default") === "default" &&
      !customFont &&
      (bgSetting || "empty") === "empty";
  }

  function themePicker(activeSetting, resolvedTheme, options) {
    var opts = options || {};
    var tab = opts.tab === "font" ? "font" : opts.tab === "background" ? "background" : "theme";
    var atDefault = isDefaultAppearance(activeSetting, opts.font, opts.customFont, opts.background);
    var bodyHtml = tab === "font" ?
      fontGrid(opts.font || "default", opts.customFont || "") :
      tab === "background" ?
      backgroundGrid(opts.background || "empty") :
      themeGrid(activeSetting, resolvedTheme);

    return (
      '<div class="theme-picker-head">' +
        '<h2 id="theme-picker-title">Appearance</h2>' +
        '<div class="theme-picker-head-actions">' +
          '<button class="theme-picker-reset" type="button" data-action="reset-appearance"' + (atDefault ? " disabled" : "") + '>Reset</button>' +
          '<button class="theme-picker-close" id="theme-picker-close" type="button" aria-label="Close appearance picker"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg></button>' +
        '</div>' +
      '</div>' +
      '<div class="theme-picker-tabs" role="tablist" aria-label="Appearance options">' +
        '<button class="theme-picker-tab' + (tab === "theme" ? " is-active" : "") + '" type="button" role="tab"' +
          ' data-action="picker-tab" data-tab="theme" aria-selected="' + (tab === "theme" ? "true" : "false") + '">Theme</button>' +
        '<button class="theme-picker-tab' + (tab === "font" ? " is-active" : "") + '" type="button" role="tab"' +
          ' data-action="picker-tab" data-tab="font" aria-selected="' + (tab === "font" ? "true" : "false") + '">Font Family</button>' +
        '<button class="theme-picker-tab' + (tab === "background" ? " is-active" : "") + '" type="button" role="tab"' +
          ' data-action="picker-tab" data-tab="background" aria-selected="' + (tab === "background" ? "true" : "false") + '">Background</button>' +
      '</div>' +
      bodyHtml
    );
  }

  function backgroundPresetHtml(bg, isSelected) {
    return (
      '<button class="bg-preset' + (isSelected ? " is-active" : "") + '" type="button"' +
        ' data-action="select-bg" data-bg-id="' + esc(bg.id) + '"' +
        ' aria-pressed="' + (isSelected ? "true" : "false") + '">' +
        '<span class="bg-preset-preview" data-bg="' + esc(bg.id) + '" aria-hidden="true"></span>' +
        '<span class="bg-preset-name">' + esc(bg.name) + '</span>' +
      '</button>'
    );
  }

  function backgroundGrid(activeBgId) {
    var Backgrounds = window.GlobasaBackgrounds;
    if (!Backgrounds) return "";
    var active = Backgrounds.resolve(activeBgId);
    var buttons = Backgrounds.BACKGROUNDS.map(function (bg) {
      return backgroundPresetHtml(bg, active.id === bg.id);
    }).join("");

    return (
      '<div class="theme-controls-top">' +
        '<span class="theme-active-summary">Active: ' + esc(active.name) + '</span>' +
      '</div>' +
      '<div class="bg-grid">' + buttons + '</div>' +
      '<p class="bg-credit">Patterns by <a href="https://heropatterns.com/" target="_blank" rel="noopener noreferrer">Hero Patterns</a> (CC BY 4.0).</p>'
    );
  }

  function fontPresetHtml(font, isSelected) {
    return (
      '<button class="font-preset' + (isSelected ? " is-active" : "") + '" type="button"' +
        ' data-action="select-font" data-font-id="' + esc(font.id) + '"' +
        ' aria-pressed="' + (isSelected ? "true" : "false") + '"' +
        ' style="font-family:' + esc(font.previewStack) + '">' +
        '<span class="font-preset-name">' + esc(font.name) + '</span>' +
      '</button>'
    );
  }

  function fontGrid(activeFontId, customFontName) {
    var Fonts = window.GlobasaFonts;
    if (!Fonts) return "";
    var active = Fonts.resolve(activeFontId, customFontName);
    var defaultFontObj = Fonts.get(Fonts.DEFAULT_FONT);
    var defaultFontName = defaultFontObj ? defaultFontObj.name : "Reading Sans";
    var isCustom = active.id === "custom";
    var summary = isCustom ? "Local: " + active.name : "Active: " + active.name;
    var presetButtons = Fonts.FONTS.map(function (font) {
      return fontPresetHtml(font, !isCustom && active.id === font.id);
    }).join("");
    var customFormHtml = isCustom ? (
      '<form class="font-custom-form is-locked" data-form="custom-font">' +
        '<div class="font-custom-field is-locked">' +
          '<span class="font-local-badge">Local</span>' +
          '<input class="font-custom-input" type="text" name="customFont"' +
            ' value="' + esc(active.customName) + '"' +
            ' readonly aria-readonly="true"' +
            ' aria-label="Active local font">' +
          '<button class="font-custom-clear" type="button" data-action="clear-custom-font"' +
            ' aria-label="Clear local font and restore ' + esc(defaultFontName) + '"' +
            ' title="Clear local font (restores ' + esc(defaultFontName) + ')">×</button>' +
        '</div>' +
      '</form>' +
      '<p class="font-custom-note">Using a local font from this device. Clear it to return to ' + esc(defaultFontName) + '.</p>'
    ) : (
      '<form class="font-custom-form" data-form="custom-font">' +
        '<div class="font-custom-field">' +
          '<input class="font-custom-input" type="text" name="customFont"' +
            ' value=""' +
            ' placeholder="Local font (e.g. Roboto Mono, OpenDyslexic)…"' +
            ' autocomplete="off" spellcheck="false" maxlength="64"' +
            ' aria-label="Custom local font name">' +
          '<button class="font-custom-clear" type="button" data-action="clear-custom-font"' +
            ' aria-label="Clear local font input"' +
            ' title="Clear" hidden>×</button>' +
        '</div>' +
        '<button class="secondary font-custom-apply" type="submit">Use local</button>' +
      '</form>' +
      '<p class="font-custom-note">Uses any font already installed on this device.</p>'
    );

    return (
      '<div class="theme-controls-top">' +
        '<span class="theme-active-summary">' + esc(summary) + '</span>' +
      '</div>' +
      '<div class="font-grid">' + presetButtons + '</div>' +
      customFormHtml
    );
  }

  function languageOptionsHtml(activeId, compact) {
    if (!window.AppLanguages || typeof window.AppLanguages.list !== "function") return "";
    var packs = window.AppLanguages.list();
    return packs.map(function (pack) {
      var isSelected = pack.id === activeId;
      var logoHtml = pack.logo
        ? '<span class="lang-option-logo" aria-hidden="true"><img src="' + esc(pack.logo) + '" alt=""></span>'
        : "";
      var checkIcon = '<svg class="lang-option-check" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"></path></svg>';
      return (
        '<button class="lang-option' + (compact ? " is-compact" : "") + (isSelected ? " is-active" : "") + '" type="button" data-action="select-language" data-lang-id="' + esc(pack.id) + '" aria-pressed="' + (isSelected ? "true" : "false") + '">' +
          logoHtml +
          '<span class="lang-option-body">' +
            '<span class="lang-option-name">' + esc(pack.name) + '</span>' +
          '</span>' +
          (isSelected ? checkIcon : "") +
        '</button>'
      );
    }).join("");
  }

  function languagePicker() {
    var activeId = window.AppLanguages ? window.AppLanguages.getActiveId() : "globasa";
    return (
      '<div class="theme-picker-head">' +
        '<h2 id="lang-picker-title">Learning language</h2>' +
        '<div class="theme-picker-head-actions">' +
          '<button class="theme-picker-close" id="lang-picker-close" type="button" aria-label="Close language picker" title="Close">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>' +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div class="lang-picker-list">' + languageOptionsHtml(activeId, true) + '</div>'
    );
  }

  function footerNote() {
    var pack = activeLang();
    var parts = pack && Array.isArray(pack.footerAttribution) ? pack.footerAttribution : null;
    if (!parts || !parts.length) {
      return 'An unofficial practice companion for <a href="https://globasa.net" target="_blank" rel="noopener noreferrer">Globasa</a>.';
    }
    return parts.map(function (part) {
      if (part && part.href) {
        return '<a href="' + esc(part.href) + '" target="_blank" rel="noopener noreferrer">' + esc(part.label || part.href) + '</a>';
      }
      return esc(part && part.text != null ? part.text : "");
    }).join("");
  }

  function settings() {
    navFor("settings");
    var langName = activeLangName();
    var hasHome = hasCapability("home");
    var multiLang = hasMultipleLanguages();
    var activeLangId = window.AppLanguages ? window.AppLanguages.getActiveId() : "globasa";
    var dynamicOn = window.GlobasaStorage.getDynamic();
    var lookupOn = window.GlobasaStorage.getWordLookup();
    var customKbOn = window.GlobasaStorage.getCustomKeyboard ? window.GlobasaStorage.getCustomKeyboard() : true;
    var activeThemeSetting = window.GlobasaStorage.getTheme();
    var prefersDark = Boolean(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    var resolvedTheme = window.GlobasaThemes ? window.GlobasaThemes.resolve(activeThemeSetting, prefersDark) : null;
    var activeFont = window.GlobasaStorage.getFont ? window.GlobasaStorage.getFont() : "default";
    var customFont = window.GlobasaStorage.getCustomFont ? window.GlobasaStorage.getCustomFont() : "";
    var activeBg = window.GlobasaStorage.getBackground ? window.GlobasaStorage.getBackground() : "empty";
    var appearanceDefault = isDefaultAppearance(activeThemeSetting, activeFont, customFont, activeBg);
    var leadText = hasHome
      ? "Customise how you practise, personalise the look of the app, and manage your account."
      : "Choose your learning language, personalise the look of the app, and manage your account.";
    var languagePanel = multiLang ? (
      '<section class="panel" id="settings-language">' +
        '<h2>Language</h2>' +
        '<p>Switch the active language at any time. Your progress is stored separately for each language.</p>' +
        '<div class="lang-options-grid">' + languageOptionsHtml(activeLangId, false) + '</div>' +
      '</section>'
    ) : "";
    var practicePanel = hasHome ? (
      '<section class="panel">' +
        '<h2>Practice</h2>' +
        '<p>Choose how exercises behave while you study.</p>' +
        '<div class="setting-row">' +
          '<label class="switch" for="dynamic-toggle">' +
            '<input type="checkbox" id="dynamic-toggle"' + (dynamicOn ? " checked" : "") + '>' +
            '<span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>' +
            '<span class="switch-text"><strong>Dynamic questions</strong><span>Vary numbers, subjects, and wording on each try. Applies from your next run.</span></span>' +
          '</label>' +
        '</div>' +
        '<div class="setting-row">' +
          '<label class="switch" for="word-lookup-toggle">' +
            '<input type="checkbox" id="word-lookup-toggle"' + (lookupOn ? " checked" : "") + '>' +
            '<span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>' +
            '<span class="switch-text"><strong>Inline word lookup</strong><span>Hover or tap ' + esc(langName) + ' words in prompts and passages to see their meaning.</span></span>' +
          '</label>' +
        '</div>' +
        '<div class="setting-row">' +
          '<label class="switch" for="custom-keyboard-toggle">' +
            '<input type="checkbox" id="custom-keyboard-toggle"' + (customKbOn ? " checked" : "") + '>' +
            '<span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>' +
            '<span class="switch-text"><strong>Custom keyboard</strong><span>On touch devices, use the compact on-screen keyboard for ' + esc(langName) + ' writing exercises and the dictionary widget. English exercises always use your device keyboard.</span></span>' +
          '</label>' +
        '</div>' +
      '</section>'
    ) : "";
    var progressPanel = hasHome ? (
      '<section class="panel">' +
        '<h2>Progress</h2>' +
        '<p>Your ' + esc(langName) + ' scores, completed exercises, and review schedule are saved to your account. Resetting clears only ' + esc(langName) + ' progress.</p>' +
        '<div class="settings-actions">' +
          '<button class="secondary danger-outline" type="button" data-action="reset-progress">Reset ' + esc(langName) + ' progress</button>' +
        '</div>' +
      '</section>'
    ) : "";
    return (
      '<header class="page-header settings-header">' +
        '<h1>Settings</h1>' +
        '<p class="lead">' + esc(leadText) + '</p>' +
      '</header>' +
      '<div class="settings-grid">' +
        languagePanel +
        practicePanel +
        '<section class="panel" id="settings-appearance">' +
          '<h2>Appearance</h2>' +
          '<div class="settings-subsection">' +
            '<h3>Theme</h3>' +
            '<div id="settings-theme-host">' + themeGrid(activeThemeSetting, resolvedTheme) + '</div>' +
          '</div>' +
          '<div class="settings-subsection">' +
            '<h3>Font Family</h3>' +
            '<div id="settings-font-host">' + fontGrid(activeFont, customFont) + '</div>' +
          '</div>' +
          '<div class="settings-subsection">' +
            '<h3>Background</h3>' +
            '<div id="settings-bg-host">' + backgroundGrid(activeBg) + '</div>' +
          '</div>' +
          '<div class="settings-subsection settings-appearance-foot">' +
            '<div class="settings-actions">' +
              '<button class="secondary" id="settings-reset-appearance" type="button" data-action="reset-appearance"' + (appearanceDefault ? " disabled" : "") + '>Reset appearance</button>' +
            '</div>' +
          '</div>' +
        '</section>' +
        progressPanel +
        '<section class="panel">' +
          '<h2>Account</h2>' +
          '<p>You are signed in and your progress is saved automatically to your account.</p>' +
          '<div class="settings-actions">' +
            '<button class="secondary" type="button" data-action="sign-out">Sign out</button>' +
          '</div>' +
        '</section>' +
      '</div>'
    );
  }

  function authErrorMessage(code, fallback) {
    if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found") {
      return "Invalid email or password.";
    }
    if (code === "auth/too-many-requests") {
      return "Too many failed attempts. Please wait and try again.";
    }
    if (code === "auth/network-request-failed") {
      return "Network error. Check your connection and try again.";
    }
    return fallback || "Sign-in failed. Please try again.";
  }

  function login(options) {
    navFor("");
    var opts = options || {};
    var error = opts.errorMsg ? authErrorMessage(opts.errorCode, opts.errorMsg) : "";
    var isLoading = Boolean(opts.isLoading);
    var configMissing = Boolean(opts.configMissing);
    var submitLabel = isLoading ? "Signing in..." : "Sign in";
    var disabled = isLoading || configMissing;
    var inputDisabled = isLoading;

    return (
      '<section class="login-screen">' +
        '<div class="login-card">' +
          '<h1>Sign in to Globayu</h1>' +
          (configMissing ? '<div class="login-error" role="alert">Firebase is not configured yet. Add your project values in <code>js/firebase-config.js</code>.</div>' : "") +
          (error ? '<div class="login-error" role="alert">' + esc(error) + '</div>' : "") +
          '<form class="login-form" id="login-form" novalidate>' +
            '<label for="login-email">Email</label>' +
            '<input type="email" id="login-email" name="email" autocomplete="username" required' + (inputDisabled ? " disabled" : "") + '>' +
            '<label for="login-password">Password</label>' +
            '<input type="password" id="login-password" name="password" autocomplete="current-password" required' + (inputDisabled ? " disabled" : "") + '>' +
            '<button class="primary" id="login-submit-btn" type="submit"' + (disabled ? " disabled" : "") + '>' + submitLabel + "</button>" +
          "</form>" +
        "</div>" +
      "</section>"
    );
  }

  function notFound(message) {
    navFor("");
    var homeHref = defaultRoute();
    var homeLabel = homeHref === "#/dictionary" ? "Back to Dictionary" : "Back to home";
    return '<div class="empty"><h1 style="margin:0 0 8px">Page not found</h1><p>' + esc(message || "Check the address or return to the home page.") + '</p><div class="button-row" style="justify-content:center;margin-top:16px"><a class="primary" href="' + esc(homeHref) + '">' + esc(homeLabel) + '</a></div></div>';
  }

  window.GlobasaViews = {
    esc: esc,
    gloss: gloss,
    dashboard: dashboard,
    areaPage: areaPage,
    nextConcept: nextConcept,
    isChallenge: isChallenge,
    lesson: lesson,
    hasReadingText: hasReadingText,
    reading: reading,
    exercise: exercise,
    results: results,
    grammar: grammar,
    grammarChapterTitle: grammarChapterTitle,
    dictionary: dictionary,
    dictionaryResults: dictionaryResults,
    dictionaryClasses: dictionaryClasses,
    dictionaryClassesTables: dictionaryClassesTables,
    esc: esc,
    reader: reader,
    reference: reference,
    themeGrid: themeGrid,
    fontGrid: fontGrid,
    backgroundGrid: backgroundGrid,
    themePicker: themePicker,
    languagePicker: languagePicker,
    footerNote: footerNote,
    settings: settings,
    reviewExpired: reviewExpired,
    notFound: notFound,
    recordFor: recordFor,
    answeredCount: answeredCount,
    typeLabel: typeLabel,
    lessonOrder: lessonOrder,
    sessionOrder: sessionOrder,
    dictionaryWidget: dictionaryWidget,
    shortcutLabel: shortcutLabel,
    login: login
  };
})();
