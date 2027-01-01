/* Font registry: single source of truth for offline typography presets, validation, and resolution.
 *
 * All presets use curated cross-platform local/system font stacks — zero external font requests.
 * Adding a new preset takes two steps:
 *   1. Add a `[data-font="<id>"]` block in `css/styles.css` overriding `--sans` and `--serif`
 *      (and optionally `--mono` for monospace presets).
 *   2. Add a matching entry to `FONTS` below with `id`, `name`, and `previewStack`.
 *
 * Then run `node tools/test_fonts.mjs` to verify registry integrity, CSS parity, and offline rules.
 */
(function () {
  "use strict";

  var DEFAULT_FONT = "default";

  var FONTS = [
    {
      id: "default",
      name: "Reading Sans",
      previewStack: 'Lexend, "Lexend Deca", "Source Sans 3", "Source Sans Pro", "Open Sans", Verdana, Geneva, "DejaVu Sans", sans-serif'
    },
    {
      id: "sans",
      name: "Clean Sans",
      previewStack: '"Inter", "Helvetica Neue", Helvetica, "Liberation Sans", Arial, sans-serif'
    },
    {
      id: "modern-sans",
      name: "Modern Sans",
      previewStack: '"IBM Plex Sans", "Space Grotesk", Roboto, Lato, "Nimbus Sans", "DejaVu Sans", sans-serif'
    },
    {
      id: "classic-sans",
      name: "Classic Sans",
      previewStack: '"Gill Sans", "Gill Sans MT", Optima, Candara, Montserrat, "Trebuchet MS", "Noto Sans", sans-serif'
    },
    {
      id: "humanist",
      name: "Humanist",
      previewStack: '"Atkinson Hyperlegible", "Segoe UI", Ubuntu, Cantarell, "Noto Sans", Verdana, "DejaVu Sans", sans-serif'
    },
    {
      id: "rounded",
      name: "Rounded",
      previewStack: 'ui-rounded, "SF Pro Rounded", Nunito, Comfortaa, Quicksand, "Hiragino Maru Gothic ProN", "Trebuchet MS", sans-serif'
    },
    {
      id: "geometric",
      name: "Geometric",
      previewStack: '"Avenir Next", Avenir, "Century Gothic", Futura, "URW Gothic", "Trebuchet MS", sans-serif'
    },
    {
      id: "editorial",
      name: "Editorial Serif",
      previewStack: '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif'
    },
    {
      id: "book",
      name: "Book Serif",
      previewStack: 'Georgia, Charter, "Bitstream Charter", Cambria, "Noto Serif", "Liberation Serif", serif'
    },
    {
      id: "reading-serif",
      name: "Reading Serif",
      previewStack: 'Literata, "Source Serif 4", "Source Serif Pro", Bookerly, "Sitka Text", "Palatino Linotype", Palatino, "URW Palladio L", "DejaVu Serif", serif'
    },
    {
      id: "old-style",
      name: "Old Style",
      previewStack: '"EB Garamond", Garamond, "Apple Garamond", Baskerville, "Baskerville Old Face", "Hoefler Text", "URW Bookman", "Nimbus Roman", "Times New Roman", serif'
    },
    {
      id: "slab",
      name: "Slab Serif",
      previewStack: '"Roboto Slab", Bitter, "Zilla Slab", Arvo, Rockwell, "Rockwell Nova", "DejaVu Serif", "Liberation Serif", serif'
    },
    {
      id: "mono",
      name: "Code Mono",
      previewStack: '"JetBrains Mono", "Fira Code", "Cascadia Mono", "Roboto Mono", "Ubuntu Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace'
    },
    {
      id: "typewriter",
      name: "Typewriter",
      previewStack: '"Courier New", Courier, "Nimbus Mono PS", "Liberation Mono", monospace'
    }
  ];

  var BY_ID = {};
  for (var i = 0; i < FONTS.length; i++) {
    BY_ID[FONTS[i].id] = FONTS[i];
  }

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

  window.GlobasaFonts = {
    FONTS: FONTS,
    DEFAULT_FONT: DEFAULT_FONT,
    get: get,
    isValid: isValid,
    sanitizeCustomName: sanitizeCustomName,
    resolve: resolve
  };
})();
