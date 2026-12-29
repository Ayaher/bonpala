/* Tests the reusable confirmation dialog helper (js/dialog.js):
   keyword matching, markup rendering/escaping for info & danger tones,
   and interactive open/cancel/keyword-gated confirm lifecycle. */
import fs from "node:fs";
import vm from "node:vm";

let passed = 0;
const failures = [];

function check(name, condition, detail) {
  if (condition) passed++;
  else failures.push(detail ? `${name}: ${detail}` : name);
}

function makeEl(attrs = {}) {
  const listeners = {};
  const classSet = new Set();
  const el = {
    hidden: false,
    disabled: false,
    value: "",
    innerHTML: "",
    id: attrs.id || "",
    className: attrs.className || "",
    dataset: {},
    attrs: { ...attrs },
    focused: false,
    classList: {
      add: (c) => classSet.add(c),
      remove: (c) => classSet.delete(c),
      contains: (c) => classSet.has(c)
    },
    getAttribute: (k) => (k in el.attrs ? el.attrs[k] : null),
    addEventListener: (type, fn) => {
      listeners[type] = listeners[type] || [];
      listeners[type].push(fn);
    },
    emit: (type, event = {}) => {
      const ev = {
        target: el,
        preventDefault: () => { ev.defaultPrevented = true; },
        stopPropagation: () => { ev.stopped = true; },
        ...event
      };
      for (const fn of listeners[type] || []) fn(ev);
      return ev;
    },
    focus: () => {
      el.focused = true;
      mockDoc.activeElement = el;
    },
    closest: (sel) => {
      if (sel === "[data-dialog-action]" && el.attrs["data-dialog-action"]) return el;
      return null;
    }
  };
  return el;
}

const mockDoc = {
  activeElement: null,
  body: makeEl(),
  contains: () => true
};

const sandbox = {
  window: {},
  document: mockDoc,
  console
};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync("js/dialog.js", "utf8"), sandbox, { filename: "js/dialog.js" });

const Dialog = sandbox.window.GlobasaDialog;
check("GlobasaDialog global exists", Boolean(Dialog));

/* 1. matchesKeyword */
check("matchesKeyword empty required -> true", Dialog.matchesKeyword("anything", "") === true);
check("matchesKeyword exact match", Dialog.matchesKeyword("globasa", "globasa") === true);
check("matchesKeyword trims and ignores case", Dialog.matchesKeyword("  Globasa  ", "globasa") === true);
check("matchesKeyword rejects partial", Dialog.matchesKeyword("globa", "globasa") === false);
check("matchesKeyword rejects blank", Dialog.matchesKeyword("", "globasa") === false);

/* 2. renderMarkup */
const infoHtml = Dialog.renderMarkup({
  tone: "info",
  title: "Sign out?",
  message: "Progress stays on this device.",
  confirmLabel: "Sign out",
  cancelLabel: "Keep studying"
});
check("info markup has primary confirm button", infoHtml.includes('class="primary"'));
check("info markup has no keyword input", !infoHtml.includes("confirm-keyword-input"));
check("info markup button is enabled", !infoHtml.includes('id="confirm-dialog-submit" type="button" data-dialog-action="confirm" disabled'));
check("info markup uses SVG close icon", infoHtml.includes("confirm-dialog-close") && infoHtml.includes("<svg"));

const dangerHtml = Dialog.renderMarkup({
  tone: "danger",
  title: "Reset <script>alert(1)</script>?",
  message: "Cannot be undone & permanent.",
  requireText: "globasa",
  confirmLabel: "Reset all progress"
});
check("danger markup escapes title HTML", !dangerHtml.includes("<script>") && dangerHtml.includes("&lt;script&gt;"));
check("danger markup escapes message", dangerHtml.includes("&amp;"));
check("danger markup uses danger button class", dangerHtml.includes("confirm-btn-danger"));
check("danger markup includes keyword input", dangerHtml.includes('id="confirm-keyword-input"'));
check("danger markup disables submit initially", dangerHtml.includes('data-dialog-action="confirm" disabled>'));

/* 3. attach() lifecycle */
const backdrop = makeEl({ id: "confirm-backdrop" });
backdrop.hidden = true;
const dialogEl = makeEl({ id: "confirm-dialog" });

let inputEl = null;
let submitEl = null;
let cancelEl = null;

dialogEl.querySelector = (sel) => {
  if (sel === "#confirm-keyword-input") return inputEl;
  if (sel === "#confirm-dialog-submit") return submitEl;
  if (sel === '.confirm-dialog-actions [data-dialog-action="cancel"]') return cancelEl;
  return null;
};
dialogEl.querySelectorAll = () => [inputEl, cancelEl, submitEl].filter(Boolean);

const api = Dialog.attach({ backdrop, dialog: dialogEl });
check("dialog starts closed", api.isOpen() === false);

/* 3a. Info dialog cancelled via backdrop click */
let cancelled = 0;
let confirmed = 0;
inputEl = null;
cancelEl = makeEl({ "data-dialog-action": "cancel" });
submitEl = makeEl({ "data-dialog-action": "confirm" });
api.confirm({
  tone: "info",
  title: "Sign out?",
  message: "Sure?",
  onCancel: () => { cancelled++; },
  onConfirm: () => { confirmed++; }
});
check("info dialog opens", api.isOpen() === true && backdrop.hidden === false);
check("info dialog sets tone class", dialogEl.className === "confirm-dialog confirm-dialog--info");
const bdEv = backdrop.emit("click", { target: backdrop });
check("backdrop click stops propagation", bdEv.stopped === true);
check("backdrop click cancels and closes", api.isOpen() === false && cancelled === 1 && confirmed === 0);

/* 3b. Danger dialog gated by typing "globasa" */
let resetRan = 0;
inputEl = makeEl({ id: "confirm-keyword-input" });
cancelEl = makeEl({ "data-dialog-action": "cancel" });
submitEl = makeEl({ "data-dialog-action": "confirm" });
submitEl.disabled = true;

api.confirm({
  tone: "danger",
  title: "Reset all progress?",
  message: "This cannot be undone.",
  requireText: "globasa",
  onConfirm: () => { resetRan++; }
});
check("danger dialog opens with danger class", dialogEl.className === "confirm-dialog confirm-dialog--danger");
check("danger dialog focuses keyword input", inputEl.focused === true);

/* Try confirming while disabled */
dialogEl.emit("click", { target: submitEl });
check("confirm ignored while disabled", api.isOpen() === true && resetRan === 0);

/* Type wrong word */
inputEl.value = "globa";
dialogEl.emit("input", { target: inputEl });
check("partial word keeps submit disabled", submitEl.disabled === true);

/* Type exact word (with whitespace/case) */
inputEl.value = " Globasa ";
dialogEl.emit("input", { target: inputEl });
check("matching keyword enables submit", submitEl.disabled === false);

/* Confirm now succeeds */
dialogEl.emit("click", { target: submitEl });
check("confirm invokes onConfirm and closes", api.isOpen() === false && backdrop.hidden === true && resetRan === 1);

if (failures.length) {
  console.error(`FAIL (${failures.length} failure${failures.length === 1 ? "" : "s"}, ${passed} passed):`);
  for (const failure of failures) console.error("  - " + failure);
  process.exit(1);
}
console.log(`PASS (${passed} checks)`);
