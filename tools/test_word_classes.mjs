#!/usr/bin/env node
/* Focused tests for dictionary word-class labels, definitions, guide helpers, and custom tooltip. */

import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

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

function makeSandbox() {
  const timers = new Map();
  let nextTimerId = 1;
  const sandbox = {
    window: {
      innerWidth: 1280,
      innerHeight: 800,
      visualViewport: null,
      setTimeout(fn) {
        const id = nextTimerId++;
        timers.set(id, fn);
        return id;
      },
      clearTimeout(id) {
        timers.delete(id);
      },
      addEventListener() {}
    },
    document: {
      contains: () => true,
      addEventListener() {}
    },
    Date,
    console,
    __flushTimers() {
      const fns = Array.from(timers.values());
      timers.clear();
      for (const fn of fns) fn();
    }
  };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, "data/globasa/words.js"), "utf8"), sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, "js/word-classes.js"), "utf8"), sandbox);
  return sandbox;
}

const sb = makeSandbox();
const W = sb.window.GLOBASA_WORDS;
const WC = sb.window.GlobasaWordClasses;

/* 1. Verify data/globasa/words.js mapping fixes */
check("dictionary count stays 9527", W.count, 9527);
check("no leaked b.oro.harka class label", "b.oro.harka" in W.classes, false);
check("no leaked f.lin class label", "f.lin" in W.classes, false);
check("no leaked jm class label", "jm" in W.classes, false);

const classesFor = (word) => W.entries.filter((e) => e[0] === word).map((e) => e[1]);
check("treme mapped to v.ambi motion", classesFor("treme"), ["v.ambi motion"]);
check("termo mapped to v.ambi state", classesFor("termo"), ["v.ambi state"]);
check("artroitis mapped to v.ambi state", classesFor("artroitis"), ["v.ambi state"]);
check("kwasisen mapped to v.cop", classesFor("kwasisen"), ["v.cop"]);
check("cel na mapped to phrase", classesFor("cel na"), ["phrase"]);
check("ciber- mapped to bound root", classesFor("ciber-"), ["bound root"]);
check("dericed typo removed from categories", "dericed" in W.categories, false);
check("mojagwaho normalized to derived", W.entries.filter((e) => e[0] === "mojagwaho").map((e) => e[3]), ["derived"]);

/* 2. Verify 100% explicit coverage of every dictionary class */
const validGroups = new Set(WC.GROUPS.map((g) => g.id));
const classKeys = Object.keys(W.classes);
check("dictionary has 62 unique classes", classKeys.length, 62);

for (const key of classKeys) {
  const def = WC.DEFINITIONS[key];
  check(`explicit definition exists for "${key}"`, Boolean(def), true);
  if (!def) continue;
  check(`non-empty name for "${key}"`, typeof def.name === "string" && def.name.trim().length > 0, true);
  check(`substantive meaning for "${key}"`, typeof def.meaning === "string" && def.meaning.trim().length >= 25, true);
  check(`valid group for "${key}"`, validGroups.has(def.group), true);

  const info = WC.describe(key, W);
  check(`csvCodes populated for "${key}"`, Array.isArray(info.csvCodes) && info.csvCodes.length > 0, true);
  check(`count matches payload for "${key}"`, info.count, W.classes[key]);
}

check("v.cop merges both b.lin and f.lin CSV codes", W.classCodes["v.cop"], ["b.lin", "f.lin"]);

/* 2b. Verify class full names are unique and category labels cover all categories */
const classNames = classKeys.map((key) => WC.describe(key, W).name);
check("all class full names are unique", new Set(classNames).size, classKeys.length);

for (const cat of Object.keys(W.categories)) {
  check(`explicit category label exists for "${cat}"`, Object.prototype.hasOwnProperty.call(WC.CATEGORY_LABELS, cat), true);
  check(`categoryLabel capitalizes "${cat}"`, WC.categoryLabel(cat), WC.CATEGORY_LABELS[cat]);
}
check("categoryLabel fallback capitalizes unknown category", WC.categoryLabel("compound root"), "Compound root");
check("categoryLabel handles empty string", WC.categoryLabel(""), "");

