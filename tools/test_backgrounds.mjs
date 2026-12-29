/* Verifies the offline background pattern registry, storage validation,
   CSS mask/token parity, print hiding, and zero remote image URLs. */
import fs from "node:fs";
import vm from "node:vm";

let passed = 0;
const failures = [];

function check(name, condition, detail) {
  if (condition) {
    passed++;
  } else {
    failures.push(detail ? `${name}: ${detail}` : name);
  }
}

function makeSandbox(seed = {}) {
  const store = { ...seed };
  const localStorage = {
    getItem: (key) => (key in store ? store[key] : null),
    setItem: (key, value) => { store[key] = String(value); },
    removeItem: (key) => { delete store[key]; }
  };
  const sandbox = { window: { localStorage }, localStorage, console };
  const context = vm.createContext(sandbox);
  for (const file of ["js/storage.js", "js/backgrounds.js"]) {
    vm.runInContext(fs.readFileSync(file, "utf8"), context, { filename: file });
  }
  return sandbox.window;
}

function parseTokenBlock(css, selectorPattern) {
  const match = css.match(selectorPattern);
  if (!match) return null;
  const vars = {};
  const body = match[1];
  const varRe = /(--[a-z-]+)\s*:\s*([^;]+);/g;
  let m;
  while ((m = varRe.exec(body)) !== null) {
    vars[m[1]] = m[2].trim();
  }
  return vars;
}

function extractMediaPrintBlocks(source) {
  const blocks = [];
  const marker = /@media print\s*\{/g;
  let match;
  while ((match = marker.exec(source)) !== null) {
    let depth = 1;
    let i = match.index + match[0].length;
    while (i < source.length && depth > 0) {
      if (source[i] === "{") depth++;
      else if (source[i] === "}") depth--;
      i++;
    }
    blocks.push(source.slice(match.index + match[0].length, i - 1));
  }
  return blocks;
}

/* 1. Registry integrity */
const win = makeSandbox();
const Backgrounds = win.GlobasaBackgrounds;
const Storage = win.GlobasaStorage;

check("backgrounds global exists", Boolean(Backgrounds && Array.isArray(Backgrounds.BACKGROUNDS)));
check("9 background presets", Backgrounds.BACKGROUNDS.length === 9, `got ${Backgrounds.BACKGROUNDS.length}`);
check("DEFAULT_BACKGROUND is empty", Backgrounds.DEFAULT_BACKGROUND === "empty");

const ids = new Set();
for (const bg of Backgrounds.BACKGROUNDS) {
  check(`unique id: ${bg.id}`, !ids.has(bg.id), "duplicate id");
  ids.add(bg.id);
  check(`non-empty name: ${bg.id}`, typeof bg.name === "string" && bg.name.trim().length > 0);
}
check(
  "contains all 9 expected ids",
  ["empty", "squares", "hexagons", "hideout", "anchors-away", "brick-wall", "overlapping-circles", "plus", "leaf"].every((id) => ids.has(id))
);
check("isValid empty", Backgrounds.isValid("empty") === true);
check("isValid squares", Backgrounds.isValid("squares") === true);
check("isValid hexagons", Backgrounds.isValid("hexagons") === true);
check("isValid rejects unknown", Backgrounds.isValid("stripes") === false);
check("resolve unknown -> empty", Backgrounds.resolve("stripes").id === "empty");

/* 2. Storage round-trip and validation */
check("storage default background is empty", Storage.getBackground() === "empty");
for (const bg of Backgrounds.BACKGROUNDS) {
  Storage.setBackground(bg.id);
  check(`storage round-trip: ${bg.id}`, Storage.getBackground() === bg.id, `got ${Storage.getBackground()}`);
}
Storage.setBackground("invalid-bg");
check("storage rejects invalid background -> empty", Storage.getBackground() === "empty", `got ${Storage.getBackground()}`);

const legacyWin = makeSandbox({
  "globasa.progress.v1": JSON.stringify({
    version: 1,
    concepts: {},
    lastConcept: null,
    settings: { theme: "dark" }
  })
});
check("legacy state defaults background to empty", legacyWin.GlobasaStorage.getBackground() === "empty");

/* 2b. resetAppearance resets only appearance settings */
const resetWin = makeSandbox({
  "globasa.progress.v1": JSON.stringify({
    version: 1,
    concepts: { "syn-svo": { bestScore: 9, lastScore: 9, runs: 1, answers: {} } },
    lastConcept: "syn-svo",
    settings: { theme: "nord", font: "custom", customFont: "Fira Code", background: "hexagons", wordLookup: false }
  })
});
resetWin.GlobasaStorage.resetAppearance();
check("resetAppearance resets theme -> auto", resetWin.GlobasaStorage.getTheme() === "auto");
check("resetAppearance resets font -> default", resetWin.GlobasaStorage.getFont() === "default");
check("resetAppearance clears customFont", resetWin.GlobasaStorage.getCustomFont() === "");
check("resetAppearance resets background -> empty", resetWin.GlobasaStorage.getBackground() === "empty");
check("resetAppearance preserves wordLookup", resetWin.GlobasaStorage.getWordLookup() === false);
check("resetAppearance preserves lesson progress", resetWin.GlobasaStorage.getConcept("syn-svo").bestScore === 9);
check("resetAppearance preserves lastConcept", resetWin.GlobasaStorage.getState().lastConcept === "syn-svo");

/* 3. CSS parity & offline guard */
const css = fs.readFileSync("css/styles.css", "utf8");
const rootTokens = parseTokenBlock(css, /(?:^|\n):root\s*\{([^}]*)\}/);
for (const token of ["--bg-pattern-mask", "--bg-pattern-size", "--bg-pattern-color", "--bg-pattern-opacity"]) {
  check(`:root defines ${token}`, Boolean(rootTokens && rootTokens[token]), "missing");
}

