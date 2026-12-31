#!/usr/bin/env node
/* Focused tests for the mobile custom keyboard (dictionary widget & Globasa writing exercises)
   and the persisted settings.customKeyboard preference. */

import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const widgetKbSource = fs.readFileSync(path.join(root, "js/widget-keyboard.js"), "utf8");
const storageSource = fs.readFileSync(path.join(root, "js/storage.js"), "utf8");

let totalChecks = 0;
let failed = 0;

function check(label, actual, expected) {
  totalChecks += 1;
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) {
    failed += 1;
    console.error(`${label}: got ${a}; expected ${e}`);
  }
}

/* Minimal DOM mock sufficient for attach() and attachExercise(). */
function makeClassList(initial = []) {
  const set = new Set(initial);
  return {
    add: (...names) => names.forEach((n) => set.add(n)),
    remove: (...names) => names.forEach((n) => set.delete(n)),
    contains: (name) => set.has(name),
    toggle: (name, force) => {
      if (force === undefined) {
        if (set.has(name)) { set.delete(name); return false; }
        set.add(name); return true;
      }
      if (force) set.add(name);
      else set.delete(name);
      return Boolean(force);
    }
  };
}

function makeStyle() {
  const map = new Map();
  return {
    setProperty: (k, v) => map.set(k, String(v)),
    getPropertyValue: (k) => map.get(k) || "",
    removeProperty: (k) => map.delete(k)
  };
}

function makeElement(tagName, documentRef, extra = {}) {
  const attrs = new Map();
  const listeners = new Map();
  const children = [];
  const classList = makeClassList();
  const el = {
    tagName: tagName.toUpperCase(),
    textContent: "",
    value: "",
    hidden: false,
    disabled: false,
    selectionStart: null,
    selectionEnd: null,
    scrollTop: 0,
    scrollHeight: 100,
    offsetHeight: 224,
    onclick: null,
    children,
    classList,
    style: makeStyle(),
    setAttribute: (k, v) => attrs.set(k, String(v)),
    getAttribute: (k) => (attrs.has(k) ? attrs.get(k) : null),
    removeAttribute: (k) => attrs.delete(k),
    hasAttribute: (k) => attrs.has(k),
    appendChild: (child) => {
      if (child && child.isFragment) {
        child.children.forEach((c) => { c.parentNode = el; children.push(c); });
        child.children.length = 0;
      } else if (child) {
        child.parentNode = el;
        children.push(child);
      }
      return child;
    },
    addEventListener: (type, fn) => {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
    },
    dispatchEvent: (event) => {
      const ev = Object.assign({
        target: el,
        defaultPrevented: false,
        detail: 1,
        preventDefault() { this.defaultPrevented = true; }
      }, event);
      const list = listeners.get(ev.type) || [];
      list.forEach((fn) => fn(ev));
      if (ev.type === "click" && typeof el.onclick === "function") el.onclick(ev);
      return ev;
    },
    focus: () => { documentRef.activeElement = el; },
    blur: () => { if (documentRef.activeElement === el) documentRef.activeElement = documentRef.body; },
    setSelectionRange: (start, end) => { el.selectionStart = start; el.selectionEnd = end; },
    getBoundingClientRect: () => ({ height: el.offsetHeight }),
    querySelector: (selector) => findAll(el, selector)[0] || null,
    querySelectorAll: (selector) => findAll(el, selector),
    closest: (selector) => (matchesSelector(el, selector) ? el : null),
    ...extra
  };
  let rawClass = "";
  Object.defineProperty(el, "className", {
    get: () => rawClass,
    set: (v) => {
      rawClass = String(v == null ? "" : v);
      rawClass.split(/\s+/).filter(Boolean).forEach((name) => classList.add(name));
    }
  });
  Object.defineProperty(el, "innerHTML", {
    get: () => "",
    set: (v) => { if (v === "") children.length = 0; }
  });
  return el;
}

function matchesSelector(el, selector) {
  if (!el || el.isFragment) return false;
  if (selector === "span") return el.tagName === "SPAN";
  if (selector === ".dw-key") return el.classList.contains("dw-key");
  if (selector === ".dw-key.is-pressed") return el.classList.contains("dw-key") && el.classList.contains("is-pressed");
  const keyMatch = selector.match(/^\[data-key="([^"]+)"\]$/);
  if (keyMatch) return el.getAttribute("data-key") === keyMatch[1];
  const actMatch = selector.match(/^\[data-action="([^"]+)"\]$/);
  if (actMatch) return el.getAttribute("data-action") === actMatch[1];
  return false;
}

