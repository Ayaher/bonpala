/* Font registry: single source of truth for typography presets, Google Fonts
 * on-demand loading, validation, and resolution.
 *
 * Each preset loads its primary typeface on demand from Google Fonts CSS2 API
 * (relying on native HTTP caching for `.woff2` files) and falls back cleanly to
 * cross-platform local/system fonts while loading or when offline.
 *
 * Adding a new preset takes two steps:
 *   1. Add a `[data-font="<id>"]` block in `css/styles.css` setting `--sans` and `--serif`
 *      to the same stack (and `--mono` for monospace presets).
 *   2. Add a matching entry to `FONTS` below with `id`, `name`, `googleSpec`,
 *      `previewSpec`, and `previewStack`.
 *
 * Then run `node tools/test_fonts.mjs` to verify registry integrity, CSS parity,
 * Google Fonts specs, and DOM loader behavior.
 */
(function () {
  "use strict";

  var DEFAULT_FONT = "default";
  var GOOGLE_FONTS_BASE = "https://fonts.googleapis.com/css2?";

  var FONTS = [
    {
      id: "default",
      name: "Reading Sans",
      googleSpec: "Source+Sans+3:ital,wght@0,400..700;1,400..700",
      previewSpec: "Source+Sans+3:wght@600",
      previewStack: '"Source Sans 3", "Source Sans Pro", "Open Sans", Verdana, Geneva, "DejaVu Sans", sans-serif'
    },
    {
      id: "sans",
      name: "Clean Sans",
      googleSpec: "Inter:ital,wght@0,400..700;1,400..700",
      previewSpec: "Inter:wght@600",
      previewStack: '"Inter", "Helvetica Neue", Helvetica, "Liberation Sans", Arial, sans-serif'
    },
    {
      id: "modern-sans",
      name: "Modern Sans",
      googleSpec: "IBM+Plex+Sans:ital,wght@0,400..700;1,400..700",
      previewSpec: "IBM+Plex+Sans:wght@600",
      previewStack: '"IBM Plex Sans", "Space Grotesk", Roboto, Lato, "Nimbus Sans", "DejaVu Sans", sans-serif'
    },
    {
      id: "classic-sans",
      name: "Classic Sans",
      googleSpec: "Cabin:ital,wght@0,400..700;1,400..700",
      previewSpec: "Cabin:wght@600",
      previewStack: '"Cabin", "Gill Sans", "Gill Sans MT", Optima, Candara, "Trebuchet MS", "Noto Sans", sans-serif'
    },
    {
      id: "humanist",
      name: "Hyperlegible",
      googleSpec: "Atkinson+Hyperlegible+Next:ital,wght@0,400..700;1,400..700",
      previewSpec: "Atkinson+Hyperlegible+Next:wght@600",
      previewStack: '"Atkinson Hyperlegible Next", "Atkinson Hyperlegible", "Segoe UI", Ubuntu, Cantarell, "Noto Sans", Verdana, "DejaVu Sans", sans-serif'
    },
    {
      id: "rounded",
      name: "Rounded",
      googleSpec: "Nunito:ital,wght@0,400..700;1,400..700",
      previewSpec: "Nunito:wght@600",
      previewStack: '"Nunito", ui-rounded, "SF Pro Rounded", Comfortaa, Quicksand, "Hiragino Maru Gothic ProN", "Trebuchet MS", sans-serif'
    },
    {
      id: "geometric",
      name: "Geometric",
      googleSpec: "Jost:ital,wght@0,400..700;1,400..700",
      previewSpec: "Jost:wght@600",
      previewStack: '"Jost", "Avenir Next", Avenir, "Century Gothic", Futura, "URW Gothic", "Trebuchet MS", sans-serif'
    },
    {
      id: "editorial",
      name: "Editorial Serif",
      googleSpec: "Newsreader:ital,opsz,wght@0,6..72,400..700;1,6..72,400..700",
      previewSpec: "Newsreader:opsz,wght@14,600",
      previewStack: '"Newsreader", "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif'
    },
    {
      id: "book",
      name: "Book Serif",
      googleSpec: "Source+Serif+4:ital,opsz,wght@0,8..60,400..700;1,8..60,400..700",
      previewSpec: "Source+Serif+4:opsz,wght@14,600",
      previewStack: '"Source Serif 4", Georgia, Charter, "Bitstream Charter", Cambria, "Noto Serif", "Liberation Serif", serif'
    },
    {
      id: "reading-serif",
      name: "Reading Serif",
      googleSpec: "Literata:ital,opsz,wght@0,7..72,400..700;1,7..72,400..700",
      previewSpec: "Literata:opsz,wght@14,600",
      previewStack: '"Literata", "Source Serif 4", "Source Serif Pro", Bookerly, "Sitka Text", "Palatino Linotype", Palatino, "URW Palladio L", "DejaVu Serif", serif'
    },
    {
      id: "old-style",
      name: "Old Style",
      googleSpec: "Vollkorn:ital,wght@0,400..700;1,400..700",
      previewSpec: "Vollkorn:wght@600",
      previewStack: '"Vollkorn", Garamond, "Apple Garamond", Baskerville, "Baskerville Old Face", "Hoefler Text", "URW Bookman", "Nimbus Roman", "Times New Roman", serif'
    },
    {
      id: "slab",
      name: "Slab Serif",
      googleSpec: "Bitter:ital,wght@0,400..700;1,400..700",
      previewSpec: "Bitter:wght@600",
      previewStack: '"Bitter", "Roboto Slab", "Zilla Slab", Arvo, Rockwell, "Rockwell Nova", "DejaVu Serif", "Liberation Serif", serif'
    },
    {
      id: "mono",
      name: "Code Mono",
      googleSpec: "JetBrains+Mono:ital,wght@0,400..700;1,400..700",
      previewSpec: "JetBrains+Mono:wght@600",
      previewStack: '"JetBrains Mono", "Fira Code", "Cascadia Mono", "Roboto Mono", "Ubuntu Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace'
    },
    {
      id: "typewriter",
      name: "Editorial Mono",
      googleSpec: "IBM+Plex+Mono:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700",
      previewSpec: "IBM+Plex+Mono:wght@600",
      previewStack: '"IBM Plex Mono", "Courier New", Courier, "Nimbus Mono PS", "Liberation Mono", monospace'
    }
  ];

  var BY_ID = {};
  for (var i = 0; i < FONTS.length; i++) {
    BY_ID[FONTS[i].id] = FONTS[i];
  }

  var loadedSheets = {};
  var previewsLoaded = false;

  function get(id) {
    if (typeof id !== "string") return null;
    return BY_ID[id] || null;
  }

  function isValid(id) {
    return id === "custom" || Boolean(get(id));
  }

  function sanitizeCustomName(value) {
    return String(value == null ? "" : value)
      .replace(/["'`;{}\\\\<>\r\n\t]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 64);
  }

  function resolve(setting, customName) {
    if (setting === "custom") {
      var clean = sanitizeCustomName(customName);
      if (clean) {
        var customStack = '"' + clean + '", ui-sans-serif, system-ui, -apple-system, sans-serif';
        return {
          id: "custom",
          name: clean,
          customName: clean,
          sans: customStack,
          serif: customStack
        };
      }
      return get(DEFAULT_FONT);
    }
    var match = get(setting);
    return match || get(DEFAULT_FONT);
  }

  function stylesheetUrl(id) {
    var font = get(id);
    if (!font || !font.googleSpec) return "";
    return GOOGLE_FONTS_BASE + "family=" + font.googleSpec + "&display=swap";
  }

  function previewTextChars() {
    var seen = {};
    var chars = [];
    for (var idx = 0; idx < FONTS.length; idx++) {
      var label = FONTS[idx].name;
      for (var c = 0; c < label.length; c++) {
        var ch = label.charAt(c);
        if (!seen[ch]) {
          seen[ch] = true;
          chars.push(ch);
        }
      }
    }
    chars.sort();
    return chars.join("");
  }

  function previewStylesheetUrl() {
    var params = [];
    for (var idx = 0; idx < FONTS.length; idx++) {
      if (FONTS[idx].previewSpec) {
        params.push("family=" + FONTS[idx].previewSpec);
      }
    }
    if (!params.length) return "";
    return (
      GOOGLE_FONTS_BASE +
      params.join("&") +
      "&text=" + encodeURIComponent(previewTextChars()) +
      "&display=swap"
    );
  }

  function loadFont(id) {
    var url = stylesheetUrl(id);
    if (!url) return false;
    if (typeof document === "undefined" || !document.head) return false;
    if (loadedSheets[id]) return true;
    var existing = document.head.querySelector && document.head.querySelector('link[data-font-sheet="' + id + '"]');
    if (existing) {
      loadedSheets[id] = true;
      return true;
    }
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = url;
    link.setAttribute("data-font-sheet", id);
    document.head.appendChild(link);
    loadedSheets[id] = true;
    return true;
  }

  function loadPreviews() {
    var url = previewStylesheetUrl();
    if (!url) return false;
    if (typeof document === "undefined" || !document.head) return false;
    if (previewsLoaded) return true;
    var existing = document.head.querySelector && document.head.querySelector('link[data-font-previews="true"]');
    if (existing) {
      previewsLoaded = true;
      return true;
    }
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = url;
    link.setAttribute("data-font-previews", "true");
    /* Insert before any full-font sheet so full @font-face rules always win cascade order. */
    var firstFull = document.head.querySelector && document.head.querySelector("link[data-font-sheet]");
    if (firstFull && document.head.insertBefore) {
      document.head.insertBefore(link, firstFull);
    } else {
      document.head.appendChild(link);
    }
    previewsLoaded = true;
    return true;
  }

  window.GlobasaFonts = {
    FONTS: FONTS,
    DEFAULT_FONT: DEFAULT_FONT,
    get: get,
    isValid: isValid,
    sanitizeCustomName: sanitizeCustomName,
    resolve: resolve,
    stylesheetUrl: stylesheetUrl,
    previewStylesheetUrl: previewStylesheetUrl,
    loadFont: loadFont,
    loadPreviews: loadPreviews
  };
})();