const darkTokens = parseTokenBlock(css, /\[data-color-scheme="dark"\]\s*\{([^}]*)\}/);
check("[data-color-scheme=\"dark\"] defines --bg-pattern-opacity", Boolean(darkTokens && darkTokens["--bg-pattern-opacity"]));

for (const bg of Backgrounds.BACKGROUNDS) {
  if (bg.id === "empty") continue;
  const tokens = parseTokenBlock(css, new RegExp(`\\[data-bg="${bg.id}"\\]\\s*\\{([^}]*)\\}`));
  check(`CSS block exists: ${bg.id}`, Boolean(tokens));
  if (!tokens) continue;
  const mask = tokens["--bg-pattern-mask"] || "";
  check(`CSS --bg-pattern-mask uses data:image/svg+xml in ${bg.id}`, mask.includes("data:image/svg+xml"), mask.slice(0, 60));
  check(`CSS --bg-pattern-size defined in ${bg.id}`, Boolean(tokens["--bg-pattern-size"]));
}

const maskDeclarations = css.match(/--bg-pattern-mask\s*:\s*[^;]+;/g) || [];
for (const decl of maskDeclarations) {
  check("no external http(s) URL in --bg-pattern-mask", !/https?:\/\/(?!www\.w3\.org\/2000\/svg)/i.test(decl), decl.slice(0, 80));
}

check("body::after applies mask-image: var(--bg-pattern-mask)", /body::after\s*\{[^}]*mask-image:\s*var\(--bg-pattern-mask\)/.test(css));

const printBody = extractMediaPrintBlocks(css).join("\n");
check("@media print hides body::after", printBody.includes("body::after"));

if (failures.length) {
  console.error(`FAIL (${failures.length} failure${failures.length === 1 ? "" : "s"}, ${passed} passed):`);
  for (const failure of failures) console.error("  - " + failure);
  process.exit(1);
}
console.log(`PASS (${passed} checks across ${Backgrounds.BACKGROUNDS.length} backgrounds)`);
