/* Reusable confirmation dialog supporting "info" and "danger" tones plus optional
 * typed-keyword confirmation (e.g. requireText: "globasa"). */
(function () {
  "use strict";

  var ICON_INFO =
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9"></circle>' +
      '<path d="M12 11v5M12 8h.01"></path>' +
    '</svg>';

  var ICON_DANGER =
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
      '<path d="M12 3L2.5 20h19L12 3z"></path>' +
      '<path d="M12 9v5M12 17h.01"></path>' +
    '</svg>';

  var ICON_CLOSE =
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
      '<path d="M6 6l12 12M18 6L6 18"></path>' +
    '</svg>';

  function defaultEscape(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function matchesKeyword(value, required) {
    if (!required) return true;
    return String(value == null ? "" : value).trim().toLowerCase() ===
      String(required).trim().toLowerCase();
  }

  function renderMarkup(options, escapeHtml) {
    var opts = options || {};
    var esc = typeof escapeHtml === "function" ? escapeHtml : defaultEscape;
    var tone = opts.tone === "danger" ? "danger" : "info";
    var requireText = typeof opts.requireText === "string" ? opts.requireText.trim() : "";
    var confirmLabel = opts.confirmLabel || "Confirm";
    var cancelLabel = opts.cancelLabel || "Cancel";
    var confirmClass = tone === "danger" ? "button confirm-btn-danger" : "primary";

    var keywordHtml = requireText ? (
      '<div class="confirm-keyword-wrap">' +
        '<label class="confirm-keyword-label" for="confirm-keyword-input">' +
          'Type <strong>' + esc(requireText) + '</strong> to confirm' +
        '</label>' +
        '<input class="confirm-keyword-input" id="confirm-keyword-input" type="text"' +
          ' placeholder="' + esc(requireText) + '"' +
          ' autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false">' +
      '</div>'
    ) : "";

    return (
      '<div class="confirm-dialog-head">' +
        '<span class="confirm-dialog-icon" aria-hidden="true">' + (tone === "danger" ? ICON_DANGER : ICON_INFO) + '</span>' +
        '<h2 id="confirm-dialog-title">' + esc(opts.title || "Are you sure?") + '</h2>' +
        '<button class="confirm-dialog-close" type="button" data-dialog-action="cancel" aria-label="Close dialog">' + ICON_CLOSE + '</button>' +
      '</div>' +
      '<p class="confirm-dialog-desc" id="confirm-dialog-desc">' + esc(opts.message || "") + '</p>' +
      keywordHtml +
      '<div class="confirm-dialog-actions">' +
        '<button class="secondary" type="button" data-dialog-action="cancel">' + esc(cancelLabel) + '</button>' +
        '<button class="' + confirmClass + '" id="confirm-dialog-submit" type="button" data-dialog-action="confirm"' + (requireText ? " disabled" : "") + '>' + esc(confirmLabel) + '</button>' +
      '</div>'
    );
  }

  function focusableElements(container) {
    var nodes = container.querySelectorAll(
      'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    return Array.prototype.slice.call(nodes);
  }

  function attach(config) {
    var backdrop = config.backdrop;
    var dialog = config.dialog;
    var esc = typeof config.escapeHtml === "function" ? config.escapeHtml : defaultEscape;
    var activeOptions = null;
    var returnFocus = null;
    var open = false;

    function isOpen() {
      return open;
    }

    function close(restoreFocus) {
      if (!open) return;
      open = false;
      activeOptions = null;
      backdrop.hidden = true;
      dialog.innerHTML = "";
      dialog.className = "confirm-dialog";
      if (document.body && document.body.classList) {
        document.body.classList.remove("is-dialog-open");
      }
      var target = returnFocus;
      returnFocus = null;
      if (restoreFocus !== false && target && document.contains(target) && !target.disabled && typeof target.focus === "function") {
        try { target.focus({ preventScroll: true }); } catch (error) { target.focus(); }
      }
    }

    function cancel() {
      var opts = activeOptions;
      close(true);
      if (opts && typeof opts.onCancel === "function") opts.onCancel();
    }

    function confirmAction() {
      if (!open || !activeOptions) return;
      var submitBtn = dialog.querySelector("#confirm-dialog-submit");
      if (submitBtn && submitBtn.disabled) return;
      if (activeOptions.requireText) {
        var input = dialog.querySelector("#confirm-keyword-input");
        if (!matchesKeyword(input ? input.value : "", activeOptions.requireText)) return;
      }
      var onConfirm = activeOptions.onConfirm;
      close(false);
      if (typeof onConfirm === "function") onConfirm();
    }

    function confirm(options) {
      var opts = options || {};
      var tone = opts.tone === "danger" ? "danger" : "info";
      returnFocus = document.activeElement && document.activeElement !== document.body ? document.activeElement : null;
      activeOptions = opts;
      open = true;
      dialog.className = "confirm-dialog confirm-dialog--" + tone;
      dialog.innerHTML = renderMarkup(opts, esc);
      backdrop.hidden = false;
      if (document.body && document.body.classList) {
        document.body.classList.add("is-dialog-open");
      }
      var initialFocus = opts.requireText ?
        dialog.querySelector("#confirm-keyword-input") :
        dialog.querySelector('.confirm-dialog-actions [data-dialog-action="cancel"]');
      if (initialFocus && typeof initialFocus.focus === "function") {
        try { initialFocus.focus({ preventScroll: true }); } catch (error) { initialFocus.focus(); }
      }
    }

    backdrop.addEventListener("click", function (event) {
      if (typeof event.stopPropagation === "function") event.stopPropagation();
      if (event.target === backdrop) cancel();
    });

    dialog.addEventListener("click", function (event) {
      if (typeof event.stopPropagation === "function") event.stopPropagation();
      var actionEl = event.target && event.target.closest ? event.target.closest("[data-dialog-action]") : null;
      if (!actionEl) return;
      var action = actionEl.getAttribute("data-dialog-action");
      if (action === "cancel") cancel();
      else if (action === "confirm") confirmAction();
    });

    dialog.addEventListener("input", function (event) {
      if (!open || !activeOptions || !activeOptions.requireText) return;
      if (!event.target || event.target.id !== "confirm-keyword-input") return;
      var submitBtn = dialog.querySelector("#confirm-dialog-submit");
      if (submitBtn) {
        submitBtn.disabled = !matchesKeyword(event.target.value, activeOptions.requireText);
      }
    });

    dialog.addEventListener("keydown", function (event) {
      if (!open) return;
      if (event.key === "Enter" && event.target && event.target.id === "confirm-keyword-input") {
        event.preventDefault();
        confirmAction();
        return;
      }
      if (event.key === "Tab") {
        var items = focusableElements(dialog);
        if (!items.length) return;
        var first = items[0];
        var last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    return {
      confirm: confirm,
      close: close,
      isOpen: isOpen
    };
  }

  window.GlobasaDialog = {
    matchesKeyword: matchesKeyword,
    renderMarkup: renderMarkup,
    attach: attach
  };
})();
