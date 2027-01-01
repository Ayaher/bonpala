/* Verifies offline font presets, custom font sanitization, storage validation,
   CSS token parity, and the zero-external-font constraint. */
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
  for (const file of ["js/storage.js", "js/fonts.js"]) {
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

/* 1. Registry integrity */
const win = makeSandbox();
const Fonts = win.GlobasaFonts;
const Storage = win.GlobasaStorage;

check("fonts global exists", Boolean(Fonts && Array.isArray(Fonts.FONTS)));
check("14 font presets", Fonts.FONTS.length === 14, `got ${Fonts.FONTS.length}`);
check("DEFAULT_FONT registered", Boolean(Fonts.get(Fonts.DEFAULT_FONT)));
check("DEFAULT_FONT is Reading Sans", Fonts.get(Fonts.DEFAULT_FONT)?.name === "Reading Sans", `got ${Fonts.get(Fonts.DEFAULT_FONT)?.name}`);
check("editorial preset is Editorial Serif", Fonts.get("editorial")?.name === "Editorial Serif", `got ${Fonts.get("editorial")?.name}`);

const ids = new Set();
for (const font of Fonts.FONTS) {
  check(`unique id: ${font.id}`, !ids.has(font.id), "duplicate id");
  ids.add(font.id);
  check(`non-empty name: ${font.id}`, typeof font.name === "string" && font.name.trim().length > 0);
  check(`non-empty previewStack: ${font.id}`, typeof font.previewStack === "string" && font.previewStack.trim().length > 0);
}

check("isValid default", Fonts.isValid("default") === true);
check("isValid mono", Fonts.isValid("mono") === true);
check("isValid custom", Fonts.isValid("custom") === true);
check("isValid rejects unknown", Fonts.isValid("comic-sans-nope") === false);
check("isValid rejects empty", Fonts.isValid("") === false);

check(
  "sanitizeCustomName strips unsafe chars",
  Fonts.sanitizeCustomName('  "Fira; Code" {url}\\\\<script>\n\t  ') === "Fira Code urlscript",
  `got "${Fonts.sanitizeCustomName('  "Fira; Code" {url}\\\\<script>\n\t  ')}"`
);
check(
  "sanitizeCustomName trims and caps length at 64",
  Fonts.sanitizeCustomName("A".repeat(90)).length === 64
);

check("resolve preset mono", Fonts.resolve("mono", "").id === "mono");
check("resolve unknown falls back to default", Fonts.resolve("bogus", "").id === "default");
const customResolved = Fonts.resolve("custom", "Roboto Mono");
check("resolve custom valid", customResolved.id === "custom" && customResolved.customName === "Roboto Mono");
check("resolve custom sans quoted", customResolved.sans.startsWith('"Roboto Mono",'));
check("resolve custom serif quoted", customResolved.serif.startsWith('"Roboto Mono",'));
check("resolve custom unified sans/serif stack", customResolved.sans === customResolved.serif);
check("resolve custom empty falls back to default", Fonts.resolve("custom", "   ").id === "default");
check("resolve custom malicious-only falls back to default", Fonts.resolve("custom", "\";{}<>").id === "default");

/* 2. Storage round-trip and validation */
check("storage default font is default", Storage.getFont() === "default");
check("storage default customFont is empty", Storage.getCustomFont() === "");
for (const font of Fonts.FONTS) {
  Storage.setFont(font.id);
  check(`storage round-trip: ${font.id}`, Storage.getFont() === font.id, `got ${Storage.getFont()}`);
}
Storage.setFont("custom");
Storage.setCustomFont("OpenDyslexic");
check("storage round-trip custom font id", Storage.getFont() === "custom");
check("storage round-trip custom font name", Storage.getCustomFont() === "OpenDyslexic");
Storage.setCustomFont('JetBrains";{} Mono');
check("storage sanitizes customFont", Storage.getCustomFont() === "JetBrains Mono", `got ${Storage.getCustomFont()}`);
Storage.setFont("invalid-font");
check("storage rejects invalid font -> default", Storage.getFont() === "default", `got ${Storage.getFont()}`);

const legacyWin = makeSandbox({
  "globasa.progress.v1": JSON.stringify({
    version: 1,
    concepts: {},
    lastConcept: null,
    settings: { theme: "dark" }
  })
});
check("legacy state defaults font to default", legacyWin.GlobasaStorage.getFont() === "default");
check("legacy state defaults customFont to empty", legacyWin.GlobasaStorage.getCustomFont() === "");

const readingSansMigrationWin = makeSandbox({
  "globasa.progress.v1": JSON.stringify({
    version: 2,
    languages: { globasa: { concepts: {}, lastConcept: null } },
    settings: { font: "reading-sans" }
  })
});
check("legacy reading-sans migrates to default", readingSansMigrationWin.GlobasaStorage.getFont() === "default", `got ${readingSansMigrationWin.GlobasaStorage.getFont()}`);

/* 3. CSS parity & single-font consistency */
const css = fs.readFileSync("css/styles.css", "utf8");
const rootTokens = parseTokenBlock(css, /(?:^|\n):root\s*\{([^}]*)\}/);
check(":root defines --sans", Boolean(rootTokens && rootTokens["--sans"]));
check(":root defines --serif", Boolean(rootTokens && rootTokens["--serif"]));
check(":root defines --mono", Boolean(rootTokens && rootTokens["--mono"]));
check(":root uses unified --sans/--serif", Boolean(rootTokens && rootTokens["--sans"] === rootTokens["--serif"]));
check(":root matches default previewStack", Boolean(rootTokens && rootTokens["--sans"] === Fonts.get("default").previewStack));

for (const font of Fonts.FONTS) {
  if (font.id === "default") continue;
  const tokens = parseTokenBlock(css, new RegExp(`\\[data-font="${font.id}"\\]\\s*\\{([^}]*)\\}`));
  check(`CSS block exists: ${font.id}`, Boolean(tokens));
  if (!tokens) continue;
  check(`CSS --sans in ${font.id}`, Boolean(tokens["--sans"]), "missing");
  check(`CSS --serif in ${font.id}`, Boolean(tokens["--serif"]), "missing");
  check(`CSS unified --sans/--serif in ${font.id}`, tokens["--sans"] === tokens["--serif"]);
  check(`CSS --sans matches previewStack in ${font.id}`, tokens["--sans"] === font.previewStack);
}

/* 4. Offline / zero external font guard */
const html = fs.readFileSync("index.html", "utf8");
const forbidden = [
  ["fonts.googleapis.com in index.html", html.includes("fonts.googleapis.com")],
  ["fonts.gstatic.com in index.html", html.includes("fonts.gstatic.com")],
  ["fonts.googleapis.com in styles.css", css.includes("fonts.googleapis.com")],
  ["fonts.gstatic.com in styles.css", css.includes("fonts.gstatic.com")],
  ["@font-face remote url in styles.css", /@font-face\s*\{[^}]*https?:\/\//i.test(css)]
];
for (const [label, found] of forbidden) {
  check(`no ${label}`, !found);
}

if (failures.length) {
  console.error(`FAIL (${failures.length} failure${failures.length === 1 ? "" : "s"}, ${passed} passed):`);
  for (const failure of failures) console.error("  - " + failure);
  process.exit(1);
}
console.log(`PASS (${passed} checks across ${Fonts.FONTS.length} font presets)`);