function findAll(rootEl, selector) {
  const out = [];
  function walk(node) {
    for (const child of node.children || []) {
      if (matchesSelector(child, selector)) out.push(child);
      walk(child);
    }
  }
  walk(rootEl);
  return out;
}

function makeEnv(isMobile) {
  const docListeners = new Map();
  const winListeners = new Map();
  const mqListeners = [];
  const timers = new Map();
  let nextTimerId = 1;

  const doc = {
    activeElement: null,
    body: null,
    createElement: (tag) => makeElement(tag, doc),
    createDocumentFragment: () => ({
      isFragment: true,
      children: [],
      appendChild(child) { this.children.push(child); return child; }
    }),
    addEventListener: (type, fn) => {
      if (!docListeners.has(type)) docListeners.set(type, []);
      docListeners.get(type).push(fn);
    },
    dispatchEvent: (event) => {
      const ev = Object.assign({ defaultPrevented: false, preventDefault() { this.defaultPrevented = true; } }, event);
      (docListeners.get(ev.type) || []).forEach((fn) => fn(ev));
      return ev;
    }
  };
  doc.body = makeElement("body", doc);
  doc.activeElement = doc.body;

  const mq = {
    matches: Boolean(isMobile),
    addEventListener: (type, fn) => { if (type === "change") mqListeners.push(fn); }
  };

  const win = {
    innerHeight: 800,
    matchMedia: (q) => (q === "(pointer: coarse) and (hover: none)" ? mq : { matches: false, addEventListener: () => {} }),
    addEventListener: (type, fn) => {
      if (!winListeners.has(type)) winListeners.set(type, []);
      winListeners.get(type).push(fn);
    },
    setTimeout: (fn) => { const id = nextTimerId++; timers.set(id, fn); return id; },
    clearTimeout: (id) => timers.delete(id),
    setInterval: (fn) => { const id = nextTimerId++; timers.set(id, fn); return id; },
    clearInterval: (id) => timers.delete(id),
    requestAnimationFrame: (fn) => { fn(); return 0; },
    setMobile(next) {
      mq.matches = Boolean(next);
      mqListeners.forEach((fn) => fn({ matches: mq.matches }));
    }
  };

  const ctx = vm.createContext({ window: win, document: doc, console });
  vm.runInContext(widgetKbSource, ctx);
  return { window: win, document: doc, K: win.GlobasaWidgetKeyboard };
}

function makeStorage(initial = {}) {
  const store = { ...initial };
  const localStorage = {
    getItem: (k) => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); },
    removeItem: (k) => { delete store[k]; }
  };
  const win = { localStorage, addEventListener: () => {} };
  const ctx = vm.createContext({ window: win, localStorage, console });
  vm.runInContext(storageSource, ctx);
  return { storage: win.GlobasaStorage, store };
}

const baseEnv = makeEnv(false);
const K = baseEnv.K;

/* 1. Device detection */
check("coarse+none matches mobile", K.isMobileTouchDevice({
  matchMedia: (q) => ({ matches: q === "(pointer: coarse) and (hover: none)" })
}), true);
check("fine+hover is not mobile", K.isMobileTouchDevice({
  matchMedia: () => ({ matches: false })
}), false);
check("missing matchMedia returns false", K.isMobileTouchDevice({}), false);
check("null window returns false", K.isMobileTouchDevice(null), false);

/* 2. Globasa writing exercise classification */
check("fill exercise is Globasa text", K.isGlobasaTextExercise({ type: "fill", blanks: [{ answer: "mi" }] }), true);
check("translate en-gl is Globasa text", K.isGlobasaTextExercise({ type: "translate", direction: "en-gl" }), true);
check("translate gl-en is not Globasa text", K.isGlobasaTextExercise({ type: "translate", direction: "gl-en" }), false);
check("translate missing direction is not Globasa text", K.isGlobasaTextExercise({ type: "translate" }), false);
check("mcq is not Globasa text", K.isGlobasaTextExercise({ type: "mcq" }), false);
check("null exercise is not Globasa text", K.isGlobasaTextExercise(null), false);

