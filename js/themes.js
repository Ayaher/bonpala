/* Theme registry: single source of truth for preset metadata, validation, and resolution.
 *
 * Adding a new theme takes two steps:
 *   1. Add a `[data-theme="<id>"]` token block in `css/styles.css` defining the full
 *      semantic variable set (`--bg`, `--bg-elevated`, `--card`, `--ink`, `--muted`,
 *      `--line`, `--line-strong`, `--accent`, `--accent-strong`, `--accent-soft`,
 *      `--on-accent`, `--gold`, `--gold-soft`, `--danger`, `--danger-soft`, `--success`,
 *      `--success-soft`, `--indigo`, `--indigo-soft`, `--rose`, `--shadow`, `--shadow-lg`).
 *   2. Add a matching entry to `THEMES` below with `id`, `name`, `scheme` (`"light"` or
 *      `"dark"`), `metaColor` (matching `--bg`), and `preview` swatches.
 *
 * Then run `node tools/test_themes.mjs` to verify token parity, preview sync, and WCAG contrast.
 */
(function () {
  "use strict";

  var DEFAULT_LIGHT = "light";
  var DEFAULT_DARK = "dark";

  var THEMES = [
    {
      id: "light",
      name: "Parchment",
      scheme: "light",
      metaColor: "#f7f4ec",
      preview: { bg: "#f7f4ec", surface: "#ffffff", ink: "#17211f", line: "#d3cabb", accent: "#0f766e", secondary: "#b7791f" }
    },
    {
      id: "paper",
      name: "Paper",
      scheme: "light",
      metaColor: "#f6f7f9",
      preview: { bg: "#f6f7f9", surface: "#ffffff", ink: "#181c22", line: "#cbd2de", accent: "#1d4ed8", secondary: "#a66912" }
    },
    {
      id: "rose-dawn",
      name: "Rosé Dawn",
      scheme: "light",
      metaColor: "#faf4ed",
      preview: { bg: "#faf4ed", surface: "#fffdfa", ink: "#352e4a", line: "#d9c9ba", accent: "#9e4260", secondary: "#a66316" }
    },
    {
      id: "solarized-light",
      name: "Solarized Light",
      scheme: "light",
      metaColor: "#eee8d5",
      preview: { bg: "#eee8d5", surface: "#fdf6e3", ink: "#073642", line: "#c9bfa4", accent: "#1d6f8a", secondary: "#946600" }
    },
    {
      id: "matcha",
      name: "Matcha",
      scheme: "light",
      metaColor: "#eff4ec",
      preview: { bg: "#eff4ec", surface: "#ffffff", ink: "#1e2b1f", line: "#c4d3bc", accent: "#3e6b35", secondary: "#9e6d1c" }
    },
    {
      id: "gruvbox-light",
      name: "Gruvbox Light",
      scheme: "light",
      metaColor: "#fbf1c7",
      preview: { bg: "#fbf1c7", surface: "#fffdf2", ink: "#3c3836", line: "#d5c4a1", accent: "#427b58", secondary: "#a6690d" }
    },
    {
      id: "dark",
      name: "Forest",
      scheme: "dark",
      metaColor: "#101614",
      preview: { bg: "#101614", surface: "#18211e", ink: "#eef3ef", line: "#3a4842", accent: "#5eead4", secondary: "#e9b96e" }
    },
    {
      id: "nord",
      name: "Nord",
      scheme: "dark",
      metaColor: "#242933",
      preview: { bg: "#242933", surface: "#2e3440", ink: "#eceff4", line: "#4c566a", accent: "#88c0d0", secondary: "#ebcb8b" }
    },
    {
      id: "gruvbox",
      name: "Gruvbox",
      scheme: "dark",
      metaColor: "#1d2021",
      preview: { bg: "#1d2021", surface: "#282828", ink: "#ebdbb2", line: "#504945", accent: "#fe8019", secondary: "#fabd2f" }
    },
    {
      id: "catppuccin",
      name: "Catppuccin",
      scheme: "dark",
      metaColor: "#181825",
      preview: { bg: "#181825", surface: "#232336", ink: "#cdd6f4", line: "#45475a", accent: "#cba6f7", secondary: "#f9e2af" }
    },
    {
      id: "midnight",
      name: "Midnight",
      scheme: "dark",
      metaColor: "#090b10",
      preview: { bg: "#090b10", surface: "#141923", ink: "#f1f5fb", line: "#334057", accent: "#60a5fa", secondary: "#f2c15a" }
    },
    {
      id: "bouquet",
      name: "Bouquet",
      scheme: "dark",
      metaColor: "#173f35",
      preview: { bg: "#173f35", surface: "#1d4a3f", ink: "#e9e0d2", line: "#408e7b", accent: "#eaa09c", secondary: "#e9c88b" }
    }
  ];

  var BY_ID = {};
  for (var i = 0; i < THEMES.length; i++) {
    BY_ID[THEMES[i].id] = THEMES[i];
  }

  function get(id) {
    if (typeof id !== "string") return null;
    return BY_ID[id] || null;
  }

  function isValid(id) {
    return id === "auto" || Boolean(get(id));
  }

  function listByScheme(scheme) {
    return THEMES.filter(function (theme) {
      return theme.scheme === scheme;
    });
  }

  function resolve(setting, prefersDark) {
    if (setting && setting !== "auto") {
      var match = get(setting);
      if (match) return match;
    }
    return get(prefersDark ? DEFAULT_DARK : DEFAULT_LIGHT);
  }

  window.GlobasaThemes = {
    THEMES: THEMES,
    DEFAULT_LIGHT: DEFAULT_LIGHT,
    DEFAULT_DARK: DEFAULT_DARK,
    get: get,
    isValid: isValid,
    listByScheme: listByScheme,
    resolve: resolve
  };
})();
