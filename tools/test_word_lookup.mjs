#!/usr/bin/env node
/* Focused tests for inline Globasa word lookup indexing, tokenization, and default setting. */

import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function makeSandbox(initialStore = {}) {
  const store = { ...initialStore };
  const localStorage = {
    getItem: (key) => (key in store ? store[key] : null),
    setItem: (key, value) => { store[key] = String(value); },
    removeItem: (key) => { delete store[key]; }
  };
  const sandbox = {
    window: { localStorage },
    localStorage,
    console
  };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, "data/globasa/words.js"), "utf8"), sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, "js/storage.js"), "utf8"), sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, "js/word-lookup.js"), "utf8"), sandbox);
  return sandbox;
}

let total = 0;
let failed = 0;

function check(label, actual, expected) {
  total += 1;
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) {
    failed += 1;
    console.error(`${label}: got ${a}; expected ${e}`);
  }
}

/* 1. Storage default, legacy migration, persistence, and reset */
const s1 = makeSandbox();
check("wordLookup defaults to true on empty state", s1.window.GlobasaStorage.getWordLookup(), true);
s1.window.GlobasaStorage.setWordLookup(false);
check("wordLookup persists false", s1.window.GlobasaStorage.getWordLookup(), false);
const saved = JSON.parse(s1.localStorage.getItem("globasa.progress.v1"));
check("wordLookup saved in settings", saved.settings.wordLookup, false);
s1.window.GlobasaStorage.reset();
check("wordLookup resets to true", s1.window.GlobasaStorage.getWordLookup(), true);

const legacy = makeSandbox({
  "globasa.progress.v1": JSON.stringify({
    version: 1,
    concepts: {},
    lastConcept: null,
    settings: { theme: "dark" }
  })
});
check("wordLookup defaults to true for legacy saved state", legacy.window.GlobasaStorage.getWordLookup(), true);

/* 2. Dictionary indexing (Globasa headwords only, expressions, parenthetical prefixes, homonyms) */
const L = s1.window.GlobasaWordLookup;
const index = L.buildIndex(s1.window.GLOBASA_WORDS.entries);

check("single word doste indexed", Boolean(index.byWord.doste && index.byWord.doste.length === 1), true);
check("multi-word expression fe folo indexed", Boolean(index.byWord["fe folo"]), true);
check("multi-word expression xafe ki indexed", Boolean(index.byWord["xafe ki"]), true);
check("multi-word expression fe hataya ki indexed", Boolean(index.byWord["fe hataya ki"]), true);
check("parenthetical prefix '(fe) ban mara' indexed with prefix", Boolean(index.byWord["fe ban mara"]), true);
check("parenthetical prefix '(fe) ban mara' indexed without prefix", Boolean(index.byWord["ban mara"]), true);
check("homonym sofi has multiple entries", (index.byWord.sofi || []).length > 1, true);
check("homonym sari has multiple entries", (index.byWord.sari || []).length > 1, true);
check("English-only word 'friend' is NOT indexed", Boolean(index.byWord.friend), false);
check("English-only word 'kitchen' is NOT indexed", Boolean(index.byWord.kitchen), false);

/* 3. Tokenization */
const t1 = L.tokenizeText("Mi le idi fe hataya ki te sen.", index);
check(
  "greedy longest expression matches 'fe hataya ki'",
  t1.filter((s) => s.type === "match").map((s) => s.key),
  ["mi", "le", "idi", "fe hataya ki", "te", "sen"]
);
check("tokenize preserves exact original text", t1.map((s) => s.text).join(""), "Mi le idi fe hataya ki te sen.");

const t2 = L.tokenizeText("fe, folo", index);
check(
  "does not bridge multi-word expression across punctuation",
  t2.filter((s) => s.type === "match").map((s) => s.key),
  ["fe", "folo"]
);
check("punctuation preserved between split matches", t2.map((s) => s.text).join(""), "fe, folo");

