/* Verifies the multi-theme registry, storage validation, CSS token parity,
   preview swatch sync, WCAG AA contrast, and polarity-selector hygiene. */
import fs from "node:fs";
import vm from "node:vm";

const REQUIRED_TOKENS = [
  "--bg",
  "--bg-elevated",
  "--card",
  "--ink",
  "--muted",
  "--line",
  "--line-strong",
  "--accent",
  "--accent-strong",
  "--accent-soft",
  "--on-accent",
  "--gold",
  "--gold-soft",
  "--danger",
  "--danger-soft",
  "--success",
  "--success-soft",
  "--indigo",
  "--indigo-soft",
  "--rose",
  "--shadow",
  "--shadow-lg"
];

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
  for (const file of ["js/storage.js", "js/themes.js"]) {
    vm.runInContext(fs.readFileSync(file, "utf8"), context, { filename: file });
  }
  return sandbox.window;
}

function isHexColor(value) {
  return typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value);
}

function luminance(hex) {
  const channels = hex.slice(1).match(/../g).map((pair) => {
    const v = parseInt(pair, 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrastRatio(a, b) {
  const l1 = luminance(a);
  const l2 = luminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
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

function resolveVar(vars, name) {
  let value = vars[name];
  const ref = /^var\((--[a-z-]+)\)$/.exec(value || "");
  if (ref) value = vars[ref[1]];
  return value;
}

/* 1. Registry integrity */
const win = makeSandbox();
const Themes = win.GlobasaThemes;
const Storage = win.GlobasaStorage;

check("themes global exists", Boolean(Themes && Array.isArray(Themes.THEMES)));
check("12 total themes", Themes.THEMES.length === 12, `got ${Themes.THEMES.length}`);
check("6 light themes", Themes.listByScheme("light").length === 6, `got ${Themes.listByScheme("light").length}`);
check("6 dark themes", Themes.listByScheme("dark").length === 6, `got ${Themes.listByScheme("dark").length}`);

const ids = new Set();
for (const theme of Themes.THEMES) {
  check(`unique id: ${theme.id}`, !ids.has(theme.id), "duplicate id");
  ids.add(theme.id);
  check(`valid scheme: ${theme.id}`, theme.scheme === "light" || theme.scheme === "dark", theme.scheme);
  check(`non-empty name: ${theme.id}`, typeof theme.name === "string" && theme.name.trim().length > 0);
  check(`valid metaColor: ${theme.id}`, isHexColor(theme.metaColor), theme.metaColor);
  for (const key of ["bg", "surface", "ink", "line", "accent", "secondary"]) {
    check(`valid preview.${key}: ${theme.id}`, isHexColor(theme.preview && theme.preview[key]), theme.preview && theme.preview[key]);
  }
}

check("DEFAULT_LIGHT registered", Boolean(Themes.get(Themes.DEFAULT_LIGHT)));
check("DEFAULT_DARK registered", Boolean(Themes.get(Themes.DEFAULT_DARK)));
check("isValid auto", Themes.isValid("auto") === true);
check("isValid nord", Themes.isValid("nord") === true);
check("isValid rejects unknown", Themes.isValid("not-a-theme") === false);
check("isValid rejects empty", Themes.isValid("") === false);

check("resolve auto light", Themes.resolve("auto", false).id === "light");
check("resolve auto dark", Themes.resolve("auto", true).id === "dark");
check("resolve explicit overrides system", Themes.resolve("nord", false).id === "nord");
check("resolve light explicit overrides dark system", Themes.resolve("matcha", true).id === "matcha");
check("resolve unknown falls back to light", Themes.resolve("bogus", false).id === "light");
check("resolve unknown falls back to dark", Themes.resolve("bogus", true).id === "dark");

/* 2. Storage round-trip and validation */
check("storage default theme is auto", Storage.getTheme() === "auto");
for (const value of ["auto", "light", "dark", "paper", "rose-dawn", "solarized-light", "matcha", "gruvbox-light", "nord", "gruvbox", "catppuccin", "midnight", "bouquet"]) {
  Storage.setTheme(value);
  check(`storage round-trip: ${value}`, Storage.getTheme() === value, `got ${Storage.getTheme()}`);
}
Storage.setTheme("invalid-theme-id");
check("storage rejects invalid theme -> auto", Storage.getTheme() === "auto", `got ${Storage.getTheme()}`);

/* 3. CSS token parity, preview sync & WCAG contrast */
const css = fs.readFileSync("css/styles.css", "utf8");
const rootTokens = parseTokenBlock(css, /(?:^|\n):root\s*\{([^}]*)\}/);
check(":root block found", Boolean(rootTokens));

for (const theme of Themes.THEMES) {
  const tokens = theme.id === "light"
    ? rootTokens
    : parseTokenBlock(css, new RegExp(`\\[data-theme="${theme.id}"\\]\\s*\\{([^}]*)\\}`));
  check(`CSS block exists: ${theme.id}`, Boolean(tokens));
  if (!tokens) continue;

  for (const token of REQUIRED_TOKENS) {
    check(`CSS token ${token} in ${theme.id}`, Boolean(tokens[token]), "missing");
  }

  const bg = resolveVar(tokens, "--bg");
  const card = resolveVar(tokens, "--card");
  const ink = resolveVar(tokens, "--ink");
  const muted = resolveVar(tokens, "--muted");
  const accent = resolveVar(tokens, "--accent");
  const accentStrong = resolveVar(tokens, "--accent-strong");
  const accentSoft = resolveVar(tokens, "--accent-soft");
  const onAccent = resolveVar(tokens, "--on-accent");
  const gold = resolveVar(tokens, "--gold");
  const danger = resolveVar(tokens, "--danger");
  const success = resolveVar(tokens, "--success");
  const indigo = resolveVar(tokens, "--indigo");

  check(`metaColor sync: ${theme.id}`, theme.metaColor.toLowerCase() === (bg || "").toLowerCase(), `${theme.metaColor} vs ${bg}`);
  check(`preview.bg sync: ${theme.id}`, theme.preview.bg.toLowerCase() === (bg || "").toLowerCase(), `${theme.preview.bg} vs ${bg}`);
  check(`preview.surface sync: ${theme.id}`, theme.preview.surface.toLowerCase() === (card || "").toLowerCase(), `${theme.preview.surface} vs ${card}`);
  check(`preview.ink sync: ${theme.id}`, theme.preview.ink.toLowerCase() === (ink || "").toLowerCase(), `${theme.preview.ink} vs ${ink}`);
  check(`preview.accent sync: ${theme.id}`, theme.preview.accent.toLowerCase() === (accent || "").toLowerCase(), `${theme.preview.accent} vs ${accent}`);
  check(`preview.secondary sync: ${theme.id}`, theme.preview.secondary.toLowerCase() === (gold || "").toLowerCase(), `${theme.preview.secondary} vs ${gold}`);

  const pairs = [
    ["ink vs bg", ink, bg, 7.0],
    ["ink vs card", ink, card, 7.0],
    ["muted vs bg", muted, bg, 4.5],
    ["muted vs card", muted, card, 4.5],
    ["accent vs card", accent, card, 4.5],
    ["on-accent vs accent", onAccent, accent, 4.5],
    ["accent-strong vs accent-soft", accentStrong, accentSoft, 4.5],
    ["danger vs card", danger, card, 4.5],
    ["success vs card", success, card, 4.5],
    ["indigo vs card", indigo, card, 4.5],
    ["gold vs card", gold, card, 3.5]
  ];
  for (const [label, fg, bgCol, min] of pairs) {
    if (!isHexColor(fg) || !isHexColor(bgCol)) {
      check(`WCAG ${theme.id} ${label}`, false, `non-hex color (${fg} vs ${bgCol})`);
      continue;
    }
    const ratio = contrastRatio(fg, bgCol);
    check(`WCAG ${theme.id} ${label}`, ratio >= min, `${ratio.toFixed(2)}:1 < ${min}:1`);
  }
}

/* 4. CSS polarity hygiene */
const darkThemeSelectors = [];
for (const line of css.split(/\r?\n/)) {
  const trimmed = line.trim();
  if (trimmed.startsWith("/*") || trimmed.startsWith("*")) continue;
  if (trimmed.includes('[data-theme="dark"]') && !/^\[data-theme="dark"\]\s*\{/.test(trimmed)) {
    darkThemeSelectors.push(trimmed);
  }
}
check(
  "no structural [data-theme=\"dark\"] selectors remain",
  darkThemeSelectors.length === 0,
  darkThemeSelectors.join(" | ")
);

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

const printBody = extractMediaPrintBlocks(css).join("\n");
check("@media print block found", printBody.length > 0);
if (printBody.length > 0) {
  check("@media print resets :root, [data-theme]", /:root\s*,\s*\[data-theme\]/.test(printBody));
  check("@media print hides .theme-picker", printBody.includes(".theme-picker"));
}

if (failures.length) {
  console.error(`FAIL (${failures.length} failure${failures.length === 1 ? "" : "s"}, ${passed} passed):`);
  for (const failure of failures) console.error("  - " + failure);
  process.exit(1);
}
console.log(`PASS (${passed} checks across ${Themes.THEMES.length} themes)`);