/* 3. Verify grouping covers every class exactly once */
const groups = WC.grouped(W);
const groupedCodes = groups.flatMap((g) => g.items.map((item) => item.code));
check("grouped() returns all 62 classes", groupedCodes.length, classKeys.length);
check("grouped() has no duplicates", new Set(groupedCodes).size, classKeys.length);

/* 4. Verify compositional fallback for unseen combined/suffixed classes */
const fallback = WC.describe("n/v; adv", W);
check("fallback combines names", fallback.name, "Noun / Verb; Adverb");
check("fallback puts combined class in combined group", fallback.group, "combined");
check("fallback mentions multiple classes", fallback.meaning.includes("more than one class"), true);

const fallbackSfx = WC.describe("pron + sfx", W);
check("fallback resolves + sfx suffix", fallbackSfx.name, "Pronoun suffix");
check("fallback groups + sfx under phrases", fallbackSfx.group, "phrases");

/* 5. Verify attachTooltip() lifecycle and escaping with lightweight mock DOM */
function makeEmitter() {
  const listeners = new Map();
  return {
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
    },
    dispatch(type, event = {}) {
      for (const fn of listeners.get(type) || []) fn(event);
    }
  };
}

function makeClassList() {
  const set = new Set();
  return {
    add: (c) => set.add(c),
    remove: (c) => set.delete(c),
    contains: (c) => set.has(c)
  };
}

function makeTrigger(wordClass, rect = { left: 100, right: 160, top: 200, bottom: 224, width: 60, height: 24 }) {
  const attrs = { "data-word-class": wordClass };
  const el = {
    classList: makeClassList(),
    getAttribute: (k) => (k in attrs ? attrs[k] : null),
    setAttribute: (k, v) => { attrs[k] = String(v); },
    removeAttribute: (k) => { delete attrs[k]; },
    getBoundingClientRect: () => rect,
    contains: (other) => other === el,
    closest: (sel) => (sel.includes(".dict-class-trigger") ? el : null)
  };
  return el;
}

function makeTooltip() {
  const emitter = makeEmitter();
  const attrs = {};
  const props = {};
  return {
    id: "class-tooltip",
    hidden: true,
    innerHTML: "",
    offsetWidth: 280,
    offsetHeight: 90,
    style: {
      left: "",
      top: "",
      visibility: "",
      setProperty: (k, v) => { props[k] = v; },
      removeProperty: (k) => { delete props[k]; },
      getProperty: (k) => props[k]
    },
    getAttribute: (k) => (k in attrs ? attrs[k] : null),
    setAttribute: (k, v) => { attrs[k] = String(v); },
    removeAttribute: (k) => { delete attrs[k]; },
    contains: () => false,
    addEventListener: emitter.addEventListener,
    dispatch: emitter.dispatch
  };
}

const viewEmitter = makeEmitter();
const view = {
  addEventListener: viewEmitter.addEventListener,
  dispatch: viewEmitter.dispatch
};
const tooltip = makeTooltip();
const docEmitter = makeEmitter();
sb.document.addEventListener = docEmitter.addEventListener;
sb.document.contains = () => true;

const controller = WC.attachTooltip({
  view,
  tooltip,
  words: W
});

const triggerA = makeTrigger("v.ambi motion");
const triggerXss = makeTrigger('<img src=x onerror=alert(1)>');

// Hover intent delay
view.dispatch("pointerover", { pointerType: "mouse", target: triggerA });
check("tooltip stays hidden before hover delay", tooltip.hidden, true);
sb.__flushTimers();
check("tooltip opens after hover delay", tooltip.hidden, false);
check("tooltip shows full name", tooltip.innerHTML.includes("Ambitransitive verb of motion"), true);
check("tooltip shows code badge", tooltip.innerHTML.includes("v.ambi motion"), true);
check("tooltip formats *italic* example", tooltip.innerHTML.includes("<em>treme</em>"), true);
check("trigger gets active class", triggerA.classList.contains("is-tooltip-active"), true);
check("trigger gets aria-describedby", triggerA.getAttribute("aria-describedby"), "class-tooltip");
check("tooltip sets data-placement", tooltip.getAttribute("data-placement"), "top");
check("tooltip sets --tip-arrow-x", Boolean(tooltip.style.getProperty("--tip-arrow-x")), true);