const t3 = L.tokenizeText("bus-tiketo", index);
check(
  "hyphenated compound falls back to parts",
  t3,
  [
    { type: "match", text: "bus", key: "bus" },
    { type: "text", text: "-" },
    { type: "match", text: "tiketo", key: "tiketo" }
  ]
);

const t4 = L.tokenizeText("Sam ji Johan", index);
check(
  "unmatched proper names stay plain text",
  t4,
  [
    { type: "text", text: "Sam " },
    { type: "match", text: "ji", key: "ji" },
    { type: "text", text: " Johan" }
  ]
);

const t5 = L.tokenizeText("Doste!", index);
check(
  "capitalization and trailing punctuation preserved",
  t5,
  [
    { type: "match", text: "Doste", key: "doste" },
    { type: "text", text: "!" }
  ]
);

/* 4. Hover and pointerout lifecycle (attach) */
function makeElement(tag, { className = "", attrs = {}, rect = { left: 100, top: 200, width: 40, height: 20, right: 140, bottom: 220 } } = {}) {
  const classes = new Set(className.split(/\s+/).filter(Boolean));
  const listeners = Object.create(null);
  const children = [];
  const el = {
    tagName: tag.toUpperCase(),
    parentNode: null,
    hidden: false,
    innerHTML: "",
    offsetWidth: 200,
    offsetHeight: 80,
    style: { left: "", top: "", visibility: "" },
    classList: {
      add: (c) => classes.add(c),
      remove: (c) => classes.delete(c),
      contains: (c) => classes.has(c),
      toggle: (c, force) => {
        if (force === undefined) {
          if (classes.has(c)) { classes.delete(c); return false; }
          classes.add(c); return true;
        }
        if (force) classes.add(c); else classes.delete(c);
        return Boolean(force);
      }
    },
    getAttribute: (name) => (name in attrs ? attrs[name] : null),
    setAttribute: (name, value) => { attrs[name] = String(value); },
    getBoundingClientRect: () => rect,
    appendChild: (child) => {
      child.parentNode = el;
      children.push(child);
      return child;
    },
    contains: (node) => {
      let cur = node;
      while (cur) {
        if (cur === el) return true;
        cur = cur.parentNode;
      }
      return false;
    },
    matches: (selector) => selector.split(",").some((part) => {
      const s = part.trim();
      if (s.startsWith(".")) return classes.has(s.slice(1));
      if (s.startsWith("[") && s.endsWith("]")) return s.slice(1, -1) in attrs;
      return el.tagName === s.toUpperCase();
    }),
    closest: (selector) => {
      let cur = el;
      while (cur && cur.matches) {
        if (cur.matches(selector)) return cur;
        cur = cur.parentNode;
      }
      return null;
    },
    addEventListener: (type, fn) => {
      if (!listeners[type]) listeners[type] = [];
      listeners[type].push(fn);
    },
    dispatch: (type, event = {}) => {
      const ev = {
        type,
        target: el,
        relatedTarget: null,
        pointerType: "mouse",
        preventDefault: () => {},
        ...event
      };
      const fns = listeners[type] || [];
      for (const fn of fns) fn(ev);
    },
    querySelectorAll: () => []
  };
  return el;
}

