/* Mobile-only compact custom keyboard for the dictionary widget and Globasa writing exercises. */
(function () {
  "use strict";

  var MOBILE_QUERY = "(pointer: coarse) and (hover: none)";

  var LAYOUT = [
    {
      name: "1",
      keys: [
        { key: "q", label: "q" },
        { key: "w", label: "w" },
        { key: "e", label: "e" },
        { key: "r", label: "r" },
        { key: "t", label: "t" },
        { key: "y", label: "y" },
        { key: "u", label: "u" },
        { key: "i", label: "i" },
        { key: "o", label: "o" },
        { key: "p", label: "p" }
      ]
    },
    {
      name: "2",
      keys: [
        { key: "a", label: "a" },
        { key: "s", label: "s" },
        { key: "d", label: "d" },
        { key: "f", label: "f" },
        { key: "g", label: "g" },
        { key: "h", label: "h" },
        { key: "j", label: "j" },
        { key: "k", label: "k" },
        { key: "l", label: "l" }
      ]
    },
    {
      name: "3",
      keys: [
        { key: "z", label: "z" },
        { key: "x", label: "x" },
        { key: "c", label: "c" },
        { key: "v", label: "v" },
        { key: "b", label: "b" },
        { key: "n", label: "n" },
        { key: "m", label: "m" },
        { action: "backspace", label: "\u232b", ariaLabel: "Backspace" }
      ]
    },
    {
      name: "util",
      keys: [
        { key: "-", label: "-", ariaLabel: "Hyphen" },
        { key: " ", label: "space", ariaLabel: "Space", wide: true },
        { action: "clear", label: "Clear", ariaLabel: "Clear search" }
      ]
    }
  ];

  function isMobileTouchDevice(win) {
    var target = win || (typeof window !== "undefined" ? window : null);
    if (!target || typeof target.matchMedia !== "function") return false;
    return Boolean(target.matchMedia(MOBILE_QUERY).matches);
  }

  function isGlobasaTextExercise(exercise) {
    if (!exercise) return false;
    if (exercise.type === "fill") return true;
    if (exercise.type === "translate") {
      if (exercise.direction === "en-gl" || exercise.direction === "en-target") return true;
      if (typeof window !== "undefined" && window.AppLanguages && typeof window.AppLanguages.active === "function") {
        var pack = window.AppLanguages.active();
        if (pack && pack.exerciseDirections && exercise.direction === pack.exerciseDirections.toTarget) {
          return true;
        }
      }
      return false;
    }
    return false;
  }

  function validIndex(index, max) {
    return typeof index === "number" && isFinite(index) && Math.floor(index) === index && index >= 0 && index <= max;
  }

  function applyKey(value, selStart, selEnd, op) {
    var text = String(value == null ? "" : value);
    var len = text.length;
    var hasRange = validIndex(selStart, len) && validIndex(selEnd, len);
    var start = hasRange ? Math.min(selStart, selEnd) : len;
    var end = hasRange ? Math.max(selStart, selEnd) : len;
    var spec = op || {};

    if (spec.action === "clear") {
      return { value: "", caret: 0 };
    }

    if (spec.action === "backspace") {
      if (end > start) {
        return {
          value: text.slice(0, start) + text.slice(end),
          caret: start
        };
      }
      if (start > 0) {
        return {
          value: text.slice(0, start - 1) + text.slice(end),
          caret: start - 1
        };
      }
      return { value: text, caret: 0 };
    }

    if (typeof spec.key === "string" && spec.key.length > 0) {
      return {
        value: text.slice(0, start) + spec.key + text.slice(end),
        caret: start + spec.key.length
      };
    }

    return { value: text, caret: end };
  }

  function readOp(btn) {
    var action = btn.getAttribute("data-action");
    if (action) return { action: action };
    var key = btn.getAttribute("data-key");
    return key !== null ? { key: key } : null;
  }

  function focusQuietly(el) {
    if (!el || typeof el.focus !== "function") return;
    try { el.focus({ preventScroll: true }); } catch (error) { el.focus(); }
  }

  function buildKeyboardInto(host, clearAriaLabel) {
    var clearBtn = null;
    var fragment = document.createDocumentFragment();
    LAYOUT.forEach(function (row) {
      var rowEl = document.createElement("div");
      rowEl.className = "dw-kb-row dw-kb-row--" + row.name;
      row.keys.forEach(function (spec) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dw-key";
        if (spec.action) {
          btn.classList.add("dw-key--action");
          btn.classList.add("dw-key--" + spec.action);
          btn.setAttribute("data-action", spec.action);
        } else {
          btn.setAttribute("data-key", spec.key);
          if (spec.key === "-") btn.classList.add("dw-key--action", "dw-key--hyphen");
          if (spec.key === " ") btn.classList.add("dw-key--space");
        }
        if (spec.wide) btn.classList.add("dw-key--wide");
        var aria = spec.action === "clear" && clearAriaLabel ? clearAriaLabel : (spec.ariaLabel || spec.label);
        btn.setAttribute("aria-label", aria);
        btn.textContent = spec.label;
        if (spec.action === "clear") clearBtn = btn;
        rowEl.appendChild(btn);
      });
      fragment.appendChild(rowEl);
    });
    host.innerHTML = "";
    host.appendChild(fragment);
    return { clearBtn: clearBtn };
  }

  function wireKeyHost(host, onKeyBtn) {
    var repeatDelay = null;
    var repeatInterval = null;

    function stopRepeat() {
      if (repeatDelay !== null) {
        window.clearTimeout(repeatDelay);
        repeatDelay = null;
      }
      if (repeatInterval !== null) {
        window.clearInterval(repeatInterval);
        repeatInterval = null;
      }
      var pressed = host.querySelectorAll(".dw-key.is-pressed");
      Array.prototype.forEach.call(pressed, function (el) {
        el.classList.remove("is-pressed");
      });
    }

    host.addEventListener("pointerdown", function (event) {
      var btn = event.target && event.target.closest ? event.target.closest(".dw-key") : null;
      if (!btn || btn.disabled) return;
      event.preventDefault();
      stopRepeat();
      btn.classList.add("is-pressed");
      onKeyBtn(btn);
      if (btn.getAttribute("data-action") === "backspace") {
        repeatDelay = window.setTimeout(function () {
          repeatInterval = window.setInterval(function () {
            onKeyBtn(btn);
          }, 65);
        }, 380);
      }
    });

    host.addEventListener("pointerup", stopRepeat);
    host.addEventListener("pointercancel", stopRepeat);
    host.addEventListener("pointerleave", stopRepeat);

    /* Assistive/keyboard activation dispatches click with detail === 0. */
    host.addEventListener("click", function (event) {
      if (event.detail !== 0) return;
      var btn = event.target && event.target.closest ? event.target.closest(".dw-key") : null;
      if (!btn || btn.disabled) return;
      onKeyBtn(btn);
    });

    return { stopRepeat: stopRepeat };
  }

  function attach(options) {
    var opts = options || {};
    var panel = opts.panel;
    var input = opts.input;
    var host = opts.host;
    var toggleBtn = opts.toggleBtn;
    var isEnabled = typeof opts.isEnabled === "function" ? opts.isEnabled : function () { return true; };
    var onQueryChange = typeof opts.onQueryChange === "function" ? opts.onQueryChange : function () {};

    var toggleLabel = toggleBtn ? toggleBtn.querySelector("span") : null;
    var mobile = isMobileTouchDevice(window);
    var mode = "custom";
    var open = false;
    var viewportAttached = false;
    var mq = typeof window.matchMedia === "function" ? window.matchMedia(MOBILE_QUERY) : null;

    var built = buildKeyboardInto(host, "Clear search");
    var clearBtn = built.clearBtn;

    function isCustomEnabled() {
      return Boolean(isEnabled());
    }

    function syncClearState(value) {
      if (!clearBtn) return;
      clearBtn.disabled = !String(value == null ? "" : value).length;
    }

    function clearViewportVars() {
      panel.style.removeProperty("--vv-bottom");
      panel.style.removeProperty("--vv-height");
    }

    function updateViewportVars() {
      if (!open || !mobile || !window.visualViewport) return;
      var vv = window.visualViewport;
      var kbInset = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
      panel.style.setProperty("--vv-bottom", kbInset + "px");
      panel.style.setProperty("--vv-height", Math.round(vv.height) + "px");
    }

    function attachViewport() {
      if (viewportAttached || !window.visualViewport) return;
      window.visualViewport.addEventListener("resize", updateViewportVars);
      window.visualViewport.addEventListener("scroll", updateViewportVars);
      viewportAttached = true;
      updateViewportVars();
    }

    function detachViewport() {
      if (viewportAttached && window.visualViewport) {
        window.visualViewport.removeEventListener("resize", updateViewportVars);
        window.visualViewport.removeEventListener("scroll", updateViewportVars);
        viewportAttached = false;
      }
      clearViewportVars();
    }

    function handlePress(btn) {
      if (!btn || btn.disabled) return;
      var op = readOp(btn);
      if (!op) return;
      var focused = document.activeElement === input;
      var start = focused && typeof input.selectionStart === "number" ? input.selectionStart : null;
      var end = focused && typeof input.selectionEnd === "number" ? input.selectionEnd : null;
      var res = applyKey(input.value, start, end, op);
      input.value = res.value;
      if (focused && typeof input.setSelectionRange === "function") {
        try { input.setSelectionRange(res.caret, res.caret); } catch (error) {}
      }
      syncClearState(res.value);
      onQueryChange(res.value);
    }

    var keyHost = wireKeyHost(host, handlePress);

    function sync() {
      var enabled = isCustomEnabled();
      var useCustom = mobile && enabled && mode === "custom";
      panel.classList.toggle("is-mobile-sheet", mobile);
      panel.classList.toggle("has-custom-kb", useCustom);
      host.hidden = !useCustom;
      if (toggleBtn) toggleBtn.hidden = !(mobile && enabled);

      if (mobile) {
        if (useCustom) {
          input.setAttribute("inputmode", "none");
          if (toggleBtn) {
            toggleBtn.setAttribute("aria-pressed", "false");
            toggleBtn.setAttribute("aria-label", "Use device keyboard");
            toggleBtn.setAttribute("title", "Use device keyboard");
          }
          if (toggleLabel) toggleLabel.textContent = "Device";
        } else {
          keyHost.stopRepeat();
          input.setAttribute("inputmode", "search");
          if (toggleBtn) {
            toggleBtn.setAttribute("aria-pressed", "true");
            toggleBtn.setAttribute("aria-label", "Use compact keyboard");
            toggleBtn.setAttribute("title", "Use compact keyboard");
          }
          if (toggleLabel) toggleLabel.textContent = "Compact";
        }
        if (open) attachViewport();
      } else {
        keyHost.stopRepeat();
        input.removeAttribute("inputmode");
        detachViewport();
      }
    }

    syncClearState(input.value);
    sync();

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        if (!mobile || !isCustomEnabled()) return;
        keyHost.stopRepeat();
        if (mode === "custom") {
          mode = "system";
          sync();
          focusQuietly(input);
        } else {
          if (document.activeElement === input && typeof input.blur === "function") {
            input.blur();
          }
          mode = "custom";
          sync();
        }
      });
    }

    /* Fall back cleanly if a mobile/tablet user starts typing on a hardware keyboard. */
    document.addEventListener("keydown", function (event) {
      if (!open || !mobile || !isCustomEnabled() || mode !== "custom") return;
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
      if (!event.key || event.key.length !== 1) return;
      if (document.activeElement === input) return;
      mode = "system";
      sync();
      focusQuietly(input);
    });

    function onMediaChange(event) {
      mobile = Boolean(event && event.matches);
      sync();
    }

    if (mq) {
      if (typeof mq.addEventListener === "function") mq.addEventListener("change", onMediaChange);
      else if (typeof mq.addListener === "function") mq.addListener(onMediaChange);
    }

    return {
      isMobile: function () { return mobile; },
      isCustomActive: function () { return mobile && isCustomEnabled() && mode === "custom"; },
      onOpen: function () {
        open = true;
        sync();
        syncClearState(input.value);
        if (mobile) attachViewport();
      },
      onClose: function () {
        open = false;
        keyHost.stopRepeat();
        detachViewport();
      },
      syncValue: function (value) {
        syncClearState(value);
      },
      setEnabled: function (on) {
        if (Boolean(on)) mode = "custom";
        else keyHost.stopRepeat();
        sync();
      }
    };
  }

  function attachExercise(options) {
    var opts = options || {};
    var dock = opts.dock;
    var host = opts.host;
    var labelEl = opts.labelEl;
    var nextBlankBtn = opts.nextBlankBtn;
    var toggleBtn = opts.toggleBtn;
    var hideBtn = opts.hideBtn;
    var isEnabled = typeof opts.isEnabled === "function" ? opts.isEnabled : function () { return true; };

    var mobile = isMobileTouchDevice(window);
    var mode = "custom";
    var active = false;
    var collapsed = false;
    var suspended = false;
    var inputs = [];
    var activeIndex = 0;
    var inlineToggleBtn = null;
    var mq = typeof window.matchMedia === "function" ? window.matchMedia(MOBILE_QUERY) : null;

    var built = buildKeyboardInto(host, "Clear input");
    var clearBtn = built.clearBtn;

    function isCustomEnabled() {
      return Boolean(isEnabled());
    }

    function currentInput() {
      return inputs[activeIndex] || null;
    }

    function isDockOpen() {
      return Boolean(active && mobile && isCustomEnabled() && inputs.length > 0 && mode === "custom" && !collapsed && !suspended);
    }

    function syncClearState(value) {
      if (!clearBtn) return;
      clearBtn.disabled = !String(value == null ? "" : value).length;
    }

    function measureDockHeight() {
      if (!isDockOpen()) {
        if (document.body && document.body.style) {
          document.body.style.removeProperty("--exercise-kb-h");
        }
        return;
      }
      var rect = typeof dock.getBoundingClientRect === "function" ? dock.getBoundingClientRect() : null;
      var h = Math.round((rect && rect.height) || dock.offsetHeight || 224);
      if (document.body && document.body.style) {
        document.body.style.setProperty("--exercise-kb-h", h + "px");
      }
    }

    function updateDockHeight() {
      measureDockHeight();
      if (isDockOpen() && typeof window.requestAnimationFrame === "function") {
        window.requestAnimationFrame(measureDockHeight);
      }
    }

    function handlePress(btn) {
      if (!btn || btn.disabled) return;
      var input = currentInput();
      if (!input || input.disabled) return;
      var op = readOp(btn);
      if (!op) return;
      var focused = document.activeElement === input;
      var start = focused && typeof input.selectionStart === "number" ? input.selectionStart : null;
      var end = focused && typeof input.selectionEnd === "number" ? input.selectionEnd : null;
      var res = applyKey(input.value, start, end, op);
      input.value = res.value;
      if (focused && typeof input.setSelectionRange === "function") {
        try { input.setSelectionRange(res.caret, res.caret); } catch (error) {}
      }
      if (input.tagName === "TEXTAREA" && res.caret === res.value.length) {
        input.scrollTop = input.scrollHeight;
      }
      syncClearState(res.value);
    }

    var keyHost = wireKeyHost(host, handlePress);

    function blurActiveInput() {
      var cur = document.activeElement;
      if (cur && inputs.indexOf(cur) !== -1 && typeof cur.blur === "function") {
        cur.blur();
      }
    }

    function sync() {
      var enabled = isCustomEnabled();
      var available = Boolean(active && mobile && enabled && inputs.length > 0);
      var useCustom = available && mode === "custom";
      var dockVisible = useCustom && !collapsed && !suspended;

      for (var i = 0; i < inputs.length; i += 1) {
        var inp = inputs[i];
        if (!inp) continue;
        if (useCustom) {
          inp.setAttribute("inputmode", "none");
          inp.classList.toggle("is-kb-target", dockVisible && i === activeIndex);
        } else {
          inp.removeAttribute("inputmode");
          inp.classList.remove("is-kb-target");
        }
      }

      dock.hidden = !dockVisible;
      if (document.body && document.body.classList) {
        document.body.classList.toggle("has-exercise-kb", dockVisible);
      }
      if (!dockVisible) keyHost.stopRepeat();
      updateDockHeight();

      if (labelEl) {
        labelEl.textContent = inputs.length > 1 ? ("Blank " + (activeIndex + 1) + " of " + inputs.length) : "Globasa";
      }
      if (nextBlankBtn) {
        nextBlankBtn.hidden = inputs.length <= 1;
      }

      if (inlineToggleBtn) {
        var showInline = available && !dockVisible && !suspended;
        inlineToggleBtn.hidden = !showInline;
        var span = inlineToggleBtn.querySelector("span");
        if (mode === "system") {
          inlineToggleBtn.setAttribute("aria-pressed", "true");
          inlineToggleBtn.setAttribute("aria-label", "Use compact keyboard");
          inlineToggleBtn.setAttribute("title", "Use compact keyboard");
        } else {
          inlineToggleBtn.setAttribute("aria-pressed", "false");
          inlineToggleBtn.setAttribute("aria-label", "Show compact keyboard");
          inlineToggleBtn.setAttribute("title", "Show compact keyboard");
        }
        if (span) span.textContent = "Compact";
      }

      var activeEl = currentInput();
      syncClearState(activeEl ? activeEl.value : "");
    }

    function onInlineToggleClick() {
      if (!mobile || !isCustomEnabled() || !active) return;
      keyHost.stopRepeat();
      if (mode === "system") {
        blurActiveInput();
        mode = "custom";
        collapsed = false;
        sync();
      } else {
        collapsed = false;
        sync();
      }
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        if (!mobile || !isCustomEnabled() || !active) return;
        keyHost.stopRepeat();
        mode = "system";
        collapsed = false;
        sync();
        focusQuietly(currentInput());
      });
    }

    if (hideBtn) {
      hideBtn.addEventListener("click", function () {
        if (!active) return;
        keyHost.stopRepeat();
        collapsed = true;
        blurActiveInput();
        sync();
      });
    }

    if (nextBlankBtn) {
      nextBlankBtn.addEventListener("click", function () {
        if (inputs.length <= 1) return;
        var wasFocused = document.activeElement === currentInput();
        activeIndex = (activeIndex + 1) % inputs.length;
        sync();
        if (wasFocused) focusQuietly(currentInput());
      });
    }

    /* Fall back cleanly if a mobile/tablet user starts typing on a hardware keyboard. */
    document.addEventListener("keydown", function (event) {
      if (!isDockOpen()) return;
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
      if (!event.key || event.key.length !== 1) return;
      mode = "system";
      collapsed = false;
      sync();
      focusQuietly(currentInput());
    });

    function onMediaChange(event) {
      mobile = Boolean(event && event.matches);
      sync();
    }

    if (mq) {
      if (typeof mq.addEventListener === "function") mq.addEventListener("change", onMediaChange);
      else if (typeof mq.addListener === "function") mq.addListener(onMediaChange);
    }

    window.addEventListener("resize", function () {
      if (isDockOpen()) updateDockHeight();
    });

    sync();

    return {
      isMobile: function () { return mobile; },
      isCustomActive: function () { return Boolean(active && mobile && isCustomEnabled() && mode === "custom" && inputs.length > 0); },
      isDockVisible: isDockOpen,
      activate: function (nextInputs, nextInlineToggleBtn) {
        if (inlineToggleBtn && inlineToggleBtn !== nextInlineToggleBtn) {
          inlineToggleBtn.onclick = null;
        }
        active = true;
        inputs = Array.isArray(nextInputs) ? nextInputs.slice() : Array.prototype.slice.call(nextInputs || []);
        activeIndex = 0;
        collapsed = false;
        inlineToggleBtn = nextInlineToggleBtn || null;
        if (inlineToggleBtn) {
          inlineToggleBtn.onclick = onInlineToggleClick;
        }
        sync();
      },
      deactivate: function () {
        if (inlineToggleBtn) {
          inlineToggleBtn.onclick = null;
          inlineToggleBtn = null;
        }
        for (var i = 0; i < inputs.length; i += 1) {
          if (inputs[i]) {
            inputs[i].removeAttribute("inputmode");
            inputs[i].classList.remove("is-kb-target");
          }
        }
        active = false;
        inputs = [];
        activeIndex = 0;
        collapsed = false;
        sync();
      },
      selectInput: function (inputEl, reopen) {
        var idx = inputs.indexOf(inputEl);
        if (idx === -1) return;
        activeIndex = idx;
        if (reopen) collapsed = false;
        sync();
      },
      syncValue: function (inputEl) {
        if (inputEl === currentInput()) {
          syncClearState(inputEl.value);
        }
      },
      setSuspended: function (flag) {
        suspended = Boolean(flag);
        sync();
      },
      setEnabled: function (on) {
        if (Boolean(on)) {
          mode = "custom";
          collapsed = false;
        } else {
          keyHost.stopRepeat();
        }
        sync();
      }
    };
  }

  window.GlobasaWidgetKeyboard = {
    LAYOUT: LAYOUT,
    MOBILE_QUERY: MOBILE_QUERY,
    isMobileTouchDevice: isMobileTouchDevice,
    isGlobasaTextExercise: isGlobasaTextExercise,
    applyKey: applyKey,
    attach: attach,
    attachExercise: attachExercise
  };
})();