/* 3. Layout coverage */
const keys = [];
const actions = [];
for (const row of K.LAYOUT) {
  for (const item of row.keys) {
    if (typeof item.key === "string") keys.push(item.key);
    if (typeof item.action === "string") actions.push(item.action);
  }
}
const alphabet = "abcdefghijklmnopqrstuvwxyz".split("");
for (const letter of alphabet) {
  totalChecks += 1;
  if (!keys.includes(letter)) {
    failed += 1;
    console.error(`LAYOUT missing letter: ${letter}`);
  }
}
check("LAYOUT has hyphen", keys.includes("-"), true);
check("LAYOUT has space", keys.includes(" "), true);
check("LAYOUT has backspace", actions.includes("backspace"), true);
check("LAYOUT has clear", actions.includes("clear"), true);

/* 4. Key editing behavior */
const editCases = [
  ["append to empty", ["", null, null, { key: "d" }], { value: "d", caret: 1 }],
  ["append to word", ["dost", null, null, { key: "e" }], { value: "doste", caret: 5 }],
  ["mid-word insert", ["dste", 1, 1, { key: "o" }], { value: "doste", caret: 2 }],
  ["replace selection", ["dostx", 4, 5, { key: "e" }], { value: "doste", caret: 5 }],
  ["reversed selection range", ["dostx", 5, 4, { key: "e" }], { value: "doste", caret: 5 }],
  ["append hyphen", ["ban", null, null, { key: "-" }], { value: "ban-", caret: 4 }],
  ["append space", ["bon", null, null, { key: " " }], { value: "bon ", caret: 4 }],
  ["backspace at end", ["doste", null, null, { action: "backspace" }], { value: "dost", caret: 4 }],
  ["backspace mid-word", ["dooste", 3, 3, { action: "backspace" }], { value: "doste", caret: 2 }],
  ["backspace selection", ["doxxste", 2, 4, { action: "backspace" }], { value: "doste", caret: 2 }],
  ["backspace at start", ["doste", 0, 0, { action: "backspace" }], { value: "doste", caret: 0 }],
  ["backspace empty", ["", null, null, { action: "backspace" }], { value: "", caret: 0 }],
  ["clear non-empty", ["doste", 2, 2, { action: "clear" }], { value: "", caret: 0 }],
  ["clear empty", ["", 0, 0, { action: "clear" }], { value: "", caret: 0 }],
  ["invalid caret falls back to end", ["bon", 99, 99, { key: "a" }], { value: "bona", caret: 4 }]
];
for (const [label, args, expected] of editCases) {
  check(label, K.applyKey(...args), expected);
}

/* 5. Storage persistence for settings.customKeyboard */
const s1 = makeStorage();
check("customKeyboard defaults to true", s1.storage.getCustomKeyboard(), true);
s1.storage.setCustomKeyboard(false);
check("customKeyboard persists false", s1.storage.getCustomKeyboard(), false);
const saved = JSON.parse(s1.store["globasa.progress.v1"]);
check("customKeyboard saved in settings", saved.settings.customKeyboard, false);
s1.storage.resetAppearance();
check("resetAppearance preserves customKeyboard", s1.storage.getCustomKeyboard(), false);
s1.storage.reset();
check("reset restores customKeyboard to true", s1.storage.getCustomKeyboard(), true);

const legacy = makeStorage({
  "globasa.progress.v1": JSON.stringify({ version: 1, concepts: {}, settings: { theme: "dark" } })
});
check("legacy state defaults customKeyboard to true", legacy.storage.getCustomKeyboard(), true);