function makeAttachHarness() {
  let nextTimerId = 1;
  const timers = new Map();
  const docListeners = Object.create(null);

  const view = makeElement("main", { className: "view" });
  const popup = makeElement("div", { className: "word-lookup-popup" });
  popup.hidden = true;
  const popupInner = makeElement("div", { className: "wlp-gloss" });
  popup.appendChild(popupInner);

  const wordA = makeElement("span", { className: "gl-lookup", attrs: { "data-lookup": "doste" } });
  const wordB = makeElement("span", { className: "gl-lookup", attrs: { "data-lookup": "mi" } });
  const outside = makeElement("p", { className: "prompt" });
  view.appendChild(wordA);
  view.appendChild(wordB);
  view.appendChild(outside);

  const document = {
    contains: (node) => view.contains(node) || popup.contains(node),
    addEventListener: (type, fn) => {
      if (!docListeners[type]) docListeners[type] = [];
      docListeners[type].push(fn);
    },
    dispatch: (type, event = {}) => {
      const ev = { type, target: outside, ...event };
      for (const fn of docListeners[type] || []) fn(ev);
    }
  };

  const sandbox = {
    document,
    window: {
      innerWidth: 1200,
      innerHeight: 800,
      addEventListener: () => {},
      setTimeout: (fn, delay) => {
        const id = nextTimerId++;
        timers.set(id, { fn, delay });
        return id;
      },
      clearTimeout: (id) => {
        timers.delete(id);
      }
    },
    console
  };

  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, "data/globasa/words.js"), "utf8"), sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, "js/word-lookup.js"), "utf8"), sandbox);

  const lookup = sandbox.window.GlobasaWordLookup.attach({
    view,
    popup,
    entries: sandbox.window.GLOBASA_WORDS.entries,
    isEnabled: () => true
  });

  function flushTimers() {
    const pending = Array.from(timers.values());
    timers.clear();
    for (const t of pending) t.fn();
  }

  return { lookup, view, popup, popupInner, wordA, wordB, outside, document, timers, flushTimers };
}

const h = makeAttachHarness();

// 1. Mouse pointerover opens popup only after the 140 ms delay
h.view.dispatch("pointerover", { target: h.wordA, pointerType: "mouse" });
check("hover before timer fires keeps popup closed", h.lookup.isOpen(), false);
check("hover schedules single 140 ms timer", Array.from(h.timers.values()).map((t) => t.delay), [140]);
h.flushTimers();
check("hover after timer fires opens popup", h.lookup.isOpen(), true);
check("popup hidden is false when open", h.popup.hidden, false);
check("active word has is-lookup-active", h.wordA.classList.contains("is-lookup-active"), true);

// 2. Mouse pointerout leaving wordA closes popup immediately (to outside element and null)
h.view.dispatch("pointerout", { target: h.wordA, relatedTarget: h.outside, pointerType: "mouse" });
check("pointerout to outside element closes popup", h.lookup.isOpen(), false);
check("popup hidden is true after pointerout", h.popup.hidden, true);
check("is-lookup-active removed after pointerout", h.wordA.classList.contains("is-lookup-active"), false);

h.view.dispatch("pointerover", { target: h.wordA, pointerType: "mouse" });
h.flushTimers();
check("re-hover opens popup again", h.lookup.isOpen(), true);
h.view.dispatch("pointerout", { target: h.wordA, relatedTarget: null, pointerType: "mouse" });
check("pointerout with null relatedTarget closes popup", h.lookup.isOpen(), false);
check("is-lookup-active removed on null relatedTarget", h.wordA.classList.contains("is-lookup-active"), false);

// 3. Moving from wordA to wordB closes wordA immediately and opens wordB after delay
h.view.dispatch("pointerover", { target: h.wordA, pointerType: "mouse" });
h.flushTimers();
check("wordA active before move to wordB", h.wordA.classList.contains("is-lookup-active"), true);
h.view.dispatch("pointerout", { target: h.wordA, relatedTarget: h.wordB, pointerType: "mouse" });
check("leaving wordA for wordB closes popup immediately", h.lookup.isOpen(), false);
check("wordA highlight cleared immediately", h.wordA.classList.contains("is-lookup-active"), false);
h.view.dispatch("pointerover", { target: h.wordB, relatedTarget: h.wordA, pointerType: "mouse" });
check("wordB waits for hover delay before opening", h.lookup.isOpen(), false);
h.flushTimers();
check("wordB opens after hover delay", h.lookup.isOpen(), true);
check("wordB has is-lookup-active", h.wordB.classList.contains("is-lookup-active"), true);
h.view.dispatch("pointerout", { target: h.wordB, relatedTarget: h.outside, pointerType: "mouse" });
check("leaving wordB closes popup", h.lookup.isOpen(), false);

