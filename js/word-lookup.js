/* Inline Globasa word lookup popup for exercise prompts and passages. */
(function () {
  "use strict";

  var HOVER_DELAY_MS = 140;
  var WORD_SPLIT_RE = /([A-Za-z]+(?:-[A-Za-z]+)*)/g;
  var WHITESPACE_ONLY_RE = /^\s+$/;
  var PAREN_PREFIX_RE = /^\(([^)]+)\)\s+(.+)$/;
  var SKIP_SELECTOR = ".passage-label, .gl-lookup, .options, .fill-gloss, .feedback, input, textarea, button, script, style";
  var EXCLUDED_CONTAINER_SELECTOR = ".options, .fill-gloss, .feedback";

  function buildIndex(entries) {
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

      /* 1. Greedy longest multi-word expression match without crossing punctuation. */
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
            if (!sepTok || sepTok.isWord || !WHITESPACE_ONLY_RE.test(sepTok.text)) {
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

      /* 2. Exact single-word match. */
      var low = tok.text.toLowerCase();
      if (index.byWord[low]) {
        pushSegment(out, { type: "match", text: tok.text, key: low });
        i += 1;
        continue;
      }

      /* 3. Hyphenated compound fallback (each part checked individually). */
      if (tok.text.indexOf("-") !== -1) {
        var parts = tok.text.split("-");
        for (var p = 0; p < parts.length; p += 1) {
          if (p > 0) pushSegment(out, { type: "text", text: "-" });
          var part = parts[p];
          var partLow = part.toLowerCase();
          if (part && index.byWord[partLow]) {
            pushSegment(out, { type: "match", text: part, key: partLow });
          } else {
            pushSegment(out, { type: "text", text: part });
          }
        }
        i += 1;
        continue;
      }

      /* 4. Unmatched word stays plain text. */
      pushSegment(out, { type: "text", text: tok.text });
      i += 1;
    }

    return out;
  }

  function annotateElement(el, index) {
    if (!el || !el.childNodes) return;
    var children = Array.prototype.slice.call(el.childNodes);
    for (var i = 0; i < children.length; i += 1) {
      var node = children[i];
      if (node.nodeType === 1) {
        if (node.matches && node.matches(SKIP_SELECTOR)) continue;
        annotateElement(node, index);
      } else if (node.nodeType === 3) {
        var segments = tokenizeText(node.nodeValue, index);
        var hasMatch = segments.some(function (seg) { return seg.type === "match"; });
        if (!hasMatch) continue;
        var frag = document.createDocumentFragment();
        for (var j = 0; j < segments.length; j += 1) {
          var seg = segments[j];
          if (seg.type === "match") {
            var span = document.createElement("span");
            span.className = "gl-lookup";
            span.setAttribute("data-lookup", seg.key);
            span.textContent = seg.text;
            frag.appendChild(span);
          } else {
            frag.appendChild(document.createTextNode(seg.text));
          }
        }
        node.parentNode.replaceChild(frag, node);
      }
    }
  }

  function annotateContainer(root, index) {
    if (!root || !root.querySelectorAll) return;
    var targets = root.querySelectorAll("[data-gl-lookup]");
    for (var i = 0; i < targets.length; i += 1) {
      var el = targets[i];
      if (el.closest && el.closest(EXCLUDED_CONTAINER_SELECTOR)) continue;
      var mode = el.getAttribute("data-gl-lookup");
      if (mode === "all") {
        annotateElement(el, index);
      } else if (mode === "inline") {
        var spans = el.querySelectorAll("span.gl");
        for (var j = 0; j < spans.length; j += 1) {
          if (spans[j].closest && spans[j].closest(EXCLUDED_CONTAINER_SELECTOR)) continue;
          annotateElement(spans[j], index);
        }
      }
    }
  }

  function defaultEscape(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function defaultGloss(value) {
    return defaultEscape(value).replace(/_([^_]+)_/g, "<em>$1</em>");
  }

  function attach(options) {
    var opts = options || {};
    var view = opts.view;
    var popup = opts.popup;
    var index = buildIndex(opts.entries);
    var escapeHtml = typeof opts.escapeHtml === "function" ? opts.escapeHtml : defaultEscape;
    var formatGloss = typeof opts.formatGloss === "function" ? opts.formatGloss : defaultGloss;
    var formatClass = typeof opts.formatClass === "function" ? opts.formatClass : function (value) { return value; };
    var isEnabledFn = typeof opts.isEnabled === "function" ? opts.isEnabled : function () { return true; };
    var resolveDerived = typeof opts.resolveDerived === "function" ? opts.resolveDerived : null;

    var enabled = Boolean(isEnabledFn());
    var activeEl = null;
    var hoverTimer = null;
    var pendingEl = null;

    function isLookupActiveFor(el) {
      return Boolean(el) && (enabled || Boolean(el.closest && el.closest("[data-gl-lookup-force]")));
    }

    function clearHoverTimer() {
      if (hoverTimer !== null) {
        window.clearTimeout(hoverTimer);
        hoverTimer = null;
      }
      pendingEl = null;
    }

    function isOpen() {
      return Boolean(activeEl && !popup.hidden);
    }

    function close() {
      clearHoverTimer();
      if (activeEl) {
        activeEl.classList.remove("is-lookup-active");
        activeEl = null;
      }
      popup.hidden = true;
      popup.style.left = "";
      popup.style.top = "";
      popup.style.visibility = "";
    }

    function classLabel(code) {
      if (!code) return "";
      return String(formatClass(code) || code);
    }

    function renderEntries(key, matches) {
      var headword = matches[0] && matches[0][0] ? matches[0][0] : key;
      if (matches.length === 1) {
        var single = matches[0];
        popup.innerHTML =
          '<div class="wlp-head">' +
            '<div class="wlp-title-row">' +
              '<span class="wlp-word">' + escapeHtml(single[0]) + '</span>' +
              '<span class="dw-class">' + escapeHtml(classLabel(single[1])) + '</span>' +
            '</div>' +
            '<button class="wlp-close" id="word-lookup-close" type="button" aria-label="Close definition">\u00d7</button>' +
          '</div>' +
          '<div class="wlp-gloss">' + formatGloss(single[2]) + '</div>';
        return;
      }

      var items = matches.map(function (entry) {
        return (
          '<div class="wlp-entry">' +
            '<span class="dw-class">' + escapeHtml(classLabel(entry[1])) + '</span>' +
            '<div class="wlp-gloss">' + formatGloss(entry[2]) + '</div>' +
          '</div>'
        );
      }).join("");
      popup.innerHTML =
        '<div class="wlp-head">' +
          '<span class="wlp-word">' + escapeHtml(headword) + '</span>' +
          '<button class="wlp-close" id="word-lookup-close" type="button" aria-label="Close definition">\u00d7</button>' +
        '</div>' +
        '<div class="wlp-entries">' + items + '</div>';
    }

    function renderDerived(word, parts) {
      var formula = parts.map(function (part) { return part.text; }).join(" + ");
      var items = parts.map(function (part) {
        var entries = Array.isArray(part.entries) ? part.entries : [];
        if (entries.length <= 1) {
          var single = entries[0] || ["", "", ""];
          return (
            '<div class="wlp-entry">' +
              '<div class="wlp-part-head">' +
                '<span class="wlp-part-word">' + escapeHtml(part.text) + '</span>' +
                '<span class="dw-class">' + escapeHtml(classLabel(single[1])) + '</span>' +
              '</div>' +
              '<div class="wlp-gloss">' + formatGloss(single[2]) + '</div>' +
            '</div>'
          );
        }
        var subItems = entries.map(function (entry) {
          return (
            '<div class="wlp-part-sub">' +
              '<span class="dw-class">' + escapeHtml(classLabel(entry[1])) + '</span>' +
              '<div class="wlp-gloss">' + formatGloss(entry[2]) + '</div>' +
            '</div>'
          );
        }).join("");
        return (
          '<div class="wlp-entry">' +
            '<div class="wlp-part-head">' +
              '<span class="wlp-part-word">' + escapeHtml(part.text) + '</span>' +
            '</div>' +
            subItems +
          '</div>'
        );
      }).join("");
      popup.innerHTML =
        '<div class="wlp-head">' +
          '<span class="wlp-word">' + escapeHtml(word) + '</span>' +
          '<button class="wlp-close" id="word-lookup-close" type="button" aria-label="Close definition">\u00d7</button>' +
        '</div>' +
        '<div class="wlp-derived-notice">Not in dictionary \u00b7 Possible breakdown</div>' +
        '<div class="wlp-derived-formula">' + escapeHtml(formula) + '</div>' +
        '<div class="wlp-entries">' + items + '</div>';
    }

    function positionPopup() {
      if (!activeEl || popup.hidden) return;
      if (!document.contains(activeEl)) {
        close();
        return;
      }
      var rect = activeEl.getBoundingClientRect();
      var vv = window.visualViewport;
      var vw = vv ? vv.width : window.innerWidth;
      var vh = vv ? vv.height : window.innerHeight;
      var vx = vv ? vv.offsetLeft : 0;
      var vy = vv ? vv.offsetTop : 0;

      if (rect.bottom < vy || rect.top > vy + vh) {
        close();
        return;
      }

      var popupW = popup.offsetWidth;
      var popupH = popup.offsetHeight;
      var gap = 10;
      var topClear = window.innerWidth <= 700 ? 12 : 74;
      var hasMobileBar = window.innerWidth <= 700 &&
        document.body && document.body.classList &&
        document.body.classList.contains("has-bottom-nav") &&
        !document.body.classList.contains("is-keyboard-open");
      var bottomClear = hasMobileBar ? 70 : gap;
      var top = rect.top - popupH - gap;
      if (top < vy + topClear) {
        top = rect.bottom + gap;
      }
      var maxTop = Math.max(vy + gap, vy + vh - popupH - bottomClear);
      top = Math.max(vy + gap, Math.min(top, maxTop));

      var left = rect.left + rect.width / 2 - popupW / 2;
      var maxLeft = Math.max(vx + 12, vx + vw - popupW - 12);
      left = Math.max(vx + 12, Math.min(left, maxLeft));

      popup.style.left = Math.round(left) + "px";
      popup.style.top = Math.round(top) + "px";
    }

    function openFor(el) {
      if (!isLookupActiveFor(el)) return;
      var key = el.getAttribute("data-lookup");
      if (key) {
        var matches = index.byWord[key];
        if (!matches || !matches.length) return;
        close();
        activeEl = el;
        activeEl.classList.add("is-lookup-active");
        renderEntries(key, matches);
        popup.style.visibility = "hidden";
        popup.hidden = false;
        positionPopup();
        popup.style.visibility = "";
        return;
      }
      var derivedKey = el.getAttribute("data-lookup-derived");
      if (derivedKey && resolveDerived) {
        var parts = resolveDerived(derivedKey);
        if (!parts || !parts.length) return;
        close();
        activeEl = el;
        activeEl.classList.add("is-lookup-active");
        renderDerived(el.textContent || derivedKey, parts);
        popup.style.visibility = "hidden";
        popup.hidden = false;
        positionPopup();
        popup.style.visibility = "";
      }
    }

    function applyEnabledState(nextEnabled) {
      enabled = Boolean(nextEnabled);
      close();
      view.classList.toggle("has-word-lookup", enabled);
      if (enabled) annotateContainer(view, index);
    }

    view.addEventListener("pointerover", function (event) {
      if (event.pointerType !== "mouse") return;
      var el = event.target && event.target.closest ? event.target.closest(".gl-lookup") : null;
      if (!el || !isLookupActiveFor(el) || el === activeEl || el === pendingEl) return;
      clearHoverTimer();
      pendingEl = el;
      hoverTimer = window.setTimeout(function () {
        var target = pendingEl;
        pendingEl = null;
        hoverTimer = null;
        if (target && document.contains(target)) openFor(target);
      }, HOVER_DELAY_MS);
    });

    view.addEventListener("pointerout", function (event) {
      if (event.pointerType !== "mouse") return;
      var related = event.relatedTarget;
      if (pendingEl && !(related && pendingEl.contains(related))) {
        clearHoverTimer();
      }
      if (activeEl) {
        var leftEl = event.target && event.target.closest ? event.target.closest(".gl-lookup") : null;
        if (leftEl === activeEl && !(related && (activeEl.contains(related) || popup.contains(related)))) {
          close();
        }
      }
    });

    view.addEventListener("click", function (event) {
      var el = event.target && event.target.closest ? event.target.closest(".gl-lookup") : null;
      if (!el || !isLookupActiveFor(el)) return;
      clearHoverTimer();
      if (el === activeEl) {
        close();
      } else {
        openFor(el);
      }
    });

    view.addEventListener("keydown", function (event) {
      if (event.key !== "Enter" && event.key !== " ") return;
      var el = event.target && event.target.closest ? event.target.closest(".gl-lookup") : null;
      if (!el || !isLookupActiveFor(el)) return;
      event.preventDefault();
      clearHoverTimer();
      if (el === activeEl) {
        close();
      } else {
        openFor(el);
      }
    });

    popup.addEventListener("click", function (event) {
      if (event.target && event.target.closest && event.target.closest(".wlp-close")) {
        event.preventDefault();
        close();
      }
    });

    popup.addEventListener("pointerout", function (event) {
      if (event.pointerType !== "mouse" || !activeEl) return;
      var related = event.relatedTarget;
      if (related && (popup.contains(related) || activeEl.contains(related))) return;
      close();
    });

    document.addEventListener("click", function (event) {
      if (!isOpen()) return;
      var target = event.target;
      if (popup.contains(target)) return;
      if (target && target.closest && target.closest(".gl-lookup")) return;
      close();
    });

    window.addEventListener("scroll", positionPopup, true);
    window.addEventListener("resize", positionPopup);
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", positionPopup);
      window.visualViewport.addEventListener("scroll", positionPopup);
    }

    return {
      setEntries: function (nextEntries) {
        index = buildIndex(nextEntries);
        close();
      },
      refresh: function () {
        applyEnabledState(isEnabledFn());
      },
      setEnabled: function (on) {
        applyEnabledState(on);
      },
      close: close,
      isOpen: isOpen
    };
  }

  window.GlobasaWordLookup = {
    buildIndex: buildIndex,
    tokenizeText: tokenizeText,
    annotateElement: annotateElement,
    annotateContainer: annotateContainer,
    attach: attach
  };
})();
