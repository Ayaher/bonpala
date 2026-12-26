/* Mobile-only compact custom keyboard for the floating dictionary widget. */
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

  function attach(options) {
    var opts = options || {};
    var panel = opts.panel;
    var input = opts.input;
    var host = opts.host;
    var toggleBtn = opts.toggleBtn;
    var onQueryChange = typeof opts.onQueryChange === "function" ? opts.onQueryChange : function () {};

    var toggleLabel = toggleBtn ? toggleBtn.querySelector("span") : null;
    var mobile = isMobileTouchDevice(window);
    var mode = "custom";
    var open = false;
    var clearBtn = null;
    var repeatDelay = null;
    var repeatInterval = null;
    var viewportAttached = false;
    var mq = typeof window.matchMedia === "function" ? window.matchMedia(MOBILE_QUERY) : null;

    function buildKeyboard() {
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
          btn.setAttribute("aria-label", spec.ariaLabel || spec.label);
          btn.textContent = spec.label;
          if (spec.action === "clear") clearBtn = btn;
          rowEl.appendChild(btn);
        });
        fragment.appendChild(rowEl);
      });
      host.innerHTML = "";
      host.appendChild(fragment);
    }

    function syncClearState(value) {
      if (!clearBtn) return;
      clearBtn.disabled = !String(value == null ? "" : value).length;
    }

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

    function sync() {
      var useCustom = mobile && mode === "custom";
      panel.classList.toggle("is-mobile-sheet", mobile);
      panel.classList.toggle("has-custom-kb", useCustom);
      host.hidden = !useCustom;
      if (toggleBtn) toggleBtn.hidden = !mobile;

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
        stopRepeat();
        input.removeAttribute("inputmode");
        detachViewport();
      }
    }

    function readOp(btn) {
      var action = btn.getAttribute("data-action");
      if (action) return { action: action };
      var key = btn.getAttribute("data-key");
      return key !== null ? { key: key } : null;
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

    buildKeyboard();
    syncClearState(input.value);
    sync();

    host.addEventListener("pointerdown", function (event) {
      var btn = event.target && event.target.closest ? event.target.closest(".dw-key") : null;
      if (!btn || btn.disabled) return;
      event.preventDefault();
      stopRepeat();
      btn.classList.add("is-pressed");
      handlePress(btn);
      if (btn.getAttribute("data-action") === "backspace") {
        repeatDelay = window.setTimeout(function () {
          repeatInterval = window.setInterval(function () {
            handlePress(btn);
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
      handlePress(btn);
    });

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        stopRepeat();
        if (mode === "custom") {
          mode = "system";
          sync();
          try { input.focus({ preventScroll: true }); } catch (error) { input.focus(); }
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
      if (!open || !mobile || mode !== "custom") return;
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
      if (!event.key || event.key.length !== 1) return;
      if (document.activeElement === input) return;
      mode = "system";
      sync();
      try { input.focus({ preventScroll: true }); } catch (error) { input.focus(); }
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
      isCustomActive: function () { return mobile && mode === "custom"; },
      onOpen: function () {
        open = true;
        sync();
        syncClearState(input.value);
        if (mobile) attachViewport();
      },
      onClose: function () {
        open = false;
        stopRepeat();
        detachViewport();
      },
      syncValue: function (value) {
        syncClearState(value);
      }
    };
  }

  window.GlobasaWidgetKeyboard = {
    LAYOUT: LAYOUT,
    MOBILE_QUERY: MOBILE_QUERY,
    isMobileTouchDevice: isMobileTouchDevice,
    applyKey: applyKey,
    attach: attach
  };
})();