// 4. Leaving pending word before 140 ms cancels timer so popup never opens
h.view.dispatch("pointerover", { target: h.wordA, pointerType: "mouse" });
check("pending timer created before early leave", h.timers.size, 1);
h.view.dispatch("pointerout", { target: h.wordA, relatedTarget: h.outside, pointerType: "mouse" });
check("early pointerout clears pending timer", h.timers.size, 0);
h.flushTimers();
check("popup never opens after cancelled pending hover", h.lookup.isOpen(), false);

// 5. Moving from wordA into popup keeps it open; leaving popup closes it
h.view.dispatch("pointerover", { target: h.wordA, pointerType: "mouse" });
h.flushTimers();
h.view.dispatch("pointerout", { target: h.wordA, relatedTarget: h.popupInner, pointerType: "mouse" });
check("pointerout into popup keeps popup open", h.lookup.isOpen(), true);
check("wordA stays highlighted while pointer is in popup", h.wordA.classList.contains("is-lookup-active"), true);
h.popup.dispatch("pointerout", { target: h.popupInner, relatedTarget: h.popup, pointerType: "mouse" });
check("pointerout moving within popup keeps popup open", h.lookup.isOpen(), true);
h.popup.dispatch("pointerout", { target: h.popup, relatedTarget: h.outside, pointerType: "mouse" });
check("pointerout leaving popup closes popup", h.lookup.isOpen(), false);
check("wordA highlight cleared after leaving popup", h.wordA.classList.contains("is-lookup-active"), false);

// 6. Touch/non-mouse interaction: click opens, touch pointerout keeps open, click toggles/outside click closes
h.view.dispatch("click", { target: h.wordA });
check("click on wordA opens popup", h.lookup.isOpen(), true);
h.view.dispatch("pointerout", { target: h.wordA, relatedTarget: h.outside, pointerType: "touch" });
check("touch pointerout keeps popup open", h.lookup.isOpen(), true);
h.popup.dispatch("pointerout", { target: h.popup, relatedTarget: h.outside, pointerType: "touch" });
check("touch pointerout from popup keeps popup open", h.lookup.isOpen(), true);
h.view.dispatch("click", { target: h.wordA });
check("second click on active word closes popup", h.lookup.isOpen(), false);
h.view.dispatch("click", { target: h.wordA });
check("re-clicking wordA opens popup again", h.lookup.isOpen(), true);
h.document.dispatch("click", { target: h.outside });
check("clicking outside closes popup", h.lookup.isOpen(), false);

/* 7. Complete-text reading container traversal with nested <p> elements */
function makeAnnotationNode(type, value = "") {
  const attrs = Object.create(null);
  const node = {
    nodeType: type,
    nodeValue: type === 3 ? value : null,
    childNodes: [],
    parentNode: null,
    className: "",
    textContent: type === 3 ? value : "",
    getAttribute: (k) => (k in attrs ? attrs[k] : null),
    setAttribute: (k, v) => { attrs[k] = String(v); },
    appendChild: (child) => {
      if (child.nodeType === 11) {
        for (const grand of child.childNodes.slice()) node.appendChild(grand);
        return child;
      }
      child.parentNode = node;
      node.childNodes.push(child);
      return child;
    },
    replaceChild: (replacement, oldChild) => {
      const idx = node.childNodes.indexOf(oldChild);
      if (idx === -1) return oldChild;
      if (replacement.nodeType === 11) {
        const items = replacement.childNodes.slice();
        items.forEach((c) => { c.parentNode = node; });
        node.childNodes.splice(idx, 1, ...items);
      } else {
        replacement.parentNode = node;
        node.childNodes.splice(idx, 1, replacement);
      }
      oldChild.parentNode = null;
      return oldChild;
    },
    matches: () => false,
    closest: () => null,
    querySelectorAll: (sel) => {
      if (sel === "[data-gl-lookup]") {
        const out = [];
        const walk = (n) => {
          if (n.nodeType === 1 && n.getAttribute("data-gl-lookup") !== null) out.push(n);
          for (const c of n.childNodes) walk(c);
        };
        walk(node);
        return out;
      }
      return [];
    }
  };
  return node;
}

