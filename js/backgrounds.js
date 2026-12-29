/* Background pattern registry: single source of truth for offline SVG backdrop presets.
 *
 * Pattern SVGs are sourced verbatim from Hero Patterns (https://heropatterns.com/,
 * created by Steve Schoger, licensed under CC BY 4.0) and rendered via CSS `mask-image`
 * on `body::after` so they adapt automatically to every active theme.
 *
 * Adding a new background takes two steps:
 *   1. Add a `[data-bg="<id>"]` block in `css/styles.css` defining `--bg-pattern-mask`
 *      (as a `data:image/svg+xml` URI) and `--bg-pattern-size`.
 *   2. Add a matching entry to `BACKGROUNDS` below with `id` and `name`.
 *
 * Then run `node tools/test_backgrounds.mjs` to verify registry integrity, CSS parity,
 * and the offline-first constraint.
 */
(function () {
  "use strict";

  var DEFAULT_BACKGROUND = "empty";

  var BACKGROUNDS = [
    { id: "empty", name: "Empty" },
    { id: "squares", name: "Squares" },
    { id: "hexagons", name: "Hexagons" },
    { id: "hideout", name: "Hideout" },
    { id: "anchors-away", name: "Anchors Away" },
    { id: "brick-wall", name: "Brick Wall" },
    { id: "overlapping-circles", name: "Overlapping Circles" },
    { id: "plus", name: "Plus" },
    { id: "leaf", name: "Leaf" }
  ];

  var BY_ID = {};
  for (var i = 0; i < BACKGROUNDS.length; i++) {
    BY_ID[BACKGROUNDS[i].id] = BACKGROUNDS[i];
  }

  function get(id) {
    if (typeof id !== "string") return null;
    return BY_ID[id] || null;
  }

  function isValid(id) {
    return Boolean(get(id));
  }

  function resolve(setting) {
    return get(setting) || get(DEFAULT_BACKGROUND);
  }

  window.GlobasaBackgrounds = {
    BACKGROUNDS: BACKGROUNDS,
    DEFAULT_BACKGROUND: DEFAULT_BACKGROUND,
    get: get,
    isValid: isValid,
    resolve: resolve
  };
})();