// Mouse exit closes tooltip
view.dispatch("pointerout", { pointerType: "mouse", target: triggerA, relatedTarget: null });
check("tooltip closes on mouse exit", tooltip.hidden, true);
check("active class removed on mouse exit", triggerA.classList.contains("is-tooltip-active"), false);
check("aria-describedby removed on close", triggerA.getAttribute("aria-describedby"), null);

// Keyboard focus opens tooltip immediately (no recent pointerdown)
view.dispatch("focusin", { target: triggerA });
check("tooltip opens on keyboard focus", controller.isOpen(), true);

// Focusout closes tooltip
view.dispatch("focusout", { target: triggerA, relatedTarget: null });
check("tooltip closes on focusout", controller.isOpen(), false);

// Pointer click does NOT double-toggle with focusin
view.dispatch("pointerdown", { target: triggerA });
view.dispatch("focusin", { target: triggerA });
check("focusin suppressed right after pointerdown", controller.isOpen(), false);
view.dispatch("click", { target: triggerA });
check("click opens tooltip after pointerdown", controller.isOpen(), true);
view.dispatch("click", { target: triggerA });
check("second click toggles tooltip closed", controller.isOpen(), false);

// Outside click closes tooltip
view.dispatch("click", { target: triggerA });
check("reopened before outside click", controller.isOpen(), true);
docEmitter.dispatch("click", { target: { closest: () => null } });
check("outside click closes tooltip", controller.isOpen(), false);

// Top-edge trigger flips tooltip below
const topTrigger = makeTrigger("v.cop", { left: 10, right: 70, top: 20, bottom: 44, width: 60, height: 24 });
view.dispatch("click", { target: topTrigger });
check("top-edge trigger flips placement to bottom", tooltip.getAttribute("data-placement"), "bottom");
controller.close();
check("close() hides tooltip and clears state", controller.isOpen(), false);

// XSS escaping for unknown class label
view.dispatch("click", { target: triggerXss });
check("raw img tag not injected in tooltip", tooltip.innerHTML.includes("<img"), false);
check("escaped label rendered in tooltip", tooltip.innerHTML.includes("&lt;img src=x onerror=alert(1)&gt;"), true);
controller.close();

// Column-header tooltip trigger (.col-tip-trigger[data-tip-title][data-tip-body])
function makeColTrigger(title, body, rect = { left: 100, right: 180, top: 200, bottom: 224, width: 80, height: 24 }) {
  const attrs = { "data-tip-title": title, "data-tip-body": body };
  const el = {
    classList: makeClassList(),
    getAttribute: (k) => (k in attrs ? attrs[k] : null),
    setAttribute: (k, v) => { attrs[k] = String(v); },
    removeAttribute: (k) => { delete attrs[k]; },
    getBoundingClientRect: () => rect,
    contains: (other) => other === el,
    closest: (sel) => (sel.includes(".col-tip-trigger") ? el : null)
  };
  return el;
}

const colTrigger = makeColTrigger("Class", "Raw *word-list.csv* code & <script>safe</script>");
view.dispatch("click", { target: colTrigger });
check("column tooltip opens on click", controller.isOpen(), true);
check("column tooltip shows title", tooltip.innerHTML.includes('<strong class="ct-name">Class</strong>'), true);
check("column tooltip omits ct-code badge", tooltip.innerHTML.includes("ct-code"), false);
check("column tooltip formats *italic*", tooltip.innerHTML.includes("<em>word-list.csv</em>"), true);
check("column tooltip escapes HTML in body", tooltip.innerHTML.includes("<script>"), false);
check("column tooltip renders escaped script text", tooltip.innerHTML.includes("&lt;script&gt;safe&lt;/script&gt;"), true);
controller.close();
check("column tooltip closes cleanly", controller.isOpen(), false);

if (failed) {
  console.error(`${failed}/${total} word-class tests failed`);
  process.exit(1);
}
console.log(`Word classes OK: ${total} checks passed.`);