function makeReadingDom() {
  const rootEl = makeAnnotationNode(1);
  const readingDiv = makeAnnotationNode(1);
  readingDiv.className = "reading-text";
  readingDiv.setAttribute("data-gl-lookup", "all");
  const p1 = makeAnnotationNode(1);
  p1.appendChild(makeAnnotationNode(3, "Mi le idi fe hataya ki te sen."));
  const p2 = makeAnnotationNode(1);
  p2.appendChild(makeAnnotationNode(3, "Doste! Te hare kitabu."));
  readingDiv.appendChild(p1);
  readingDiv.appendChild(p2);
  rootEl.appendChild(readingDiv);
  const docStub = {
    createDocumentFragment: () => makeAnnotationNode(11),
    createElement: (tag) => {
      const el = makeAnnotationNode(1);
      el.tagName = tag.toUpperCase();
      return el;
    },
    createTextNode: (text) => makeAnnotationNode(3, text),
    contains: () => true,
    addEventListener: () => {}
  };
  const collectLookups = (n, out = []) => {
    if (n.nodeType === 1 && n.className === "gl-lookup") {
      out.push({ key: n.getAttribute("data-lookup"), text: n.textContent });
    }
    for (const c of n.childNodes) collectLookups(c, out);
    return out;
  };
  return { rootEl, docStub, collectLookups };
}

function makeReadingAttachHarness(enabledFlag) {
  const dom = makeReadingDom();
  const viewEl = Object.assign(dom.rootEl, {
    classList: {
      classes: new Set(),
      add(c) { this.classes.add(c); },
      remove(c) { this.classes.delete(c); },
      contains(c) { return this.classes.has(c); },
      toggle(c, force) {
        if (force) this.classes.add(c);
        else this.classes.delete(c);
        return Boolean(force);
      }
    },
    addEventListener: () => {}
  });
  const popupEl = makeElement("div", { className: "word-lookup-popup" });
  popupEl.hidden = true;
  const sb = {
    document: dom.docStub,
    window: {
      innerWidth: 1200,
      innerHeight: 800,
      addEventListener: () => {},
      setTimeout: (fn) => { fn(); return 1; },
      clearTimeout: () => {}
    },
    console
  };
  vm.createContext(sb);
  vm.runInContext(fs.readFileSync(path.join(root, "data/globasa/words.js"), "utf8"), sb);
  vm.runInContext(fs.readFileSync(path.join(root, "js/word-lookup.js"), "utf8"), sb);
  const inst = sb.window.GlobasaWordLookup.attach({
    view: viewEl,
    popup: popupEl,
    entries: sb.window.GLOBASA_WORDS.entries,
    isEnabled: () => enabledFlag
  });
  inst.refresh();
  return { viewEl, lookups: dom.collectLookups(viewEl) };
}

const enabledReading = makeReadingAttachHarness(true);
check(
  "reading-text <p> traversal wraps words and multi-word expressions when enabled",
  enabledReading.lookups.map((x) => x.key),
  ["mi", "le", "idi", "fe hataya ki", "te", "sen", "doste", "te", "hare", "kitabu"]
);
check("view gets has-word-lookup when enabled on reading view", enabledReading.viewEl.classList.contains("has-word-lookup"), true);

const disabledReading = makeReadingAttachHarness(false);
check("reading-text <p> is NOT annotated when word lookup is disabled", disabledReading.lookups.length, 0);
check("view omits has-word-lookup when disabled on reading view", disabledReading.viewEl.classList.contains("has-word-lookup"), false);

