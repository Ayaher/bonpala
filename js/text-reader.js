/* Pure Globasa text tokenizer, affix-decomposition fallback, and HTML annotator
   for the Reader view (#/reader). Works in both browsers and Node tests. */
(function () {
  "use strict";

  var DRAFT_KEY = "globasa.reader.draft.v1";
  var WORD_SPLIT_RE = /([A-Za-z]+(?:-[A-Za-z]+)*)/g;
  var WORD_COUNT_RE = /[A-Za-z]+(?:-[A-Za-z]+)*/g;
  var SAME_LINE_SPACE_RE = /^[ \t]+$/;
  var PAREN_PREFIX_RE = /^\(([^)]+)\)\s+(.+)$/;
  var PAREN_PREFIX_AFFIX_RE = /^([a-z]+)\(([a-z]+)\)$/;
  var PAREN_SUFFIX_AFFIX_RE = /^\(([a-z]+)\)([a-z]+)$/;
  var MIN_ROOT_LEN = 3;
  var MAX_DECOMPOSE_DEPTH = 3;

  function expandAffixVariants(rawHead, isPrefix) {
    var body = isPrefix ? rawHead.slice(0, -1) : rawHead.slice(1);
    var match = isPrefix ? PAREN_PREFIX_AFFIX_RE.exec(body) : PAREN_SUFFIX_AFFIX_RE.exec(body);
    if (match) {
      return isPrefix ? [match[1] + match[2], match[1]] : [match[1] + match[2], match[2]];
    }
    return [body];
  }

  var cachedDefaultIndex = null;
  var cachedDefaultEntries = null;

  function fallbackBuildIndex(entries) {
    var byWord = Object.create(null);
    var maxWords = 1;

    function addKey(rawKey, entry) {
      var key = String(rawKey || "").trim().toLowerCase().replace(/\s+/g, " ");
      if (!key) return;
      if (!byWord[key]) byWord[key] = [];
      if (byWord[key].indexOf(entry) === -1) byWord[key].push(entry);
      var parts = key.split(" ").length;
      if (parts > maxWords) maxWords = parts;
    }

    var list = Array.isArray(entries) ? entries : [];
    for (var i = 0; i < list.length; i += 1) {
      var entry = list[i];
      if (!entry || !entry[0]) continue;
      var head = String(entry[0]).trim().toLowerCase().replace(/\s+/g, " ");
      if (!head) continue;
      addKey(head, entry);
      var match = PAREN_PREFIX_RE.exec(head);
      if (match) {
        addKey(match[1] + " " + match[2], entry);
        addKey(match[2], entry);
      }
    }

    return { byWord: byWord, maxWords: maxWords };
  }

  function buildReaderIndex(entries) {
    var list = Array.isArray(entries) ? entries : [];
    var base = window.GlobasaWordLookup && typeof window.GlobasaWordLookup.buildIndex === "function"
      ? window.GlobasaWordLookup.buildIndex(list)
      : fallbackBuildIndex(list);

    var prefixes = [];
    var suffixes = [];
    var seenPrefixes = Object.create(null);
    var seenSuffixes = Object.create(null);

    for (var i = 0; i < list.length; i += 1) {
      var entry = list[i];
      if (!entry || !entry[0]) continue;
      var head = String(entry[0]).trim().toLowerCase();
      if (!head || head.indexOf(" ") !== -1) continue;
      if (head.charAt(head.length - 1) === "-" && head.length > 1) {
        var pVariants = expandAffixVariants(head, true);
        for (var pv = 0; pv < pVariants.length; pv += 1) {
          var pKey = head + "\0" + pVariants[pv];
          if (pVariants[pv] && !seenPrefixes[pKey]) {
            seenPrefixes[pKey] = true;
            prefixes.push({ raw: head, text: pVariants[pv], entry: entry });
          }
        }
      } else if (head.charAt(0) === "-" && head.length > 1) {
        var sVariants = expandAffixVariants(head, false);
        for (var sv = 0; sv < sVariants.length; sv += 1) {
          var sKey = head + "\0" + sVariants[sv];
          if (sVariants[sv] && !seenSuffixes[sKey]) {
            seenSuffixes[sKey] = true;
            suffixes.push({ raw: head, text: sVariants[sv], entry: entry });
          }
        }
      }
    }

    prefixes.sort(function (a, b) { return b.text.length - a.text.length; });
    suffixes.sort(function (a, b) { return b.text.length - a.text.length; });

    return {
      byWord: base.byWord,
      maxWords: base.maxWords,
      prefixes: prefixes,
      suffixes: suffixes,
      decomposeCache: Object.create(null)
    };
  }

  function defaultIndex() {
    var wordsPayload = null;
    if (typeof window !== "undefined" && window.AppLanguages && typeof window.AppLanguages.active === "function") {
      var pack = window.AppLanguages.active();
      if (pack && pack.data && pack.data.words) wordsPayload = pack.data.words;
    }
    if (!wordsPayload && typeof window !== "undefined") wordsPayload = window.GLOBASA_WORDS;
    var entries = wordsPayload && Array.isArray(wordsPayload.entries)
      ? wordsPayload.entries
      : [];
    if (!cachedDefaultIndex || cachedDefaultEntries !== entries) {
      cachedDefaultEntries = entries;
      cachedDefaultIndex = buildReaderIndex(entries);
    }
    return cachedDefaultIndex;
  }

  function hasValidRootEntry(entries) {
    if (!Array.isArray(entries)) return false;
    for (var i = 0; i < entries.length; i += 1) {
      var cat = entries[i] && entries[i][3];
      if (cat !== "affix" && cat !== "phrase") return true;
    }
    return false;
  }

  function decomposeRecursive(low, index, depth) {
    if (!low || depth > MAX_DECOMPOSE_DEPTH) return null;

    if (depth > 0 && low.length >= MIN_ROOT_LEN && index.byWord[low] && hasValidRootEntry(index.byWord[low])) {
      return [{ kind: "root", text: low, key: low, entries: index.byWord[low] }];
    }

    if (low.length < MIN_ROOT_LEN + 1) return null;

    var i;
    var p;
    var sub;
    for (i = 0; i < index.prefixes.length; i += 1) {
      p = index.prefixes[i];
      if (low.length >= p.text.length + MIN_ROOT_LEN && low.indexOf(p.text) === 0) {
        sub = decomposeRecursive(low.slice(p.text.length), index, depth + 1);
        if (sub) {
          return [{ kind: "prefix", text: p.raw, key: p.raw, entries: [p.entry] }].concat(sub);
        }
      }
    }

    var s;
    for (i = 0; i < index.suffixes.length; i += 1) {
      s = index.suffixes[i];
      if (low.length >= s.text.length + MIN_ROOT_LEN && low.slice(-s.text.length) === s.text) {
        sub = decomposeRecursive(low.slice(0, -s.text.length), index, depth + 1);
        if (sub) {
          return sub.concat([{ kind: "suffix", text: s.raw, key: s.raw, entries: [s.entry] }]);
        }
      }
    }

    return null;
  }

  function decomposeWord(word, index) {
    var low = String(word == null ? "" : word).trim().toLowerCase();
    if (!low || !index || !index.byWord) return null;
    if (index.byWord[low]) return null;
    if (!index.decomposeCache) index.decomposeCache = Object.create(null);
    if (low in index.decomposeCache) return index.decomposeCache[low];

    var result = decomposeRecursive(low, index, 0);
    index.decomposeCache[low] = result;
    return result;
  }

  function pushSegment(out, seg) {
    if (!seg.text) return;
    if (seg.type === "text" && out.length && out[out.length - 1].type === "text") {
      out[out.length - 1].text += seg.text;
      return;
    }
    out.push(seg);
  }

  function tokenizeText(text, index) {
    var str = String(text == null ? "" : text);
    if (!str) return [];
    if (!index || !index.byWord) return [{ type: "text", text: str }];

    var rawTokens = [];
    var last = 0;
    WORD_SPLIT_RE.lastIndex = 0;
    var match;
    while ((match = WORD_SPLIT_RE.exec(str)) !== null) {
      if (match.index > last) {
        rawTokens.push({ isWord: false, text: str.slice(last, match.index) });
      }
      rawTokens.push({ isWord: true, text: match[0] });
      last = match.index + match[0].length;
    }
    if (last < str.length) {
      rawTokens.push({ isWord: false, text: str.slice(last) });
    }

    var out = [];
    var maxWords = Math.max(1, index.maxWords || 1);
    var i = 0;
    while (i < rawTokens.length) {
      var tok = rawTokens[i];
      if (!tok.isWord) {
        pushSegment(out, { type: "text", text: tok.text });
        i += 1;
        continue;
      }

      /* 1. Greedy longest multi-word expression match without crossing punctuation or newlines. */
      var matchedPhrase = false;
      for (var n = maxWords; n >= 2; n -= 1) {
        var endTokenIdx = i + 2 * (n - 1);
        if (endTokenIdx >= rawTokens.length) continue;
        var valid = true;
        var words = [];
        for (var k = 0; k < n; k += 1) {
          var wTok = rawTokens[i + 2 * k];
          if (!wTok || !wTok.isWord) { valid = false; break; }
          words.push(wTok.text);
          if (k < n - 1) {
            var sepTok = rawTokens[i + 2 * k + 1];
            if (!sepTok || sepTok.isWord || !SAME_LINE_SPACE_RE.test(sepTok.text)) {
              valid = false;
              break;
            }
          }
        }
        if (!valid) continue;
        var candidate = words.join(" ").toLowerCase();
        if (index.byWord[candidate]) {
          var slice = "";
          for (var s = i; s <= endTokenIdx; s += 1) slice += rawTokens[s].text;
          pushSegment(out, { type: "match", text: slice, key: candidate });
          i = endTokenIdx + 1;
          matchedPhrase = true;
          break;
        }
      }
      if (matchedPhrase) continue;

      /* 2. Exact single-word match (including hyphenated dictionary entries like a-marka). */
      var low = tok.text.toLowerCase();
      if (index.byWord[low]) {
        pushSegment(out, { type: "match", text: tok.text, key: low });
        i += 1;
        continue;
      }

      /* 3. Hyphenated compound split: resolve each part independently. */
      if (tok.text.indexOf("-") !== -1) {
        var parts = tok.text.split("-");
        for (var p = 0; p < parts.length; p += 1) {
          if (p > 0) pushSegment(out, { type: "text", text: "-" });
          var part = parts[p];
          var partLow = part.toLowerCase();
          if (part && index.byWord[partLow]) {
            pushSegment(out, { type: "match", text: part, key: partLow });
          } else {
            var partDerived = part ? decomposeWord(part, index) : null;
            if (partDerived) {
              pushSegment(out, { type: "derived", text: part, key: partLow, parts: partDerived });
            } else {
              pushSegment(out, { type: "text", text: part });
            }
          }
        }
        i += 1;
        continue;
      }

      /* 4. Non-hyphenated affix decomposition fallback. */
      var derivedParts = decomposeWord(tok.text, index);
      if (derivedParts) {
        pushSegment(out, { type: "derived", text: tok.text, key: low, parts: derivedParts });
        i += 1;
        continue;
      }

      /* 5. Unmatched word stays plain text. */
      pushSegment(out, { type: "text", text: tok.text });
      i += 1;
    }

    return out;
  }

  function countWords(text) {
    var str = String(text == null ? "" : text);
    var matches = str.match(WORD_COUNT_RE);
    return matches ? matches.length : 0;
  }

  function defaultEscape(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function renderAnnotatedHtml(text, index, escapeHtml) {
    var normalized = String(text == null ? "" : text).replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    if (!normalized) return "";
    var esc = typeof escapeHtml === "function" ? escapeHtml : defaultEscape;
    var paragraphs = normalized.split(/\n[ \t]*\n+/);
    var out = [];

    for (var i = 0; i < paragraphs.length; i += 1) {
      var para = paragraphs[i];
      if (!para) continue;
      var lines = para.split("\n");
      var renderedLines = [];
      for (var l = 0; l < lines.length; l += 1) {
        var segments = tokenizeText(lines[l], index);
        var buf = "";
        for (var j = 0; j < segments.length; j += 1) {
          var seg = segments[j];
          if (seg.type === "match") {
            buf += '<span class="gl-lookup" tabindex="0" role="button" data-lookup="' + esc(seg.key) + '">' + esc(seg.text) + '</span>';
          } else if (seg.type === "derived") {
            buf += '<span class="gl-lookup is-derived-lookup" tabindex="0" role="button" data-lookup-derived="' + esc(seg.key) + '">' + esc(seg.text) + '</span>';
          } else {
            buf += esc(seg.text);
          }
        }
        renderedLines.push(buf);
      }
      out.push("<p>" + renderedLines.join("<br>") + "</p>");
    }

    return out.join("");
  }

  function getLocalStorage() {
    try {
      return typeof window !== "undefined" && window.localStorage ? window.localStorage : null;
    } catch (error) {
      return null;
    }
  }

  function draftKeyFor(langId) {
    var id = typeof langId === "string" ? langId.trim().toLowerCase() : "";
    if (!id || id === "globasa") return DRAFT_KEY;
    return "bonpala.reader.draft." + id + ".v1";
  }

  function loadDraft(langId) {
    try {
      var ls = getLocalStorage();
      if (!ls) return "";
      var raw = ls.getItem(draftKeyFor(langId));
      return typeof raw === "string" ? raw : "";
    } catch (error) {
      return "";
    }
  }

  function saveDraft(text, langId) {
    try {
      var ls = getLocalStorage();
      if (!ls) return;
      ls.setItem(draftKeyFor(langId), String(text == null ? "" : text));
    } catch (error) {
      /* ignore quota or privacy-mode storage errors */
    }
  }

  function clearDraft(langId) {
    try {
      var ls = getLocalStorage();
      if (!ls) return;
      ls.removeItem(draftKeyFor(langId));
    } catch (error) {
      /* ignore */
    }
  }

  window.GlobasaTextReader = {
    DRAFT_KEY: DRAFT_KEY,
    buildReaderIndex: buildReaderIndex,
    defaultIndex: defaultIndex,
    decomposeWord: decomposeWord,
    tokenizeText: tokenizeText,
    countWords: countWords,
    renderAnnotatedHtml: renderAnnotatedHtml,
    loadDraft: loadDraft,
    saveDraft: saveDraft,
    clearDraft: clearDraft
  };
})();
