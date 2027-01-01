/* Verifies font presets, Google Fonts on-demand URLs & DOM loader,
   custom font sanitization, storage validation/migration, and CSS token parity. */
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

function makeFakeDocument() {
  const headChildren = [];
  function matches(el, selector) {
    if (!el || el.tagName !== "LINK") return false;
    if (selector === "link[data-font-sheet]") {
      return el.attrs["data-font-sheet"] !== undefined;
    }
    const attrMatch = selector.match(/^link\[([a-z-]+)="([^"]+)"\]$/);
    if (attrMatch) {
      return el.attrs[attrMatch[1]] === attrMatch[2];
    }
    return false;
  }
  const head = {
    children: headChildren,
    appendChild(el) {
      headChildren.push(el);
      return el;
    },
    insertBefore(el, ref) {
      const idx = headChildren.indexOf(ref);
      if (idx === -1) headChildren.push(el);
      else headChildren.splice(idx, 0, el);
      return el;
    },
    querySelector(selector) {
      return headChildren.find((el) => matches(el, selector)) || null;
    }
  };
  return {
    head,
    createElement(tag) {
      return {
        tagName: String(tag).toUpperCase(),
        rel: "",
        href: "",
        attrs: {},
        setAttribute(k, v) { this.attrs[k] = String(v); },
        getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
      };
    }
  };
}

function makeSandbox(seed = {}, options = {}) {
  const store = { ...seed };
  const localStorage = {
    getItem: (key) => (key in store ? store[key] : null),
    setItem: (key, value) => { store[key] = String(value); },
    removeItem: (key) => { delete store[key]; }
  };
  const sandbox = { window: { localStorage }, localStorage, console };
  if (options.withDocument) {
    sandbox.document = makeFakeDocument();
    sandbox.window.document = sandbox.document;
  }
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

/* 1. Registry integrity & Google Fonts specs */
const win = makeSandbox({}, { withDocument: true });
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
  check(`non-empty googleSpec: ${font.id}`, typeof font.googleSpec === "string" && font.googleSpec.trim().length > 0);
  check(`googleSpec includes native italic: ${font.id}`, font.googleSpec.includes(":ital,"), font.googleSpec);
  check(`non-empty previewSpec: ${font.id}`, typeof font.previewSpec === "string" && font.previewSpec.trim().length > 0);
  check(`previewSpec avoids variable axis ranges: ${font.id}`, !font.previewSpec.includes(".."), font.previewSpec);
  check(`previewSpec uses uniform weight 600: ${font.id}`, font.previewSpec.endsWith("600"), font.previewSpec);

  const primaryGoogleFamily = font.googleSpec.split(":")[0].replace(/\+/g, " ");
  const expectedPrefix = `"${primaryGoogleFamily}",`;
  check(
    `previewStack starts with Google family: ${font.id}`,
    font.previewStack.startsWith(expectedPrefix),
    `expected prefix ${expectedPrefix}, got ${font.previewStack}`
  );

  const url = Fonts.stylesheetUrl(font.id);
  check(
    `stylesheetUrl valid: ${font.id}`,
    url === `https://fonts.googleapis.com/css2?family=${font.googleSpec}&display=swap`,
    `got ${url}`
  );
}

check("stylesheetUrl empty for custom", Fonts.stylesheetUrl("custom") === "");
check("stylesheetUrl empty for unknown", Fonts.stylesheetUrl("nope") === "");

const previewUrl = Fonts.previewStylesheetUrl();
check("previewStylesheetUrl starts with Google Fonts CSS2", previewUrl.startsWith("https://fonts.googleapis.com/css2?"));
check("previewStylesheetUrl includes display=swap", previewUrl.endsWith("&display=swap"));
check("previewStylesheetUrl includes text= subset", previewUrl.includes("&text="));
for (const font of Fonts.FONTS) {
  check(`previewStylesheetUrl includes ${font.id}`, previewUrl.includes(`family=${font.previewSpec}`));
}

/* 2. On-demand DOM loader & cascade order */
check("loadFont default returns true", Fonts.loadFont("default") === true);
check("loadFont default is idempotent", Fonts.loadFont("default") === true && win.document.head.children.length === 1);
check("loadPreviews injects before full-font sheet", Fonts.loadPreviews() === true && win.document.head.children.length === 2);
check(
  "preview sheet precedes full-font sheet in head",
  win.document.head.children[0].getAttribute("data-font-previews") === "true" &&
    win.document.head.children[1].getAttribute("data-font-sheet") === "default"
);
check("loadPreviews is idempotent", Fonts.loadPreviews() === true && win.document.head.children.length === 2);
check("loadFont mono appends after preview sheet", Fonts.loadFont("mono") === true && win.document.head.children.length === 3);
check(
  "mono sheet appended at end",
  win.document.head.children[2].getAttribute("data-font-sheet") === "mono" &&
    win.document.head.children[2].href === Fonts.stylesheetUrl("mono")
);
check("loadFont custom is no-op", Fonts.loadFont("custom") === false && win.document.head.children.length === 3);

/* 3. Validation, sanitization, and resolution */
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

/* 4. Storage round-trip and validation */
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

/* 5. CSS parity & single-font consistency */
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

const interBlock = css.match(/\[data-font="sans"\]\s*\{([^}]*)\}/);
check('Inter enables cv05 lowercase-l tail', Boolean(interBlock && /font-feature-settings\s*:\s*"cv05"\s+1\s*;/.test(interBlock[1])));
const monoBlock = css.match(/\[data-font="mono"\]\s*\{([^}]*)\}/);
check('JetBrains Mono disables code ligatures', Boolean(monoBlock && /font-variant-ligatures\s*:\s*none\s*;/.test(monoBlock[1])));

/* 6. HTML preconnect & lazy-loading hygiene */
const html = fs.readFileSync("index.html", "utf8");
check("index.html preconnects fonts.googleapis.com", html.includes('rel="preconnect" href="https://fonts.googleapis.com"'));
check("index.html preconnects fonts.gstatic.com", html.includes('rel="preconnect" href="https://fonts.gstatic.com" crossorigin'));
check("index.html does not eagerly load Google Fonts CSS", !html.includes("fonts.googleapis.com/css"));
check("styles.css does not @import Google Fonts", !css.includes("fonts.googleapis.com"));
check("styles.css has no remote @font-face", !/@font-face\s*\{[^}]*https?:\/\//i.test(css));

if (failures.length) {
  console.error(`FAIL (${failures.length} failure${failures.length === 1 ? "" : "s"}, ${passed} passed):`);
  for (const failure of failures) console.error("  - " + failure);
  process.exit(1);
}
console.log(`PASS (${passed} checks across ${Fonts.FONTS.length} font presets)`);