/* 8. Forced lookup containers, derived breakdowns, and keyboard toggling */
{
  const forcedTimers = new Map();
  let timerSeq = 1;
  const view = makeElement("main", { className: "view" });
  const popup = makeElement("div", { className: "word-lookup-popup" });
  popup.hidden = true;

  const forcedWrap = makeElement("div", { className: "reader-output", attrs: { "data-gl-lookup-force": "true" } });
  const exactWord = makeElement("span", { className: "gl-lookup", attrs: { "data-lookup": "doste" } });
  exactWord.textContent = "doste";
  const derivedWord = makeElement("span", { className: "gl-lookup is-derived-lookup", attrs: { "data-lookup-derived": "nendoste" } });
  derivedWord.textContent = "nendoste";
  forcedWrap.appendChild(exactWord);
  forcedWrap.appendChild(derivedWord);
  view.appendChild(forcedWrap);

  const regularWord = makeElement("span", { className: "gl-lookup", attrs: { "data-lookup": "mi" } });
  regularWord.textContent = "mi";
  view.appendChild(regularWord);

  let resolvedArg = null;
  const docStub = {
    contains: (node) => view.contains(node) || popup.contains(node),
    addEventListener: () => {}
  };
  const sb = {
    document: docStub,
    window: {
      innerWidth: 1200,
      innerHeight: 800,
      addEventListener: () => {},
      setTimeout: (fn) => { const id = timerSeq++; forcedTimers.set(id, fn); return id; },
      clearTimeout: (id) => { forcedTimers.delete(id); }
    },
    console
  };
  vm.createContext(sb);
  vm.runInContext(fs.readFileSync(path.join(root, "data/globasa/words.js"), "utf8"), sb);
  vm.runInContext(fs.readFileSync(path.join(root, "js/word-lookup.js"), "utf8"), sb);

  const forcedLookup = sb.window.GlobasaWordLookup.attach({
    view,
    popup,
    entries: sb.window.GLOBASA_WORDS.entries,
    isEnabled: () => false,
    resolveDerived: (key) => {
      resolvedArg = key;
      if (key !== "nendoste") return null;
      return [
        { kind: "prefix", text: "nen-", key: "nen-", entries: [["nen-", "pfx", "pfx: un-, non-", "affix"]] },
        { kind: "root", text: "doste", key: "doste", entries: [["doste", "n/v", "n: friend", "root"]] }
      ];
    }
  });
  forcedLookup.refresh();

  // Regular (non-forced) word stays disabled
  view.dispatch("click", { target: regularWord });
  check("non-forced word ignores click when disabled", forcedLookup.isOpen(), false);

  // Forced exact word works when disabled
  view.dispatch("click", { target: exactWord });
  check("forced container exact word opens when disabled", forcedLookup.isOpen(), true);
  check("forced exact word popup shows headword", popup.innerHTML.includes("doste"), true);
  forcedLookup.close();

  // Forced derived word calls resolveDerived and shows not-in-dictionary banner
  view.dispatch("click", { target: derivedWord });
  check("derived lookup passes key to resolveDerived", resolvedArg, "nendoste");
  check("derived lookup opens popup", forcedLookup.isOpen(), true);
  check("derived popup shows not-in-dictionary notice", popup.innerHTML.includes("Not in dictionary · Possible breakdown"), true);
  check("derived popup shows formula", popup.innerHTML.includes("nen- + doste"), true);
  forcedLookup.close();

  // Keyboard Enter and Space toggle lookup
  let prevented = false;
  view.dispatch("keydown", { key: "Enter", target: exactWord, preventDefault: () => { prevented = true; } });
  check("Enter opens focused lookup word", forcedLookup.isOpen(), true);
  check("Enter prevents default", prevented, true);
  view.dispatch("keydown", { key: "Enter", target: exactWord, preventDefault: () => {} });
  check("second Enter closes active lookup word", forcedLookup.isOpen(), false);

  prevented = false;
  view.dispatch("keydown", { key: " ", target: derivedWord, preventDefault: () => { prevented = true; } });
  check("Space opens focused derived lookup word", forcedLookup.isOpen(), true);
  check("Space prevents default", prevented, true);
  view.dispatch("keydown", { key: " ", target: derivedWord, preventDefault: () => {} });
  check("second Space closes active derived lookup word", forcedLookup.isOpen(), false);
}