/* 6. Dictionary widget attach() with isEnabled / setEnabled */
{
  const env = makeEnv(true);
  const { document, K: MK } = env;
  const panel = makeElement("aside", document);
  const input = makeElement("input", document);
  const host = makeElement("div", document);
  const toggleBtn = makeElement("button", document);
  const toggleLabel = makeElement("span", document);
  toggleBtn.appendChild(toggleLabel);
  let enabled = true;
  let lastQuery = null;

  const ctrl = MK.attach({
    panel,
    input,
    host,
    toggleBtn,
    isEnabled: () => enabled,
    onQueryChange: (q) => { lastQuery = q; }
  });

  ctrl.onOpen();
  check("widget mobile enabled: custom active", ctrl.isCustomActive(), true);
  check("widget mobile enabled: host visible", host.hidden, false);
  check("widget mobile enabled: toggle visible", toggleBtn.hidden, false);
  check("widget mobile enabled: inputmode none", input.getAttribute("inputmode"), "none");

  const keyB = host.querySelector('[data-key="b"]');
  host.dispatchEvent({ type: "pointerdown", target: keyB });
  check("widget key press updates input", input.value, "b");
  check("widget key press fires callback", lastQuery, "b");

  toggleBtn.dispatchEvent({ type: "click" });
  check("widget Device toggle switches to native", ctrl.isCustomActive(), false);
  check("widget Device toggle sets inputmode search", input.getAttribute("inputmode"), "search");
  check("widget Device toggle hides host", host.hidden, true);
  check("widget Device toggle label Compact", toggleLabel.textContent, "Compact");

  enabled = false;
  ctrl.setEnabled(false);
  check("widget disabled: toggle hidden", toggleBtn.hidden, true);
  check("widget disabled: host hidden", host.hidden, true);
  check("widget disabled: custom inactive", ctrl.isCustomActive(), false);

  enabled = true;
  ctrl.setEnabled(true);
  check("widget re-enabled: resets to custom", ctrl.isCustomActive(), true);
  check("widget re-enabled: host visible", host.hidden, false);
  check("widget re-enabled: toggle visible", toggleBtn.hidden, false);
  check("widget re-enabled: label Device", toggleLabel.textContent, "Device");
}

