#!/usr/bin/env node
/* Focused tests for the mobile dictionary widget custom keyboard helpers. */

import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(root, "js/widget-keyboard.js"), "utf8"), sandbox);
const K = sandbox.window.GlobasaWidgetKeyboard;

let failed = 0;

function check(label, actual, expected) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) {
    failed += 1;
    console.error(`${label}: got ${a}; expected ${e}`);
  }
}

/* 1. Device detection */
check("coarse+none matches mobile", K.isMobileTouchDevice({
  matchMedia: (q) => ({ matches: q === "(pointer: coarse) and (hover: none)" })
}), true);
check("fine+hover is not mobile", K.isMobileTouchDevice({
  matchMedia: () => ({ matches: false })
}), false);
check("missing matchMedia returns false", K.isMobileTouchDevice({}), false);
check("null window returns false", K.isMobileTouchDevice(null), false);

/* 2. Layout coverage */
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
  if (!keys.includes(letter)) {
    failed += 1;
    console.error(`LAYOUT missing letter: ${letter}`);
  }
}
check("LAYOUT has hyphen", keys.includes("-"), true);
check("LAYOUT has space", keys.includes(" "), true);
check("LAYOUT has backspace", actions.includes("backspace"), true);
check("LAYOUT has clear", actions.includes("clear"), true);

/* 3. Key editing behavior */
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

if (failed) {
  console.error(`\n${failed} widget keyboard test(s) failed.`);
  process.exit(1);
}
console.log(`Widget keyboard tests passed (${4 + alphabet.length + 4 + editCases.length} checks).`);