/* 9. Full word-class names via formatClass */
{
  const timers = new Map();
  let timerSeq = 1;
  const view = makeElement("main", { className: "view" });
  const popup = makeElement("div", { className: "word-lookup-popup" });
  popup.hidden = true;

  const masWord = makeElement("span", { className: "gl-lookup", attrs: { "data-lookup": "mas" } });
  masWord.textContent = "mas";
  const sofiWord = makeElement("span", { className: "gl-lookup", attrs: { "data-lookup": "sofi" } });
  sofiWord.textContent = "sofi";
  const derivedWord = makeElement("span", { className: "gl-lookup is-derived-lookup", attrs: { "data-lookup-derived": "nendoste" } });
  derivedWord.textContent = "nendoste";
  view.appendChild(masWord);
  view.appendChild(sofiWord);
  view.appendChild(derivedWord);

  const docStub = {
    contains: (node) => view.contains(node) || popup.contains(node),
    addEventListener: () => {}
  };
  const sb = {
    document: docStub,
    window: {
      innerWidth: 1200,
      innerHeight: 800,
      addEventListener: () => {},
      setTimeout: (fn) => { const id = timerSeq++; timers.set(id, fn); return id; },
      clearTimeout: (id) => { timers.delete(id); }
    },
    console
  };
  vm.createContext(sb);
  vm.runInContext(fs.readFileSync(path.join(root, "data/globasa/words.js"), "utf8"), sb);
  vm.runInContext(fs.readFileSync(path.join(root, "js/word-classes.js"), "utf8"), sb);
  vm.runInContext(fs.readFileSync(path.join(root, "js/word-lookup.js"), "utf8"), sb);

  const lookup = sb.window.GlobasaWordLookup.attach({
    view,
    popup,
    entries: sb.window.GLOBASA_WORDS.entries,
    isEnabled: () => true,
    formatClass: (code) => sb.window.GlobasaWordClasses.describe(code, sb.window.GLOBASA_WORDS).name,
    resolveDerived: (key) => {
      if (key !== "nendoste") return null;
      return [
        { kind: "prefix", text: "nen-", key: "nen-", entries: [["nen-", "pfx", "pfx: un-, non-", "affix"]] },
        { kind: "root", text: "doste", key: "doste", entries: [["doste", "n/v", "n: friend", "root"]] }
      ];
    }
  });
  lookup.refresh();

  // Single-entry lookup: "mas" -> "Conjunction" (not "conj")
  view.dispatch("click", { target: masWord });
  check("single-entry lookup renders full class name Conjunction", popup.innerHTML.includes('<span class="dw-class">Conjunction</span>'), true);
  check("single-entry lookup omits raw conj class code badge", popup.innerHTML.includes('>conj<'), false);
  lookup.close();

  // Multi-entry homonym lookup: "sofi" -> full class names for every entry
  const sofiEntries = sb.window.GLOBASA_WORDS.entries.filter((e) => e[0].toLowerCase() === "sofi");
  const expectedSofiBadges = sofiEntries.map((e) => `<span class="dw-class">${sb.window.GlobasaWordClasses.describe(e[1], sb.window.GLOBASA_WORDS).name}</span>`);
  view.dispatch("click", { target: sofiWord });
  check(
    "multi-entry homonym lookup renders full class names for all entries",
    expectedSofiBadges.every((badge) => popup.innerHTML.includes(badge)),
    true
  );
  lookup.close();

  // Derived breakdown lookup: "nendoste" -> "Prefix" and "Noun / Verb"
  view.dispatch("click", { target: derivedWord });
  check("derived lookup renders full class name Prefix", popup.innerHTML.includes('<span class="dw-class">Prefix</span>'), true);
  check("derived lookup renders full class name Noun / Verb", popup.innerHTML.includes('<span class="dw-class">Noun / Verb</span>'), true);
  lookup.close();
}

if (failed) {
  console.error(`\n${failed} word lookup test(s) failed.`);
  process.exit(1);
}
console.log(`Word lookup tests passed (${total} checks).`);