/* 7. Exercise keyboard attachExercise() mobile lifecycle */
{
  const env = makeEnv(true);
  const { document, K: MK } = env;
  const dock = makeElement("aside", document);
  const host = makeElement("div", document);
  const labelEl = makeElement("span", document);
  const nextBlankBtn = makeElement("button", document);
  const toggleBtn = makeElement("button", document);
  const toggleSpan = makeElement("span", document);
  toggleBtn.appendChild(toggleSpan);
  const hideBtn = makeElement("button", document);
  const inlineBtn = makeElement("button", document);
  const inlineSpan = makeElement("span", document);
  inlineBtn.appendChild(inlineSpan);

  const blank1 = makeElement("input", document);
  const blank2 = makeElement("input", document);
  let enabled = true;

  const ctrl = MK.attachExercise({
    dock,
    host,
    labelEl,
    nextBlankBtn,
    toggleBtn,
    hideBtn,
    isEnabled: () => enabled
  });

  ctrl.activate([blank1, blank2], inlineBtn);
  check("exercise mobile activate: dock visible", ctrl.isDockVisible(), true);
  check("exercise mobile activate: dock.hidden false", dock.hidden, false);
  check("exercise mobile activate: body has-exercise-kb", document.body.classList.contains("has-exercise-kb"), true);
  check("exercise mobile activate: inline toggle hidden while dock open", inlineBtn.hidden, true);
  check("exercise mobile activate: label multi-blank", labelEl.textContent, "Blank 1 of 2");
  check("exercise mobile activate: nextBlankBtn visible", nextBlankBtn.hidden, false);
  check("exercise mobile activate: blank1 inputmode none", blank1.getAttribute("inputmode"), "none");
  check("exercise mobile activate: blank1 is-kb-target", blank1.classList.contains("is-kb-target"), true);
  check("exercise mobile activate: blank2 not target", blank2.classList.contains("is-kb-target"), false);
  check("exercise mobile activate: --exercise-kb-h set", document.body.style.getPropertyValue("--exercise-kb-h"), "224px");

  const keyM = host.querySelector('[data-key="m"]');
  const keyI = host.querySelector('[data-key="i"]');
  host.dispatchEvent({ type: "pointerdown", target: keyM });
  host.dispatchEvent({ type: "pointerdown", target: keyI });
  check("exercise typing writes blank1", blank1.value, "mi");

  nextBlankBtn.dispatchEvent({ type: "click" });
  check("nextBlankBtn advances label", labelEl.textContent, "Blank 2 of 2");
  check("nextBlankBtn updates target to blank2", blank2.classList.contains("is-kb-target"), true);
  const keyN = host.querySelector('[data-key="n"]');
  host.dispatchEvent({ type: "pointerdown", target: keyN });
  check("exercise typing writes blank2", blank2.value, "n");
  check("blank1 untouched", blank1.value, "mi");

  /* Hide (collapse) keeps custom mode & shows inline Compact button */
  hideBtn.dispatchEvent({ type: "click" });
  check("hideBtn collapses dock", dock.hidden, true);
  check("hideBtn keeps custom active", ctrl.isCustomActive(), true);
  check("hideBtn shows inline toggle", inlineBtn.hidden, false);
  check("hideBtn sets aria-pressed false", inlineBtn.getAttribute("aria-pressed"), "false");
  check("hideBtn removes body class", document.body.classList.contains("has-exercise-kb"), false);

  /* Tapping an input reopens the dock */
  ctrl.selectInput(blank1, true);
  check("selectInput reopen shows dock", dock.hidden, false);
  check("selectInput targets blank1", labelEl.textContent, "Blank 1 of 2");
  check("selectInput hides inline toggle", inlineBtn.hidden, true);

  /* Switching to Device keyboard */
  toggleBtn.dispatchEvent({ type: "click" });
  check("Device toggle hides dock", dock.hidden, true);
  check("Device toggle disables custom active", ctrl.isCustomActive(), false);
  check("Device toggle removes blank1 inputmode", blank1.getAttribute("inputmode"), null);
  check("Device toggle removes blank2 inputmode", blank2.getAttribute("inputmode"), null);
  check("Device toggle shows inline Compact toggle", inlineBtn.hidden, false);
  check("Device toggle inline aria-pressed true", inlineBtn.getAttribute("aria-pressed"), "true");
  check("Device toggle focuses current input", document.activeElement === blank1, true);

  /* Switching back via inline Compact toggle */
  inlineBtn.dispatchEvent({ type: "click" });
  check("inline Compact reopens dock", dock.hidden, false);
  check("inline Compact restores inputmode none", blank1.getAttribute("inputmode"), "none");
  check("inline Compact hides inline toggle", inlineBtn.hidden, true);

  /* Suspension while dictionary widget or theme picker is open */
  ctrl.setSuspended(true);
  check("suspended hides dock", dock.hidden, true);
  check("suspended hides inline toggle", inlineBtn.hidden, true);
  ctrl.setSuspended(false);
  check("unsuspended restores dock", dock.hidden, false);

  /* Setting disabled */
  enabled = false;
  ctrl.setEnabled(false);
  check("setting off hides dock", dock.hidden, true);
  check("setting off hides inline toggle", inlineBtn.hidden, true);
  check("setting off removes inputmode", blank1.getAttribute("inputmode"), null);
  check("setting off clears body class", document.body.classList.contains("has-exercise-kb"), false);

  /* Re-enabling restores dock */
  enabled = true;
  ctrl.setEnabled(true);
  check("setting on restores dock", dock.hidden, false);
  check("setting on restores inputmode none", blank1.getAttribute("inputmode"), "none");

  /* Deactivate cleans up */
  ctrl.deactivate();
  check("deactivate hides dock", dock.hidden, true);
  check("deactivate removes inputmode", blank1.getAttribute("inputmode"), null);
  check("deactivate removes --exercise-kb-h", document.body.style.getPropertyValue("--exercise-kb-h"), "");
}

/* 8. Exercise keyboard stays inactive on desktop */
{
  const env = makeEnv(false);
  const { document, K: DK } = env;
  const dock = makeElement("aside", document);
  const host = makeElement("div", document);
  const inlineBtn = makeElement("button", document);
  const ta = makeElement("textarea", document);

  const ctrl = DK.attachExercise({
    dock,
    host,
    inlineToggleBtn: inlineBtn,
    isEnabled: () => true
  });
  ctrl.activate([ta], inlineBtn);
  check("desktop never opens dock", dock.hidden, true);
  check("desktop never activates custom", ctrl.isCustomActive(), false);
  check("desktop leaves inputmode unset", ta.getAttribute("inputmode"), null);
  check("desktop keeps inline toggle hidden", inlineBtn.hidden, true);
}

if (failed) {
  console.error(`\n${failed} widget keyboard test(s) failed.`);
  process.exit(1);
}
console.log(`Widget keyboard tests passed (${totalChecks} checks).`);
