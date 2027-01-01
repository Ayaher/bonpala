/* Hash router, theme, and event wiring. */
(function () {
  "use strict";

  var Views = window.GlobasaViews;
  var Storage = window.GlobasaStorage;
  var Engine = window.GlobasaEngine;
  var Review = window.GlobasaReview;
  var Themes = window.GlobasaThemes;
  var Fonts = window.GlobasaFonts;
  var Backgrounds = window.GlobasaBackgrounds;
  var TextReader = window.GlobasaTextReader;
  var Languages = window.AppLanguages;
  var Firebase = window.FirebaseService;

  function activeLang() {
    return Languages && typeof Languages.active === "function" ? Languages.active() : null;
  }

  function activeLangId() {
    return Languages && typeof Languages.getActiveId === "function" ? Languages.getActiveId() : "globasa";
  }

  function activeLangName() {
    var pack = activeLang();
    return (pack && pack.name) ? pack.name : "Globasa";
  }

  function activeWords() {
    var pack = activeLang();
    if (pack && pack.data && pack.data.words) return pack.data.words;
    return window.GLOBASA_WORDS || { count: 0, classes: {}, classCodes: {}, categories: {}, entries: [] };
  }

  function activeCurriculum() {
    var pack = activeLang();
    if (pack && pack.data && pack.data.curriculum) return pack.data.curriculum;
    return window.GLOBASA_CURRICULUM || { areas: [], concepts: [], byId: {}, totals: { concepts: 0, exercises: 0 } };
  }

  function readQueryLang() {
    try {
      var search = window.location && window.location.search ? window.location.search : "";
      if (!search) return null;
      var match = /[?&]lang=([^&#]+)/.exec(search);
      return match ? decodeURIComponent(match[1]).trim().toLowerCase() : null;
    } catch (error) {
      return null;
    }
  }

  var initialQueryLang = readQueryLang();
  if (Languages && initialQueryLang && Languages.isValid(initialQueryLang)) {
    Storage.setLanguage(initialQueryLang);
  }
  if (Languages) {
    Languages.setActive(Storage.getLanguage());
  }

  var initialReaderDraft = TextReader ? TextReader.loadDraft(activeLangId()) : "";

  var State = {
    session: null,
    dict: { query: "", classFilter: "all", categoryFilter: "all", limit: 80, classesQuery: "" },
    reader: { text: initialReaderDraft, mode: initialReaderDraft.trim() ? "read" : "edit", checkLexicon: true, poetry: false, activeDiagId: null },
    widget: { open: false, query: "" },
    themePickerOpen: false,
    themePickerTab: "theme",
    langPickerOpen: false,
    authReady: false,
    cloudReady: false,
    user: null,
    login: { loading: false, errorMsg: "", errorCode: "" },
    lastHash: null,
    pendingScroll: null,
    skipLeaveGuard: false,
    suppressHashChange: false
  };

  var view = document.getElementById("view");
  var themeButton = document.getElementById("theme-toggle");
  var themePickerEl = document.getElementById("theme-picker");
  var langToggleEl = document.getElementById("lang-toggle");
  var langToggleLabelEl = document.getElementById("lang-toggle-label");
  var mobileLangBarEl = document.getElementById("mobile-lang-bar");
  var mobileLangToggleEl = document.getElementById("mobile-lang-toggle");
  var mobileLangToggleLabelEl = document.getElementById("mobile-lang-toggle-label");
  var langPickerEl = document.getElementById("lang-picker");
  var brandLinkEl = document.getElementById("brand-link");
  var brandLogoEl = document.getElementById("brand-logo");
  var mobileBrandLinkEl = document.getElementById("mobile-brand-link");
  var mobileBrandLogoEl = document.getElementById("mobile-brand-logo");
  var faviconEl = document.getElementById("favicon-link");
  var footerNoteEl = document.getElementById("footer-note");
  var themeColorMeta = document.getElementById("theme-color-meta");
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  var widgetToggle = document.getElementById("dict-widget-toggle");
  var widgetPanel = document.getElementById("dict-widget");
  var widgetClose = document.getElementById("dict-widget-close");
  var widgetSearch = document.getElementById("dict-widget-search");
  var widgetResults = document.getElementById("dict-widget-results");
  var widgetKeyboardHost = document.getElementById("dict-widget-keyboard");
  var widgetKbToggle = document.getElementById("dict-widget-kb-toggle");
  var exerciseKbDock = document.getElementById("exercise-kb-dock");
  var exerciseKbHost = document.getElementById("exercise-kb-host");
  var exerciseKbLabel = document.getElementById("exercise-kb-label");
  var exerciseKbNext = document.getElementById("exercise-kb-next");
  var exerciseKbToggle = document.getElementById("exercise-kb-toggle");
  var exerciseKbHide = document.getElementById("exercise-kb-hide");
  var wordLookupPopup = document.getElementById("word-lookup-popup");
  var classTooltipEl = document.getElementById("class-tooltip");
  var confirmBackdrop = document.getElementById("confirm-backdrop");
  var confirmDialogEl = document.getElementById("confirm-dialog");
  var mainNav = document.getElementById("main-nav");
  var syncErrorPopup = document.getElementById("sync-error-popup");
  var syncErrorMessage = document.getElementById("sync-error-message");
  var syncErrorClose = document.getElementById("sync-error-close");
  var topbarEl = document.getElementById("topbar");

  var initialWords = activeWords();
  var wordLookup = window.GlobasaWordLookup && wordLookupPopup ?
    window.GlobasaWordLookup.attach({
      view: view,
      popup: wordLookupPopup,
      entries: initialWords.entries,
      formatGloss: Views.gloss,
      formatClass: window.GlobasaWordClasses ? function (code) {
        var pack = activeLang();
        return window.GlobasaWordClasses.describe(code, activeWords(), pack && pack.wordClasses).name;
      } : null,
      escapeHtml: Views.esc,
      isEnabled: function () { return Storage.getWordLookup(); },
      resolveDerived: TextReader ? function (key) {
        return TextReader.decomposeWord(key, TextReader.defaultIndex());
      } : null
    }) : null;

  var classTooltip = window.GlobasaWordClasses && classTooltipEl ?
    window.GlobasaWordClasses.attachTooltip({
      view: view,
      tooltip: classTooltipEl,
      words: initialWords,
      config: activeLang() && activeLang().wordClasses,
      getWords: activeWords,
      getConfig: function () {
        var pack = activeLang();
        return pack && pack.wordClasses ? pack.wordClasses : null;
      },
      escapeHtml: Views.esc
    }) : null;

  var confirmDialog = window.GlobasaDialog && confirmBackdrop && confirmDialogEl ?
    window.GlobasaDialog.attach({
      backdrop: confirmBackdrop,
      dialog: confirmDialogEl,
      escapeHtml: Views.esc
    }) : null;

  var widgetKb = window.GlobasaWidgetKeyboard && widgetPanel && widgetSearch && widgetKeyboardHost && widgetKbToggle ?
    window.GlobasaWidgetKeyboard.attach({
      panel: widgetPanel,
      input: widgetSearch,
      host: widgetKeyboardHost,
      toggleBtn: widgetKbToggle,
      isEnabled: function () { return Storage.getCustomKeyboard(); },
      onQueryChange: function (value) {
        State.widget.query = value;
        renderWidgetResults();
      }
    }) : null;

  var exerciseKb = window.GlobasaWidgetKeyboard && window.GlobasaWidgetKeyboard.attachExercise &&
    exerciseKbDock && exerciseKbHost ?
    window.GlobasaWidgetKeyboard.attachExercise({
      dock: exerciseKbDock,
      host: exerciseKbHost,
      labelEl: exerciseKbLabel,
      nextBlankBtn: exerciseKbNext,
      toggleBtn: exerciseKbToggle,
      hideBtn: exerciseKbHide,
      isEnabled: function () { return Storage.getCustomKeyboard(); }
    }) : null;

  function applyCustomKeyboardSetting() {
    var enabled = Storage.getCustomKeyboard();
    if (widgetKb && typeof widgetKb.setEnabled === "function") widgetKb.setEnabled(enabled);
    if (exerciseKb && typeof exerciseKb.setEnabled === "function") exerciseKb.setEnabled(enabled);
  }

  function syncExerciseKbSuspension() {
    if (!exerciseKb) return;
    exerciseKb.setSuspended(Boolean(State.widget.open || State.themePickerOpen || State.langPickerOpen));
  }

  function syncExerciseKeyboard(route) {
    if (!exerciseKb) return;
    if (!route || route.view !== "exercise") {
      exerciseKb.deactivate();
      return;
    }
    var session = State.session;
    var concept = conceptFor(route.id);
    if (!session || !concept || session.conceptId !== concept.id || session.submitted) {
      exerciseKb.deactivate();
      return;
    }
    var raw = concept.exercises[session.index];
    var current = raw ? Engine.instance(session, raw) : null;
    var isGlobasa = window.GlobasaWidgetKeyboard && window.GlobasaWidgetKeyboard.isGlobasaTextExercise
      ? window.GlobasaWidgetKeyboard.isGlobasaTextExercise(current)
      : false;
    if (!isGlobasa) {
      exerciseKb.deactivate();
      return;
    }
    var inputs = view.querySelectorAll('[data-globasa-input="true"]:not([disabled])');
    if (!inputs.length) {
      exerciseKb.deactivate();
      return;
    }
    exerciseKb.activate(inputs, document.getElementById("exercise-kb-inline-toggle"));
    syncExerciseKbSuspension();
  }

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toastEl.classList.remove("show"); }, 2400);
  }

  function renderWidgetResults() {
    if (!widgetResults) return;
    widgetResults.innerHTML = Views.dictionaryWidget(State.widget.query);
  }

  var LEAVE_MESSAGE = "Leave this lesson run? Your answers from this attempt will be discarded.";

  /* A run that has answers recorded but has not reached the results screen. */
  function activeRun() {
    var route = parseRoute();
    if (route.view !== "exercise") return null;
    var session = State.session;
    if (!session || session.conceptId !== route.id || session.finished) return null;
    if (!session.results || Object.keys(session.results).length === 0) return null;
    return session;
  }

  function goesToSameRun(hash) {
    var match = /^#\/exercise\/([^/]+)/.exec(hash || "");
    if (!match || !State.session) return false;
    try {
      return decodeURIComponent(match[1]) === State.session.conceptId;
    } catch (error) {
      return false;
    }
  }

  function confirmLeaveRun(onConfirm, onCancel) {
    if (!activeRun()) {
      if (typeof onConfirm === "function") onConfirm();
      return;
    }
    var leave = function () {
      State.session = null;
      if (typeof onConfirm === "function") onConfirm();
    };
    if (!confirmDialog) {
      if (window.confirm(LEAVE_MESSAGE)) leave();
      else if (typeof onCancel === "function") onCancel();
      return;
    }
    if (State.langPickerOpen) setLangPickerOpen(false);
    if (State.themePickerOpen) setThemePickerOpen(false);
    confirmDialog.confirm({
      tone: "danger",
      title: "Leave this lesson run?",
      message: "Your answers from this attempt will be discarded.",
      confirmLabel: "Leave run",
      cancelLabel: "Cancel",
      onConfirm: leave,
      onCancel: onCancel
    });
  }

  function answerTextControl() {
    return view.querySelector("#translation-input") || view.querySelector(".blank-input");
  }

  function setWidgetOpen(open, focusInput, restoreFocus) {
    var wasOpen = State.widget.open;
    State.widget.open = Boolean(open);
    if (widgetToggle) widgetToggle.setAttribute("aria-expanded", State.widget.open ? "true" : "false");
    if (widgetPanel) widgetPanel.hidden = !State.widget.open;
    if (State.widget.open) {
      if (wordLookup) wordLookup.close();
      if (State.themePickerOpen) setThemePickerOpen(false);
      if (State.langPickerOpen) setLangPickerOpen(false);
      if (!wasOpen) {
        var active = document.activeElement;
        State.widget.returnFocus = active && active !== document.body && active !== widgetToggle && !widgetPanel.contains(active) ? active : null;
        State.widget.query = "";
        if (widgetSearch) widgetSearch.value = "";
      }
      if (widgetKb) widgetKb.onOpen();
      syncExerciseKbSuspension();
      renderWidgetResults();
      if (!wasOpen && widgetResults) widgetResults.scrollTop = 0;
      if (focusInput && widgetSearch && !(widgetKb && widgetKb.isCustomActive())) {
        try { widgetSearch.focus({ preventScroll: true }); } catch (error) { widgetSearch.focus(); }
      }
      return;
    }
    State.widget.query = "";
    if (widgetSearch) widgetSearch.value = "";
    if (widgetKb) {
      widgetKb.syncValue("");
      widgetKb.onClose();
    }
    syncExerciseKbSuspension();
    if (wasOpen && restoreFocus) {
      var target = State.widget.returnFocus;
      if (widgetKb && widgetKb.isMobile()) {
        if (target && isTextEntry(target)) target = null;
        if (target && (!document.contains(target) || target.disabled)) target = null;
        if (!target && document.activeElement && widgetPanel.contains(document.activeElement) && typeof document.activeElement.blur === "function") {
          document.activeElement.blur();
        }
      } else if (!target || !document.contains(target) || target.disabled) {
        target = answerTextControl() || widgetToggle;
      }
      if (target) {
        try { target.focus({ preventScroll: true }); } catch (error) { target.focus(); }
      }
    }
    if (wasOpen) State.widget.returnFocus = null;
  }

  /* The widget only exists in lesson context; leaving it closes the panel. */
  function syncWidgetVisibility(route) {
    var inLesson = route.view === "lesson" || route.view === "reading" || route.view === "exercise";
    if (widgetToggle) widgetToggle.hidden = !inLesson;
    if (!inLesson && State.widget.open) setWidgetOpen(false);
  }

  /* Label the dictionary shortcut the way the current keyboard spells it (see Views.shortcutLabel). */
  function applyShortcutLabels() {
    var label = Views.shortcutLabel();
    if (widgetToggle) widgetToggle.setAttribute("title", "Dictionary (" + label + ")");
    var chip = document.querySelector(".dict-widget-kbd");
    if (chip) chip.textContent = label;
  }

  function isTextEntry(element) {
    if (!element) return false;
    if (element.isContentEditable) return true;
    if (element.tagName === "TEXTAREA") return true;
    if (element.tagName === "INPUT") {
      var type = (element.getAttribute("type") || "text").toLowerCase();
      return ["text", "search", "email", "password", "number", "url", "tel"].indexOf(type) !== -1;
    }
    return false;
  }

  function submitCurrentForm() {
    var form = document.getElementById("answer-form");
    if (!form) return;
    if (typeof form.requestSubmit === "function") form.requestSubmit();
    else submitAnswer(form);
  }

  /* Put the caret straight into text entry so typing works; MCQ choices are reachable with 1–5. */
  function focusAnswerControl() {
    var session = State.session;
    if (!session || session.submitted) return;
    if (State.widget.open) return;
    if (widgetPanel && widgetPanel.contains(document.activeElement)) return;
    if (exerciseKb && exerciseKb.isCustomActive()) return;
    var target = view.querySelector("#translation-input") || view.querySelector(".blank-input");
    if (!target) return;
    try { target.focus({ preventScroll: true }); } catch (error) { target.focus(); }
  }

  function prefersDarkScheme() {
    return Boolean(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }

  function currentThemeInfo() {
    var setting = Storage.getTheme();
    var resolved = Themes.resolve(setting, prefersDarkScheme());
    return { setting: setting, resolved: resolved };
  }

  function currentFontInfo() {
    var setting = Storage.getFont();
    var customFont = Storage.getCustomFont();
    var resolved = Fonts.resolve(setting, customFont);
    return { setting: setting, customFont: customFont, resolved: resolved };
  }

  function currentBackgroundInfo() {
    var setting = Storage.getBackground();
    var resolved = Backgrounds.resolve(setting);
    return { setting: setting, resolved: resolved };
  }

  function renderThemePicker() {
    if (!themePickerEl || !State.themePickerOpen) return;
    if (State.themePickerTab === "font" && Fonts && Fonts.loadPreviews) {
      Fonts.loadPreviews();
    }
    var themeInfo = currentThemeInfo();
    var fontInfo = currentFontInfo();
    var bgInfo = currentBackgroundInfo();
    themePickerEl.innerHTML = Views.themePicker(themeInfo.setting, themeInfo.resolved, {
      tab: State.themePickerTab,
      font: fontInfo.setting,
      customFont: fontInfo.customFont,
      background: bgInfo.setting
    });
  }

  function syncAppearanceResetState() {
    var btn = document.getElementById("settings-reset-appearance");
    if (!btn) return;
    var atDefault = Storage.getTheme() === "auto" &&
      Storage.getFont() === "default" &&
      !Storage.getCustomFont() &&
      Storage.getBackground() === "empty";
    btn.disabled = atDefault;
  }

  function syncThemePickerUI(info) {
    if (themePickerEl && State.themePickerOpen && State.themePickerTab === "theme") {
      renderThemePicker();
    }
    var settingsHost = document.getElementById("settings-theme-host");
    if (settingsHost) {
      settingsHost.innerHTML = Views.themeGrid(info.setting, info.resolved);
    }
    syncAppearanceResetState();
  }

  function syncFontUI(info) {
    if (themePickerEl && State.themePickerOpen && State.themePickerTab === "font") {
      renderThemePicker();
    }
    var settingsHost = document.getElementById("settings-font-host");
    if (settingsHost) {
      settingsHost.innerHTML = Views.fontGrid(info.setting, info.customFont);
    }
    syncAppearanceResetState();
  }

  function syncBackgroundUI(info) {
    if (themePickerEl && State.themePickerOpen && State.themePickerTab === "background") {
      renderThemePicker();
    }
    var settingsHost = document.getElementById("settings-bg-host");
    if (settingsHost) {
      settingsHost.innerHTML = Views.backgroundGrid(info.setting);
    }
    syncAppearanceResetState();
  }

  function resetAppearance(fromPicker) {
    Storage.resetAppearance();
    applyTheme();
    applyFont();
    applyBackground();
    if (fromPicker && State.themePickerOpen && themePickerEl) {
      renderThemePicker();
      var closeBtn = themePickerEl.querySelector("#theme-picker-close");
      if (closeBtn) {
        try { closeBtn.focus({ preventScroll: true }); } catch (error) { closeBtn.focus(); }
      }
    }
    toast("Appearance reset to defaults.");
  }

  function confirmResetAppearance(fromPicker) {
    if (!confirmDialog) {
      resetAppearance(fromPicker);
      return;
    }
    var defaultFontObj = Fonts && Fonts.get ? Fonts.get(Fonts.DEFAULT_FONT) : null;
    var defaultFontName = defaultFontObj ? defaultFontObj.name : "Reading Sans";
    confirmDialog.confirm({
      tone: "info",
      title: "Reset appearance?",
      message: "Your theme will return to your device default, the font will switch back to " + defaultFontName + ", and the background pattern will be cleared.",
      confirmLabel: "Reset appearance",
      cancelLabel: "Cancel",
      onConfirm: function () { resetAppearance(fromPicker); }
    });
  }

  function confirmSignOut() {
    if (!confirmDialog) {
      signOut();
      return;
    }
    confirmDialog.confirm({
      tone: "info",
      title: "Sign out?",
      message: "You'll need to sign in again to continue practising and access your saved progress.",
      confirmLabel: "Sign out",
      cancelLabel: "Cancel",
      onConfirm: signOut
    });
  }

  function confirmResetProgress() {
    var langId = activeLangId();
    var langName = activeLangName();
    var runReset = function () {
      Storage.resetLanguage(langId);
      State.session = null;
      renderRoute();
      toast(langName + " progress reset.");
    };
    if (!confirmDialog) {
      if (window.confirm("Reset every " + langName + " lesson score and completed exercise? This cannot be undone.")) runReset();
      return;
    }
    confirmDialog.confirm({
      tone: "danger",
      title: "Reset " + langName + " progress?",
      message: "This permanently clears every " + langName + " lesson score, completed exercise, and review schedule. Other languages and app settings are kept.",
      requireText: langId,
      confirmLabel: "Reset " + langName + " progress",
      cancelLabel: "Cancel",
      onConfirm: runReset
    });
  }

  function applyTheme() {
    var info = currentThemeInfo();
    document.documentElement.setAttribute("data-theme", info.resolved.id);
    document.documentElement.setAttribute("data-color-scheme", info.resolved.scheme);
    if (themeColorMeta) themeColorMeta.setAttribute("content", info.resolved.metaColor);
    syncThemePickerUI(info);
  }

  function applyFont() {
    if (!Fonts) return;
    var info = currentFontInfo();
    document.documentElement.setAttribute("data-font", info.resolved.id);
    if (info.resolved.id === "custom" && info.resolved.customName) {
      document.documentElement.style.setProperty("--sans", info.resolved.sans);
      document.documentElement.style.setProperty("--serif", info.resolved.serif);
    } else {
      document.documentElement.style.removeProperty("--sans");
      document.documentElement.style.removeProperty("--serif");
      if (Fonts.loadFont) Fonts.loadFont(info.resolved.id);
    }
    syncFontUI(info);
  }

  function applyBackground() {
    if (!Backgrounds) return;
    var info = currentBackgroundInfo();
    document.documentElement.setAttribute("data-bg", info.resolved.id);
    syncBackgroundUI(info);
  }

  function selectTheme(themeId, focusContainer) {
    if (!Themes.isValid(themeId)) return;
    Storage.setTheme(themeId);
    applyTheme();
    if (focusContainer) {
      var selector = '[data-action="select-theme"][data-theme-id="' + themeId + '"]';
      var nextBtn = focusContainer.querySelector(selector);
      if (nextBtn) {
        try { nextBtn.focus({ preventScroll: true }); } catch (error) { nextBtn.focus(); }
      }
    }
  }

  function selectFont(fontId, focusContainer) {
    if (!Fonts || !Fonts.isValid(fontId) || fontId === "custom") return;
    if (Storage.getCustomFont()) Storage.setCustomFont("");
    Storage.setFont(fontId);
    applyFont();
    if (focusContainer) {
      var selector = '[data-action="select-font"][data-font-id="' + fontId + '"]';
      var nextBtn = focusContainer.querySelector(selector);
      if (nextBtn) {
        try { nextBtn.focus({ preventScroll: true }); } catch (error) { nextBtn.focus(); }
      }
    }
  }

  function selectBackground(bgId, focusContainer) {
    if (!Backgrounds || !Backgrounds.isValid(bgId)) return;
    Storage.setBackground(bgId);
    applyBackground();
    if (focusContainer) {
      var selector = '[data-action="select-bg"][data-bg-id="' + bgId + '"]';
      var nextBtn = focusContainer.querySelector(selector);
      if (nextBtn) {
        try { nextBtn.focus({ preventScroll: true }); } catch (error) { nextBtn.focus(); }
      }
    }
  }

  function clearCustomFont(focusContainer) {
    if (!Fonts) return;
    var wasCustom = Storage.getFont() === "custom" || Boolean(Storage.getCustomFont());
    Storage.setCustomFont("");
    if (Storage.getFont() === "custom" || (wasCustom && Storage.getFont() !== Fonts.DEFAULT_FONT)) {
      Storage.setFont(Fonts.DEFAULT_FONT);
      applyFont();
      var defaultFont = Fonts.get(Fonts.DEFAULT_FONT);
      toast("Restored " + (defaultFont ? defaultFont.name : "Reading Sans") + " font.");
    } else if (focusContainer) {
      var draftInput = focusContainer.querySelector(".font-custom-input");
      if (draftInput) draftInput.value = "";
      var draftClear = focusContainer.querySelector(".font-custom-clear");
      if (draftClear) draftClear.hidden = true;
    }
    if (focusContainer) {
      var input = focusContainer.querySelector(".font-custom-input");
      if (input) {
        try { input.focus({ preventScroll: true }); } catch (error) { input.focus(); }
      }
    }
  }

  function applyCustomFont(rawName, focusContainer) {
    if (!Fonts) return;
    var clean = Fonts.sanitizeCustomName(rawName);
    if (!clean) {
      Storage.setCustomFont("");
      Storage.setFont(Fonts.DEFAULT_FONT);
      applyFont();
      var fallbackFont = Fonts.get(Fonts.DEFAULT_FONT);
      toast("Restored " + (fallbackFont ? fallbackFont.name : "Reading Sans") + " font.");
      if (focusContainer) {
        var emptyInput = focusContainer.querySelector(".font-custom-input");
        if (emptyInput) {
          try { emptyInput.focus({ preventScroll: true }); } catch (error) { emptyInput.focus(); }
        }
      }
      return;
    }
    Storage.setCustomFont(clean);
    Storage.setFont("custom");
    applyFont();
    toast('Using local font "' + clean + '".');
    if (focusContainer) {
      var clearBtn = focusContainer.querySelector(".font-custom-clear");
      if (clearBtn) {
        try { clearBtn.focus({ preventScroll: true }); } catch (error) { clearBtn.focus(); }
      }
    }
  }

  function handleCustomFontInput(inputEl, focusContainer) {
    if (!inputEl || inputEl.readOnly) return;
    var field = inputEl.closest ? inputEl.closest(".font-custom-field") : null;
    var clearBtn = field ? field.querySelector(".font-custom-clear") : null;
    if (clearBtn) clearBtn.hidden = !inputEl.value.length;
    if (!inputEl.value.trim() && Storage.getFont() === "custom") {
      clearCustomFont(focusContainer);
    }
  }

  function setThemePickerOpen(open, restoreFocus) {
    if (!themePickerEl) return;
    State.themePickerOpen = Boolean(open);
    themePickerEl.hidden = !State.themePickerOpen;
    if (themeButton) themeButton.setAttribute("aria-expanded", State.themePickerOpen ? "true" : "false");
    syncExerciseKbSuspension();
    if (State.themePickerOpen) {
      if (State.langPickerOpen) setLangPickerOpen(false);
      if (wordLookup) wordLookup.close();
      if (State.widget.open) setWidgetOpen(false);
      renderThemePicker();
      var target = themePickerEl.querySelector('[data-action="select-theme"].is-active') ||
        themePickerEl.querySelector('[data-action="select-font"].is-active') ||
        themePickerEl.querySelector('[data-action="select-bg"].is-active') ||
        themePickerEl.querySelector("#theme-picker-close");
      if (target) {
        try { target.focus({ preventScroll: true }); } catch (error) { target.focus(); }
      }
    } else if (restoreFocus && themeButton && themeButton.offsetParent !== null) {
      try { themeButton.focus({ preventScroll: true }); } catch (error) { themeButton.focus(); }
    }
  }

  function renderLangPicker() {
    if (!langPickerEl || typeof Views.languagePicker !== "function") return;
    langPickerEl.innerHTML = Views.languagePicker();
  }

  function setLangPickerOpen(open, restoreFocus) {
    if (!langPickerEl) return;
    var allow = Boolean(open && Languages && Languages.hasMultiple());
    State.langPickerOpen = allow;
    langPickerEl.hidden = !allow;
    if (langToggleEl) langToggleEl.setAttribute("aria-expanded", allow ? "true" : "false");
    if (mobileLangToggleEl) mobileLangToggleEl.setAttribute("aria-expanded", allow ? "true" : "false");
    syncExerciseKbSuspension();
    if (allow) {
      if (State.themePickerOpen) setThemePickerOpen(false);
      if (wordLookup) wordLookup.close();
      if (State.widget.open) setWidgetOpen(false);
      renderLangPicker();
      var target = langPickerEl.querySelector('[data-action="select-language"].is-active') ||
        langPickerEl.querySelector("#lang-picker-close");
      if (target) {
        try { target.focus({ preventScroll: true }); } catch (error) { target.focus(); }
      }
    } else if (restoreFocus) {
      var trigger = (langToggleEl && langToggleEl.offsetParent !== null) ? langToggleEl : mobileLangToggleEl;
      if (trigger && trigger.offsetParent !== null) {
        try { trigger.focus({ preventScroll: true }); } catch (error) { trigger.focus(); }
      }
    }
  }

  function syncLanguageChrome() {
    var pack = activeLang();
    var langId = activeLangId();
    var langName = activeLangName();
    var multi = Boolean(Languages && Languages.hasMultiple());
    var signedIn = Boolean(State.user);
    var defaultHref = (pack && pack.defaultRoute) ? pack.defaultRoute : "#/";
    var logoSrc = (pack && pack.logo) ? pack.logo : "globasa.svg";
    var words = activeWords();

    document.documentElement.setAttribute("data-lang", langId);

    if (brandLinkEl) {
      brandLinkEl.setAttribute("href", defaultHref);
      brandLinkEl.setAttribute("aria-label", "Globayu — " + langName);
    }
    if (brandLogoEl && brandLogoEl.getAttribute("src") !== logoSrc) {
      brandLogoEl.setAttribute("src", logoSrc);
    }
    if (mobileBrandLinkEl) {
      mobileBrandLinkEl.setAttribute("href", defaultHref);
      mobileBrandLinkEl.setAttribute("aria-label", "Globayu — " + langName);
    }
    if (mobileBrandLogoEl && mobileBrandLogoEl.getAttribute("src") !== logoSrc) {
      mobileBrandLogoEl.setAttribute("src", logoSrc);
    }
    if (faviconEl && faviconEl.getAttribute("href") !== logoSrc) {
      faviconEl.setAttribute("href", logoSrc);
    }

    if (langToggleEl) langToggleEl.hidden = !(multi && signedIn);
    if (langToggleLabelEl) langToggleLabelEl.textContent = langName;
    if (langToggleEl) langToggleEl.setAttribute("aria-label", "Learning language: " + langName);

    if (mobileLangBarEl) mobileLangBarEl.hidden = !(multi && signedIn);
    if (mobileLangToggleLabelEl) mobileLangToggleLabelEl.textContent = langName;
    if (mobileLangToggleEl) mobileLangToggleEl.setAttribute("aria-label", "Learning language: " + langName);
    document.body.classList.toggle("has-mobile-lang-bar", Boolean(multi && signedIn));

    if (mainNav) {
      var navLinks = mainNav.querySelectorAll("a[data-nav]");
      var visibleCount = 0;
      for (var i = 0; i < navLinks.length; i += 1) {
        var link = navLinks[i];
        var key = link.getAttribute("data-nav");
        var show = Languages ? Languages.navVisible(key, langId) : true;
        link.hidden = !show;
        if (show) visibleCount += 1;
      }
      if (topbarEl && topbarEl.style && topbarEl.style.setProperty) {
        topbarEl.style.setProperty("--nav-count", String(Math.max(1, visibleCount)));
      }
    }

    if (footerNoteEl && typeof Views.footerNote === "function") {
      footerNoteEl.innerHTML = Views.footerNote();
    }
    if (widgetSearch) {
      widgetSearch.setAttribute("placeholder", "Search " + langName + " or English…");
    }
    if (exerciseKbLabel) {
      exerciseKbLabel.textContent = langName;
    }

    if (wordLookup && typeof wordLookup.setEntries === "function") {
      wordLookup.setEntries(words.entries || []);
    }
    if (classTooltip && typeof classTooltip.setWords === "function") {
      classTooltip.setWords(words, pack && pack.wordClasses ? pack.wordClasses : null);
    }
    if (State.langPickerOpen) renderLangPicker();
  }

  function applyLanguageSwitch(langId) {
    Storage.setLanguage(langId);
    Languages.setActive(langId);
    State.session = null;
    State.dict = { query: "", classFilter: "all", categoryFilter: "all", limit: 80, classesQuery: "" };
    if (TextReader) {
      var draft = TextReader.loadDraft(langId);
      State.reader.text = draft;
      State.reader.mode = draft.trim() ? "read" : "edit";
      State.reader.activeDiagId = null;
    }
    if (State.widget.open) setWidgetOpen(false);
    if (classTooltip) classTooltip.close();
    if (wordLookup) wordLookup.close();
    setLangPickerOpen(false);
    syncLanguageChrome();

    var currentRoute = parseRoute();
    var targetRoute = Languages.routeOnLanguageSwitch
      ? Languages.routeOnLanguageSwitch(currentRoute, langId)
      : (!Languages.routeAllowed(currentRoute.view, langId) ? Languages.defaultRouteFor(langId) : null);
    if (targetRoute && window.location.hash !== targetRoute) {
      State.skipLeaveGuard = true;
      window.location.hash = targetRoute;
    } else {
      renderRoute();
    }
    toast("Switched to " + activeLangName() + ".");
  }

  function selectLanguage(langId) {
    if (!Languages || !Languages.isValid(langId)) return;
    if (langId === activeLangId()) {
      setLangPickerOpen(false, true);
      return;
    }
    confirmLeaveRun(function () {
      applyLanguageSwitch(langId);
    });
  }

  function authEnabled() {
    return Boolean(Firebase && Firebase.isConfigured && Firebase.isConfigured());
  }

  function showSyncError(message) {
    if (!syncErrorPopup) return;
    if (syncErrorMessage) {
      syncErrorMessage.textContent = message || "Could not sync progress to the cloud.";
    }
    syncErrorPopup.hidden = false;
  }

  function hideSyncError() {
    if (!syncErrorPopup) return;
    syncErrorPopup.hidden = true;
  }

  function isVirtualKeyboardInput(element) {
    if (!isTextEntry(element)) return false;
    if (element.readOnly || element.disabled) return false;
    return element.getAttribute("inputmode") !== "none";
  }

  function isCoarseMobile() {
    return Boolean(window.matchMedia && window.matchMedia("(max-width: 700px) and (pointer: coarse)").matches);
  }

  var kbOrientation = window.innerWidth > window.innerHeight ? "land" : "port";
  var kbBaselineHeight = window.innerHeight;
  var kbSawViewportShrink = false;
  var kbUserInputFocus = false;
  var lastInputPointerTs = 0;
  var kbBlurTimer = null;

  function syncKeyboardVisibility() {
    var orient = window.innerWidth > window.innerHeight ? "land" : "port";
    if (orient !== kbOrientation) {
      kbOrientation = orient;
      kbBaselineHeight = window.innerHeight;
      kbSawViewportShrink = false;
    }

    var active = document.activeElement;
    var inputFocused = isVirtualKeyboardInput(active);
    if (!inputFocused || window.innerHeight > kbBaselineHeight) {
      kbBaselineHeight = Math.max(kbBaselineHeight, window.innerHeight);
    }

    if (!State.user || !isCoarseMobile()) {
      document.body.classList.remove("is-keyboard-open");
      return;
    }

    var vvH = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    var inset = Math.max(window.innerHeight - vvH, kbBaselineHeight - vvH);
    var open;
    if (inset > 140) {
      kbSawViewportShrink = true;
      open = true;
    } else if (kbSawViewportShrink && inset <= 100) {
      open = false;
      kbUserInputFocus = false;
    } else {
      open = Boolean(kbUserInputFocus && inputFocused);
    }
    document.body.classList.toggle("is-keyboard-open", open);
  }

  function updateChrome() {
    var signedIn = Boolean(State.user);
    if (mainNav) mainNav.hidden = !signedIn;
    if (topbarEl) topbarEl.classList.toggle("is-nav-hidden", !signedIn);
    document.body.classList.toggle("has-bottom-nav", signedIn);
    syncLanguageChrome();
    syncKeyboardVisibility();
  }

  function signOut() {
    if (!Firebase || !Firebase.signOutUser) return;
    Storage.flushCloudSave().then(function () {
      return Firebase.signOutUser();
    }).catch(function (error) {
      toast(error && error.message ? error.message : "Sync failed. Sign out blocked.");
    });
  }

  function renderLogin() {
    if (confirmDialog && confirmDialog.isOpen()) confirmDialog.close(false);
    if (State.themePickerOpen) setThemePickerOpen(false);
    if (State.langPickerOpen) setLangPickerOpen(false);
    if (widgetToggle) widgetToggle.hidden = true;
    if (State.widget.open) setWidgetOpen(false);
    if (exerciseKb) exerciseKb.deactivate();
    if (wordLookup) wordLookup.close();
    view.innerHTML = Views.login({
      isLoading: State.login.loading,
      errorMsg: State.login.errorMsg,
      errorCode: State.login.errorCode,
      configMissing: !authEnabled()
    });
    document.title = "Sign in · Globayu";
    if (State.lastHash !== window.location.hash) {
      State.lastHash = window.location.hash;
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    window.setTimeout(function () {
      var email = document.getElementById("login-email");
      if (!email) return;
      try { email.focus({ preventScroll: true }); } catch (error) { email.focus(); }
    }, 10);
  }

  function renderLoading(label) {
    if (exerciseKb) exerciseKb.deactivate();
    view.innerHTML =
      '<div class="app-loading" role="status" aria-live="polite">' +
        '<span class="app-spinner" aria-hidden="true"></span>' +
        '<p class="app-loading-text">' + Views.esc(label || "Loading…") + '</p>' +
      '</div>';
  }

  function handleAuthState(user) {
    State.user = user || null;
    State.authReady = true;
    State.session = null;
    State.login.loading = false;
    State.login.errorMsg = "";
    State.login.errorCode = "";
    updateChrome();

    if (!State.user) {
      State.cloudReady = true;
      hideSyncError();
      Storage.clearCloudSession().catch(function () {});
      renderRoute();
      return;
    }

    State.cloudReady = false;
    renderLoading("Loading your progress…");
    Storage.initCloudSync(State.user.uid).then(function () {
      State.cloudReady = true;
      if (Languages) Languages.setActive(Storage.getLanguage());
      if (TextReader) {
        var syncedDraft = TextReader.loadDraft(activeLangId());
        State.reader.text = syncedDraft;
        State.reader.mode = syncedDraft.trim() ? "read" : "edit";
        State.reader.activeDiagId = null;
      }
      applyTheme();
      applyFont();
      applyBackground();
      applyCustomKeyboardSetting();
      syncLanguageChrome();
      renderRoute();
    }).catch(function (error) {
      State.cloudReady = true;
      if (Languages) Languages.setActive(Storage.getLanguage());
      if (TextReader) {
        var fallbackDraft = TextReader.loadDraft(activeLangId());
        State.reader.text = fallbackDraft;
        State.reader.mode = fallbackDraft.trim() ? "read" : "edit";
        State.reader.activeDiagId = null;
      }
      applyTheme();
      applyFont();
      applyBackground();
      applyCustomKeyboardSetting();
      syncLanguageChrome();
      showSyncError(error && error.message ? error.message : "Could not load cloud progress.");
      renderRoute();
    });
  }

  function submitLogin(form) {
    if (!authEnabled() || !Firebase || !Firebase.signIn) {
      State.login.errorMsg = "Firebase is not configured.";
      State.login.errorCode = "";
      renderLogin();
      return;
    }

    var emailInput = form.querySelector("#login-email");
    var passwordInput = form.querySelector("#login-password");
    var email = emailInput ? emailInput.value.trim() : "";
    var password = passwordInput ? passwordInput.value : "";
    if (!email || !password) {
      State.login.errorMsg = "Enter both email and password.";
      State.login.errorCode = "";
      renderLogin();
      return;
    }

    State.login.loading = true;
    State.login.errorMsg = "";
    State.login.errorCode = "";
    renderLogin();
    Firebase.signIn(email, password).then(function () {
      /* A fresh sign-in starts at the active language's home route. */
      var homeHash = Languages ? Languages.defaultRouteFor() : "#/";
      if (window.location.hash !== homeHash) window.location.hash = homeHash;
    }).catch(function (error) {
      State.login.loading = false;
      State.login.errorCode = error && error.code ? error.code : "";
      State.login.errorMsg = error && error.message ? error.message : "Sign-in failed.";
      renderLogin();
    });
  }

  /* A review run is a synthetic concept that only exists while the run is live. */
  function conceptFor(conceptId) {
    var session = State.session;
    if (session && session.concept && session.concept.id === conceptId) return session.concept;
    return activeCurriculum().byId[conceptId] || null;
  }

  function reviewOrder(concept) {
    return concept.exercises.map(function (exercise) { return exercise.id; });
  }

  function parseRoute() {
    var raw = (window.location.hash || "#/").replace(/^#/, "");
    var parts = raw.split("/").filter(function (part) { return part.length > 0; });
    if (!parts.length) return { view: "dashboard" };
    if (parts[0] === "area" && parts[1]) return { view: "area", id: decodeURIComponent(parts[1]) };
    if (parts[0] === "lesson" && parts[1]) return { view: "lesson", id: decodeURIComponent(parts[1]) };
    if (parts[0] === "reading" && parts[1]) return { view: "reading", id: decodeURIComponent(parts[1]) };
    if (parts[0] === "exercise" && parts[1]) {
      var index = parseInt(parts[2], 10);
      return { view: "exercise", id: decodeURIComponent(parts[1]), index: isNaN(index) ? 0 : index };
    }
    if (parts[0] === "results" && parts[1]) return { view: "results", id: decodeURIComponent(parts[1]) };
    if (parts[0] === "grammar") {
      return { view: "grammar", chapter: parts[1] ? decodeURIComponent(parts[1]) : null };
    }
    /* The tense lab is a chapter of the grammar section. */
    if (parts[0] === "tenses") return { view: "grammar", chapter: "tenses" };
    if (parts[0] === "dictionary") {
      if (parts[1] === "classes" && parts.length === 2) return { view: "dictionary-classes" };
      if (parts.length === 1) return { view: "dictionary" };
      return { view: "not-found" };
    }
    if (parts[0] === "reader") return { view: "reader" };
    if (parts[0] === "reference") return { view: "reference" };
    if (parts[0] === "settings") return { view: "settings" };
    return { view: "not-found" };
  }

  function renderRoute() {
    if (!State.authReady) {
      renderLoading("Loading…");
      return;
    }
    if (!State.user) {
      renderLogin();
      return;
    }
    if (!State.cloudReady) {
      renderLoading("Loading your progress…");
      return;
    }

    var route = parseRoute();
    if (Languages && !Languages.routeAllowed(route.view)) {
      var fallbackHash = Languages.defaultRouteFor();
      if (window.location.hash !== fallbackHash) {
        State.skipLeaveGuard = true;
        window.location.hash = fallbackHash;
        return;
      }
      route = { view: "dictionary" };
    }
    var C = activeCurriculum();
    var pack = activeLang();
    var langName = activeLangName();
    var multiLang = Boolean(Languages && Languages.hasMultiple());
    var langSuffix = multiLang ? " · " + langName : "";
    var html = "";
    var title = "Globayu — " + ((pack && pack.tagline) || (langName + " practice"));

    if (route.view === "dashboard") {
      html = Views.dashboard();
    } else if (route.view === "area") {
      var areaMeta = C.areas.filter(function (item) { return item.id === route.id; })[0];
      if (areaMeta) title = areaMeta.title + langSuffix + " · Globayu";
      html = Views.areaPage(route.id);
    } else if (route.view === "lesson") {
      var concept = C.byId[route.id];
      if (concept) title = concept.title + langSuffix + " · Globayu";
      html = Views.lesson(route.id);
    } else if (route.view === "reading") {
      var readConcept = C.byId[route.id];
      if (readConcept && Views.hasReadingText(readConcept)) {
        title = "Read · " + readConcept.title;
        html = Views.reading(route.id);
      } else {
        html = Views.notFound("That reading passage does not exist.");
      }
    } else if (route.view === "exercise") {
      var exConcept = conceptFor(route.id);
      if (!exConcept && route.id === Review.REVIEW_ID) {
        /* A review queue lives only in memory, so a reload cannot rebuild it. */
        html = Views.reviewExpired();
        title = "Review · Globayu";
      } else if (exConcept) {
        var index = Math.max(0, Math.min(exConcept.exercises.length - 1, route.index));
        var live = State.session && State.session.conceptId === exConcept.id;
        /* A review run keeps its session across questions; a lesson rebuilds it. */
        if (!live) {
          State.session = Engine.createSession(exConcept, index);
          State.session.order = exConcept.review ? reviewOrder(exConcept) : Views.lessonOrder(exConcept);
        } else if (State.session.index !== index) {
          if (exConcept.review) {
            State.session.index = index;
            State.session.submitted = false;
            State.session.feedback = null;
            State.session.response = null;
          } else {
            State.session = Engine.createSession(exConcept, index);
            State.session.order = Views.lessonOrder(exConcept);
          }
        }
        var runOrder = State.session.order || Views.lessonOrder(exConcept);
        var position = runOrder.indexOf(exConcept.exercises[index].id);
        title = "Exercise " + (position + 1) + " of " + exConcept.exercises.length + " · " + exConcept.title;
        html = Views.exercise(exConcept.id, index, State.session);
      } else {
        html = Views.notFound("That exercise does not exist.");
      }
    } else if (route.view === "results") {
      var resultConcept = conceptFor(route.id);
      if (!resultConcept && route.id === Review.REVIEW_ID) {
        html = Views.reviewExpired();
        title = "Review · Globayu";
      } else {
        if (resultConcept) title = "Results · " + resultConcept.title;
        html = Views.results(route.id, State.session);
      }
    } else if (route.view === "grammar") {
      html = Views.grammar(route.chapter);
      var chapterTitle = route.chapter ? Views.grammarChapterTitle(route.chapter) : null;
      title = chapterTitle ? chapterTitle + " · Grammar · Globayu" : (route.chapter ? "Not found · Globayu" : "Grammar · Globayu");
    } else if (route.view === "dictionary") {
      html = Views.dictionary(State);
      title = "Dictionary" + langSuffix + " · Globayu";
    } else if (route.view === "dictionary-classes") {
      html = Views.dictionaryClasses(State);
      title = "Word classes · Dictionary" + langSuffix + " · Globayu";
    } else if (route.view === "reader") {
      html = Views.reader(State);
      title = "Reader" + langSuffix + " · Globayu";
    } else if (route.view === "reference") {
      html = Views.reference();
      title = "Quick reference · Globayu";
    } else if (route.view === "settings") {
      if (Fonts && Fonts.loadPreviews) Fonts.loadPreviews();
      html = Views.settings();
      title = "Settings · Globayu";
    } else {
      html = Views.notFound("Check the address or return to the home page.");
    }

    view.innerHTML = html;
    document.title = title;
    syncWidgetVisibility(route);
    syncExerciseKeyboard(route);
    if (classTooltip) classTooltip.close();
    if (wordLookup) wordLookup.refresh();
    hideReaderDiagTooltip();

    if (State.lastHash !== window.location.hash) {
      State.lastHash = window.location.hash;
      var pendingScroll = State.pendingScroll;
      State.pendingScroll = null;
      if (!pendingScroll || !scrollToAnchor(pendingScroll)) {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
      try { view.focus({ preventScroll: true }); } catch (error) { view.focus(); }
    }

    if (route.view === "exercise") {
      window.setTimeout(focusAnswerControl, 30);
    } else if (route.view === "reader") {
      wireReaderEditor();
      if (State.reader.mode === "check" && State.reader.activeDiagId) {
        applyActiveDiagnosticClasses(State.reader.activeDiagId);
      }
    }
  }

  /* A run opens at the first exercise of its own order, not at a caller-supplied index. */
  function startQuestions(conceptId) {
    if (!State.user) return;
    var concept = activeCurriculum().byId[conceptId];
    if (!concept) return;
    var session = Engine.createSession(concept, 0);
    session.order = Views.lessonOrder(concept);
    var firstId = session.order[0];
    session.index = concept.exercises.findIndex(function (exercise) { return exercise.id === firstId; });
    if (session.index < 0) session.index = 0;
    State.session = session;
    window.location.hash = "#/exercise/" + encodeURIComponent(conceptId) + "/" + session.index;
  }

  function startLesson(conceptId) {
    if (!State.user) return;
    var concept = activeCurriculum().byId[conceptId];
    if (!concept) return;
    if (Views.hasReadingText(concept)) {
      State.session = null;
      window.location.hash = "#/reading/" + encodeURIComponent(conceptId);
      return;
    }
    startQuestions(conceptId);
  }

  /* Build a mixed run from every started lesson and let the normal pipeline ask it. */
  function startReview() {
    if (!State.user) return;
    var queue = Review.buildQueue(activeCurriculum().concepts);
    if (!queue.length) {
      toast("Start a lesson first — review draws from lessons you have already practised.");
      return;
    }
    var concept = Review.buildConcept(queue);
    var session = Engine.createSession(concept, 0);
    session.kind = "review";
    session.order = reviewOrder(concept);
    State.session = session;
    State.skipLeaveGuard = true;
    window.location.hash = "#/exercise/" + Review.REVIEW_ID + "/0";
  }

  function allAnswered(concept, session) {
    return concept.exercises.every(function (exercise) {
      return session.results[exercise.id] !== undefined;
    });
  }

  /* Next exercise of this run, wrapping around so a run never ends with unanswered items. */
  function nextUnansweredIndex(concept, session) {
    var order = Views.sessionOrder(concept, session);
    var current = concept.exercises[session.index] && concept.exercises[session.index].id;
    var start = order.indexOf(current);
    for (var step = 1; step <= order.length; step += 1) {
      var id = order[(start + step + order.length) % order.length];
      if (session.results[id] === undefined) {
        return concept.exercises.findIndex(function (exercise) { return exercise.id === id; });
      }
    }
    return -1;
  }

  /* A review run has no 10/10 score; each source lesson advances or lapses instead. */
  function finishRun(concept, session) {
    if (session.finished) return;
    if (session.kind === "review") {
      session.outcomes = Review.applyResults(session, concept.exercises);
      session.finished = true;
      return;
    }
    var score = Engine.score(session, concept);
    Storage.finishLesson(concept.id, score, concept.exercises.length);
    Review.onLessonFinished(concept.id, score, concept.exercises.length);
    session.finished = true;
  }

  function submitAnswer(form) {
    var route = parseRoute();
    if (route.view !== "exercise") return;
    var concept = conceptFor(route.id);
    if (!concept) return;
    var session = State.session;
    if (!session || session.conceptId !== concept.id || session.submitted) return;
    var exercise = Engine.instance(session, concept.exercises[session.index]);
    var response;

    if (exercise.type === "mcq") {
      var checked = form.querySelector('input[name="option"]:checked');
      if (!checked) { toast("Choose one answer first."); return; }
      response = Number(checked.value);
    } else if (exercise.type === "translate") {
      var textarea = form.querySelector("#translation-input");
      response = textarea ? textarea.value.trim() : "";
      if (!response) { toast("Write a translation first."); textarea && textarea.focus(); return; }
    } else {
      var inputs = form.querySelectorAll(".blank-input");
      response = Array.prototype.map.call(inputs, function (input) { return input.value.trim(); });
      if (response.some(function (value) { return !value; })) {
        toast("Fill every blank first.");
        var empty = Array.prototype.filter.call(inputs, function (input) { return !input.value.trim(); })[0];
        if (empty) empty.focus();
        return;
      }
    }

    var feedback = Engine.evaluate(exercise, response);
    session.response = response;
    session.feedback = feedback;
    session.submitted = true;
    Engine.recordResult(session, exercise, feedback.correct);
    if (!session.finished && allAnswered(concept, session)) finishRun(concept, session);
    renderRoute();
    window.setTimeout(function () {
      var panel = document.getElementById("feedback-panel");
      if (panel) panel.focus();
    }, 20);
  }

  function nextExercise(conceptId) {
    var session = State.session;
    var concept = conceptFor(conceptId);
    if (!session || !concept || session.conceptId !== concept.id) return;
    var nextIndex = nextUnansweredIndex(concept, session);
    if (nextIndex < 0) {
      finishRun(concept, session);
      window.location.hash = "#/results/" + encodeURIComponent(concept.id);
      return;
    }
    session.index = nextIndex;
    session.submitted = false;
    session.feedback = null;
    session.response = null;
    State.skipLeaveGuard = true;
    window.location.hash = "#/exercise/" + encodeURIComponent(concept.id) + "/" + session.index;
  }

  function syncSearchClear(input) {
    if (!input || !input.parentNode) return;
    var btn = input.parentNode.querySelector(".search-clear");
    if (btn) btn.hidden = !input.value;
  }

  function clearSearchInput(targetId) {
    var input = targetId ? document.getElementById(targetId) : null;
    if (input) {
      input.value = "";
      syncSearchClear(input);
    }
    if (targetId === "dict-search") {
      State.dict.query = "";
      State.dict.limit = 80;
      updateDictionaryResults();
    } else if (targetId === "dict-classes-search") {
      State.dict.classesQuery = "";
      updateDictionaryClasses();
    }
    if (input) {
      try { input.focus({ preventScroll: true }); } catch (error) { input.focus(); }
    }
  }

  function updateDictionaryResults() {
    if (classTooltip) classTooltip.close();
    var host = document.getElementById("dict-results");
    if (host) host.innerHTML = Views.dictionaryResults(State);
  }

  function updateDictionaryClasses() {
    if (classTooltip) classTooltip.close();
    var host = document.getElementById("dict-classes-results");
    if (host) host.innerHTML = Views.dictionaryClassesTables(State);
  }

  var readerResizeBound = false;
  var readerResizeObserver = null;
  var readerDiagTooltipEl = null;
  var activeReaderDiagMark = null;

  function ensureReaderDiagTooltip() {
    if (!readerDiagTooltipEl) {
      readerDiagTooltipEl = document.getElementById("reader-diag-tooltip");
      if (!readerDiagTooltipEl) {
        readerDiagTooltipEl = document.createElement("div");
        readerDiagTooltipEl.id = "reader-diag-tooltip";
        readerDiagTooltipEl.className = "reader-diag-tooltip";
        readerDiagTooltipEl.setAttribute("role", "tooltip");
        readerDiagTooltipEl.hidden = true;
        document.body.appendChild(readerDiagTooltipEl);
      }
    }
    return readerDiagTooltipEl;
  }

  function hideReaderDiagTooltip() {
    if (activeReaderDiagMark) {
      activeReaderDiagMark.removeAttribute("aria-describedby");
      activeReaderDiagMark = null;
    }
    if (readerDiagTooltipEl) {
      readerDiagTooltipEl.hidden = true;
    }
  }

  function showReaderDiagTooltip(mark) {
    if (!mark) return;
    var rule = mark.getAttribute("data-diag-rule") || "";
    var sev = mark.getAttribute("data-diag-severity") === "S1" ? "S1" : "S2";
    var message = mark.getAttribute("data-diag-message") || "";
    if (!rule && !message) return;

    if (activeReaderDiagMark && activeReaderDiagMark !== mark) {
      activeReaderDiagMark.removeAttribute("aria-describedby");
    }

    var tip = ensureReaderDiagTooltip();
    tip.className = "reader-diag-tooltip " + (sev === "S1" ? "is-s1" : "is-s2");
    tip.textContent = "";

    var head = document.createElement("div");
    head.className = "reader-diag-tip-head";
    var kind = document.createElement("span");
    kind.className = "reader-diag-tip-kind";
    kind.textContent = sev === "S1" ? "error" : "warning";
    head.appendChild(kind);
    if (rule) {
      var ruleSpan = document.createElement("span");
      ruleSpan.className = "reader-diag-tip-rule";
      ruleSpan.textContent = rule;
      head.appendChild(ruleSpan);
    }
    tip.appendChild(head);

    if (message) {
      var msg = document.createElement("div");
      msg.className = "reader-diag-tip-msg";
      msg.textContent = message;
      tip.appendChild(msg);
    }

    tip.style.left = "0px";
    tip.style.top = "0px";
    tip.hidden = false;

    var rect = mark.getBoundingClientRect();
    var tipRect = tip.getBoundingClientRect();
    var vw = window.innerWidth || document.documentElement.clientWidth || 1024;
    var top = rect.top - tipRect.height - 8;
    if (top < 10) top = rect.bottom + 8;
    var left = rect.left + rect.width / 2 - tipRect.width / 2;
    if (left < 12) left = 12;
    if (left + tipRect.width > vw - 12) left = Math.max(12, vw - tipRect.width - 12);

    tip.style.left = Math.round(left) + "px";
    tip.style.top = Math.round(top) + "px";

    activeReaderDiagMark = mark;
    mark.setAttribute("aria-describedby", "reader-diag-tooltip");
  }

  view.addEventListener("mouseover", function (event) {
    var mark = event.target && event.target.closest ? event.target.closest(".reader-diag-mark") : null;
    if (!mark) return;
    if (mark !== activeReaderDiagMark) showReaderDiagTooltip(mark);
  });

  view.addEventListener("mouseout", function (event) {
    if (!activeReaderDiagMark) return;
    var mark = event.target && event.target.closest ? event.target.closest(".reader-diag-mark") : null;
    if (mark !== activeReaderDiagMark) return;
    var related = event.relatedTarget;
    if (!related || !activeReaderDiagMark.contains(related)) {
      hideReaderDiagTooltip();
    }
  });

  view.addEventListener("focusin", function (event) {
    var mark = event.target && event.target.closest ? event.target.closest(".reader-diag-mark") : null;
    if (mark) showReaderDiagTooltip(mark);
  });

  view.addEventListener("focusout", function (event) {
    if (!activeReaderDiagMark) return;
    var mark = event.target && event.target.closest ? event.target.closest(".reader-diag-mark") : null;
    if (mark === activeReaderDiagMark) hideReaderDiagTooltip();
  });

  window.addEventListener("scroll", function () {
    if (activeReaderDiagMark) hideReaderDiagTooltip();
  }, true);

  function syncReaderGutter() {
    var input = document.getElementById("reader-input");
    var gutter = document.getElementById("reader-editor-gutter");
    var mirror = document.getElementById("reader-editor-mirror");
    if (!input || !gutter) return;

    var text = String(input.value || "");
    var lines = text.split("\n");
    if (!lines.length) lines = [""];

    var style = window.getComputedStyle ? window.getComputedStyle(input) : null;
    var defaultLineH = style ? (parseFloat(style.lineHeight) || 28) : 28;
    var useMirror = Boolean(mirror && style && input.clientWidth > 0);
    if (useMirror) {
      mirror.style.width = input.clientWidth + "px";
      mirror.style.fontFamily = style.fontFamily;
      mirror.style.fontSize = style.fontSize;
      mirror.style.lineHeight = style.lineHeight;
      mirror.style.letterSpacing = style.letterSpacing;
      mirror.style.paddingLeft = style.paddingLeft;
      mirror.style.paddingRight = style.paddingRight;
      mirror.style.paddingTop = "0";
      mirror.style.paddingBottom = "0";
    }

    var frag = document.createDocumentFragment();
    var mFrag = useMirror ? document.createDocumentFragment() : null;
    var measureNodes = [];

    if (useMirror) {
      mirror.textContent = "";
      for (var i = 0; i < lines.length; i += 1) {
        var mRow = document.createElement("div");
        mRow.className = "reader-mirror-row";
        mRow.textContent = lines[i].length ? lines[i] : "\u200b";
        mFrag.appendChild(mRow);
        measureNodes.push(mRow);
      }
      mirror.appendChild(mFrag);
    }

    for (var j = 0; j < lines.length; j += 1) {
      var row = document.createElement("div");
      row.className = "reader-gutter-row";
      row.textContent = String(j + 1);
      var h = useMirror ? measureNodes[j].getBoundingClientRect().height : defaultLineH;
      if (!h || h < defaultLineH * 0.5) h = defaultLineH;
      row.style.height = h + "px";
      frag.appendChild(row);
    }

    gutter.textContent = "";
    gutter.appendChild(frag);
    gutter.scrollTop = input.scrollTop;
  }

  function wireReaderEditor() {
    var input = document.getElementById("reader-input");
    var gutter = document.getElementById("reader-editor-gutter");
    if (!input || !gutter) {
      if (readerResizeObserver) {
        try { readerResizeObserver.disconnect(); } catch (error) { /* ignore */ }
      }
      return;
    }

    syncReaderGutter();
    input.addEventListener("scroll", function () {
      var g = document.getElementById("reader-editor-gutter");
      if (g) g.scrollTop = input.scrollTop;
    });

    if (typeof window.ResizeObserver === "function") {
      if (readerResizeObserver) {
        try { readerResizeObserver.disconnect(); } catch (error) { /* ignore */ }
      }
      readerResizeObserver = new window.ResizeObserver(function () {
        syncReaderGutter();
      });
      readerResizeObserver.observe(input);
    } else if (!readerResizeBound) {
      readerResizeBound = true;
      window.addEventListener("resize", syncReaderGutter);
    }
  }

  function applyActiveDiagnosticClasses(diagId) {
    var oldMarks = view.querySelectorAll(".is-diag-active");
    for (var i = 0; i < oldMarks.length; i += 1) oldMarks[i].classList.remove("is-diag-active");
    if (!diagId) return;

    var card = document.getElementById("reader-diag-card-" + diagId);
    if (card) card.classList.add("is-diag-active");

    var marks = view.querySelectorAll('.reader-diag-mark[data-diag-id="' + diagId + '"]');
    var lineNum = null;
    for (var m = 0; m < marks.length; m += 1) {
      marks[m].classList.add("is-diag-active");
      if (!lineNum) lineNum = marks[m].getAttribute("data-line");
    }
    if (!lineNum && card) {
      var btn = card.querySelector("[data-line]");
      if (btn) lineNum = btn.getAttribute("data-line");
    }
    if (lineNum) {
      var lineEl = document.getElementById("reader-check-line-" + lineNum);
      if (lineEl) lineEl.classList.add("is-diag-active");
    }
  }

  function scrollToElement(el) {
    if (!el || typeof el.scrollIntoView !== "function") return;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
    } catch (error) {
      el.scrollIntoView();
    }
  }

  function focusReaderDiagnostic(diagId, source, lineAttr) {
    if (!diagId) return;
    State.reader.activeDiagId = diagId;
    applyActiveDiagnosticClasses(diagId);

    var card = document.getElementById("reader-diag-card-" + diagId);
    var mark = view.querySelector('.reader-diag-mark[data-diag-id="' + diagId + '"]');
    var lineEl = lineAttr ? document.getElementById("reader-check-line-" + lineAttr) : null;

    if (source === "panel") {
      scrollToElement(mark || lineEl);
      if (mark) {
        try { mark.focus({ preventScroll: true }); } catch (error) { /* ignore */ }
      }
    } else if (card) {
      scrollToElement(card);
    }
  }

  function editReaderAtLine(lineNum, colNum) {
    var line = Math.max(1, parseInt(lineNum, 10) || 1);
    var col = Math.max(1, parseInt(colNum, 10) || 1);
    var text = String(State.reader.text || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    var lines = text.split("\n");
    var offset = 0;
    for (var i = 0; i < line - 1 && i < lines.length; i += 1) {
      offset += lines[i].length + 1;
    }
    var targetLine = lines[Math.min(line - 1, lines.length - 1)] || "";
    offset += Math.min(col - 1, targetLine.length);

    State.reader.mode = "edit";
    State.reader.activeDiagId = null;
    if (wordLookup && typeof wordLookup.close === "function") wordLookup.close();
    renderRoute();

    window.setTimeout(function () {
      var input = document.getElementById("reader-input");
      if (!input) return;
      try { input.focus({ preventScroll: true }); } catch (error) { input.focus(); }
      try { input.setSelectionRange(offset, offset); } catch (error) { /* ignore */ }
      var gutterRow = view.querySelectorAll(".reader-gutter-row")[line - 1];
      if (gutterRow) {
        input.scrollTop = Math.max(0, gutterRow.offsetTop - input.clientHeight * 0.35);
        var gutter = document.getElementById("reader-editor-gutter");
        if (gutter) gutter.scrollTop = input.scrollTop;
      }
    }, 20);
  }

  function focusReaderInput() {
    window.setTimeout(function () {
      var input = document.getElementById("reader-input");
      if (!input) return;
      try { input.focus({ preventScroll: true }); } catch (error) { input.focus(); }
    }, 10);
  }

  function updateReaderMeta() {
    var text = State.reader.text;
    var hasText = Boolean(text && text.trim());
    var countEl = document.getElementById("reader-word-count");
    if (countEl) {
      var wordCount = TextReader ? TextReader.countWords(text) : 0;
      countEl.textContent = wordCount ? wordCount + " word" + (wordCount === 1 ? "" : "s") : "No text yet";
    }
    var readBtn = document.getElementById("reader-read-btn");
    if (readBtn) readBtn.disabled = !hasText;
    var checkBtn = document.getElementById("reader-check-btn");
    if (checkBtn) checkBtn.disabled = !hasText;
    var copyBtn = document.getElementById("reader-copy-btn");
    if (copyBtn) copyBtn.disabled = !text;
    var clearBtn = document.getElementById("reader-clear-btn");
    if (clearBtn) clearBtn.disabled = !text;
  }

  function fallbackCopyText(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-9999px";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (error) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function copyReaderText() {
    var text = State.reader.text;
    if (!text) return;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(function () {
        toast("Copied to clipboard.");
      }, function () {
        toast(fallbackCopyText(text) ? "Copied to clipboard." : "Could not copy text.");
      });
      return;
    }
    toast(fallbackCopyText(text) ? "Copied to clipboard." : "Could not copy text.");
  }

  function setReaderMode(mode) {
    hideReaderDiagTooltip();
    if (mode === "read" || mode === "check") {
      if (!State.reader.text || !State.reader.text.trim()) {
        toast("Paste or type some " + activeLangName() + " text first.");
        focusReaderInput();
        return;
      }
      State.reader.mode = mode;
      State.reader.activeDiagId = null;
      if (mode === "check" && wordLookup && typeof wordLookup.close === "function") {
        wordLookup.close();
      }
      renderRoute();
      return;
    }
    State.reader.mode = "edit";
    State.reader.activeDiagId = null;
    if (wordLookup && typeof wordLookup.close === "function") {
      wordLookup.close();
    }
    renderRoute();
    focusReaderInput();
  }

  function clearReader() {
    hideReaderDiagTooltip();
    State.reader.text = "";
    State.reader.mode = "edit";
    State.reader.activeDiagId = null;
    if (TextReader) TextReader.clearDraft(activeLangId());
    renderRoute();
    focusReaderInput();
  }

  function confirmClearReader() {
    if (!State.reader.text) return;
    if (!confirmDialog) {
      if (window.confirm("This will remove the current text from the Reader. This cannot be undone.")) clearReader();
      return;
    }
    confirmDialog.confirm({
      tone: "danger",
      title: "Clear text?",
      message: "This will remove the current text from the Reader. This cannot be undone.",
      confirmLabel: "Clear text",
      cancelLabel: "Cancel",
      onConfirm: clearReader
    });
  }

  view.addEventListener("submit", function (event) {
    if (event.target && event.target.id === "answer-form") {
      event.preventDefault();
      submitAnswer(event.target);
    } else if (event.target && event.target.id === "login-form") {
      event.preventDefault();
      submitLogin(event.target);
    } else if (event.target && event.target.getAttribute("data-form") === "custom-font") {
      event.preventDefault();
      var input = event.target.querySelector(".font-custom-input");
      applyCustomFont(input ? input.value : "", document.getElementById("settings-font-host"));
    }
  });

  function scrollToAnchor(id) {
    var target = id ? document.getElementById(id) : null;
    if (!target) return false;
    var root = document.documentElement;
    var previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    target.scrollIntoView({ block: "start" });
    root.style.scrollBehavior = previous;
    return true;
  }

  view.addEventListener("click", function (event) {
    var scrollLink = event.target.closest("[data-scroll]");
    if (scrollLink) {
      var targetId = scrollLink.getAttribute("data-scroll");
      var href = scrollLink.getAttribute("href");
      var currentHash = window.location.hash || "#/";
      if (href && href.charAt(0) === "#" && href !== currentHash) {
        if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {
          State.pendingScroll = targetId;
        }
        return;
      }
      event.preventDefault();
      scrollToAnchor(targetId);
      return;
    }
    var button = event.target.closest("[data-action]");
    if (!button) return;
    var action = button.getAttribute("data-action");

    if (action === "start-lesson") {
      startLesson(button.getAttribute("data-concept"));
    } else if (action === "start-questions") {
      startQuestions(button.getAttribute("data-concept"));
    } else if (action === "start-review") {
      startReview();
    } else if (action === "next-exercise") {
      nextExercise(button.getAttribute("data-concept"));
    } else if (action === "retry-lesson") {
      startLesson(button.getAttribute("data-concept"));
    } else if (action === "clear-search") {
      clearSearchInput(button.getAttribute("data-target"));
    } else if (action === "dict-more") {
      State.dict.limit += 80;
      updateDictionaryResults();
    } else if (action === "dict-filter-class") {
      State.dict.classFilter = button.getAttribute("data-class") || "all";
      State.dict.query = "";
      State.dict.limit = 80;
      window.location.hash = "#/dictionary";
    } else if (action === "reader-read") {
      setReaderMode("read");
    } else if (action === "reader-check") {
      setReaderMode("check");
    } else if (action === "reader-mode") {
      var targetMode = button.getAttribute("data-mode");
      setReaderMode(targetMode === "read" || targetMode === "check" ? targetMode : "edit");
    } else if (action === "reader-focus-diag") {
      focusReaderDiagnostic(
        button.getAttribute("data-diag-id"),
        button.getAttribute("data-source") || "panel",
        button.getAttribute("data-line")
      );
    } else if (action === "reader-edit-line") {
      editReaderAtLine(button.getAttribute("data-line"), button.getAttribute("data-col"));
    } else if (action === "reader-copy") {
      copyReaderText();
    } else if (action === "reader-clear") {
      confirmClearReader();
    } else if (action === "select-theme") {
      selectTheme(button.getAttribute("data-theme-id"), document.getElementById("settings-theme-host"));
    } else if (action === "select-font") {
      selectFont(button.getAttribute("data-font-id"), document.getElementById("settings-font-host"));
    } else if (action === "clear-custom-font") {
      clearCustomFont(document.getElementById("settings-font-host"));
    } else if (action === "select-bg") {
      selectBackground(button.getAttribute("data-bg-id"), document.getElementById("settings-bg-host"));
    } else if (action === "select-language") {
      selectLanguage(button.getAttribute("data-lang-id"));
    } else if (action === "reset-appearance") {
      confirmResetAppearance(false);
    } else if (action === "reset-progress") {
      confirmResetProgress();
    } else if (action === "sign-out") {
      confirmSignOut();
    }
  });

  view.addEventListener("input", function (event) {
    if (event.target && event.target.id === "dict-search") {
      State.dict.query = event.target.value;
      State.dict.limit = 80;
      syncSearchClear(event.target);
      updateDictionaryResults();
    } else if (event.target && event.target.id === "dict-classes-search") {
      State.dict.classesQuery = event.target.value;
      syncSearchClear(event.target);
      updateDictionaryClasses();
    } else if (event.target && event.target.id === "reader-input") {
      State.reader.text = event.target.value;
      if (TextReader) TextReader.saveDraft(State.reader.text, activeLangId());
      updateReaderMeta();
      syncReaderGutter();
    } else if (event.target && event.target.classList && event.target.classList.contains("font-custom-input")) {
      handleCustomFontInput(event.target, document.getElementById("settings-font-host"));
    } else if (event.target && event.target.getAttribute && event.target.getAttribute("data-globasa-input") === "true") {
      if (exerciseKb) exerciseKb.syncValue(event.target);
    }
  });

  view.addEventListener("pointerdown", function (event) {
    var target = event.target;
    if (exerciseKb && target && target.getAttribute && target.getAttribute("data-globasa-input") === "true" && !target.disabled) {
      exerciseKb.selectInput(target, true);
    }
  });

  view.addEventListener("focusin", function (event) {
    var target = event.target;
    if (exerciseKb && target && target.getAttribute && target.getAttribute("data-globasa-input") === "true" && !target.disabled) {
      exerciseKb.selectInput(target, true);
    }
  });

  view.addEventListener("keydown", function (event) {
    if (event.target && (event.target.id === "dict-search" || event.target.id === "dict-classes-search") &&
      event.key === "Escape" && event.target.value) {
      event.preventDefault();
      clearSearchInput(event.target.id);
      return;
    }
    if (event.target && event.target.id === "reader-input" &&
      event.key === "Enter" && (event.ctrlKey || event.metaKey) && !event.altKey) {
      event.preventDefault();
      setReaderMode(event.shiftKey ? "check" : "read");
      return;
    }
    if (event.target && event.target.classList && event.target.classList.contains("reader-diag-mark") &&
      (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      focusReaderDiagnostic(
        event.target.getAttribute("data-diag-id"),
        "inline",
        event.target.getAttribute("data-line")
      );
    }
  });

  view.addEventListener("change", function (event) {
    if (event.target && event.target.id === "dynamic-toggle") {
      window.GlobasaStorage.setDynamic(event.target.checked);
      toast(event.target.checked ? "Dynamic questions on — applies from your next run." : "Dynamic questions off — original wording restored.");
    } else if (event.target && event.target.id === "word-lookup-toggle") {
      window.GlobasaStorage.setWordLookup(event.target.checked);
      if (wordLookup) wordLookup.setEnabled(event.target.checked);
      toast(event.target.checked ? "Inline word lookup on." : "Inline word lookup off.");
    } else if (event.target && event.target.id === "custom-keyboard-toggle") {
      window.GlobasaStorage.setCustomKeyboard(event.target.checked);
      applyCustomKeyboardSetting();
      toast(event.target.checked ? "Custom keyboard on for touch devices." : "Custom keyboard off — using device keyboard.");
    } else if (event.target && event.target.id === "dict-class") {
      State.dict.classFilter = event.target.value;
      State.dict.limit = 80;
      updateDictionaryResults();
    } else if (event.target && event.target.id === "dict-category") {
      State.dict.categoryFilter = event.target.value;
      State.dict.limit = 80;
      updateDictionaryResults();
    } else if (event.target && event.target.id === "reader-check-lexicon") {
      State.reader.checkLexicon = event.target.checked;
      State.reader.activeDiagId = null;
      renderRoute();
    } else if (event.target && event.target.id === "reader-check-poetry") {
      State.reader.poetry = event.target.checked;
      State.reader.activeDiagId = null;
      renderRoute();
    } else if (event.target && event.target.name === "option") {
      var labels = view.querySelectorAll(".option");
      Array.prototype.forEach.call(labels, function (label) {
        label.classList.toggle("is-selected", Boolean(label.querySelector("input:checked")));
      });
    }
  });

  applyShortcutLabels();

  if (widgetToggle) {
    widgetToggle.addEventListener("click", function () {
      setWidgetOpen(!State.widget.open, true);
    });
  }
  if (widgetClose) {
    widgetClose.addEventListener("click", function () {
      setWidgetOpen(false, false, true);
    });
  }
  if (widgetSearch) {
    widgetSearch.addEventListener("input", function () {
      State.widget.query = widgetSearch.value;
      if (widgetKb) widgetKb.syncValue(widgetSearch.value);
      renderWidgetResults();
    });
    /* Enter resets the lookup so the next word can be typed straight away. */
    widgetSearch.addEventListener("keydown", function (event) {
      if (event.key !== "Enter" || event.isComposing) return;
      event.preventDefault();
      event.stopPropagation();
      widgetSearch.value = "";
      State.widget.query = "";
      if (widgetKb) widgetKb.syncValue("");
      renderWidgetResults();
    });
  }
  document.addEventListener("keydown", function (event) {
    if (event.defaultPrevented) return;

    var active = document.activeElement;
    var typing = isTextEntry(active);

    if (event.key === "Escape" && confirmDialog && confirmDialog.isOpen()) {
      confirmDialog.close(true);
      return;
    }

    if (confirmDialog && confirmDialog.isOpen()) {
      return;
    }

    if (event.key === "Escape" && syncErrorPopup && !syncErrorPopup.hidden) {
      hideSyncError();
      return;
    }

    if (event.key === "Escape" && State.themePickerOpen) {
      setThemePickerOpen(false, true);
      return;
    }

    if (event.key === "Escape" && State.langPickerOpen) {
      setLangPickerOpen(false, true);
      return;
    }

    if (event.key === "Escape" && wordLookup && wordLookup.isOpen()) {
      wordLookup.close();
      return;
    }

    if (event.key === "Escape" && activeReaderDiagMark) {
      hideReaderDiagTooltip();
      return;
    }
    if (event.key === "Escape" && classTooltip && classTooltip.isOpen()) {
      classTooltip.close();
      return;
    }

    if (event.key === "Escape" && State.widget.open) {
      setWidgetOpen(false, false, true);
      return;
    }

    /* Ctrl/⌘ + "/" opens the in-lesson dictionary, or returns to its search field. */
    if (event.key === "/" && (event.ctrlKey || event.metaKey) && !event.altKey) {
      if (widgetToggle && !widgetToggle.hidden) {
        event.preventDefault();
        if (!State.widget.open) setWidgetOpen(true, true);
        else if (widgetSearch) widgetSearch.focus();
        return;
      }
    }

    var route = parseRoute();

    /* Results screen: R retries the lesson, Esc opens the notes, H returns to Home. */
    if (route.view === "results") {
      if (typing || event.ctrlKey || event.metaKey || event.altKey) return;
      var resultsKey = event.key.toLowerCase();
      var reviewRun = route.id === Review.REVIEW_ID;
      if (resultsKey === "r" && !event.repeat) {
        event.preventDefault();
        if (reviewRun) startReview();
        else startLesson(route.id);
      } else if ((resultsKey === "h" || resultsKey === "d") && !event.repeat) {
        event.preventDefault();
        window.location.hash = "#/";
      } else if (resultsKey === "n" && !event.repeat) {
        var nextConcept = Views.nextConcept(route.id);
        if (nextConcept && Views.recordFor(route.id).bestScore === 10) {
          event.preventDefault();
          window.location.hash = "#/lesson/" + encodeURIComponent(nextConcept.id);
        }
      } else if (event.key === "Escape") {
        event.preventDefault();
        window.location.hash = reviewRun ? "#/" : "#/lesson/" + encodeURIComponent(route.id);
      }
      return;
    }

    /* Lesson page: X starts or retries the run, Esc returns to the dashboard. */
    if (route.view === "lesson") {
      if (typing || event.ctrlKey || event.metaKey || event.altKey) return;
      var lessonKey = event.key.toLowerCase();
      if (lessonKey === "x" && !event.repeat) {
        event.preventDefault();
        startLesson(route.id);
      } else if (event.key === "Escape") {
        event.preventDefault();
        window.location.hash = "#/";
      }
      return;
    }

    /* Reading page: Enter advances to questions, Esc returns to the lesson overview. */
    if (route.view === "reading") {
      if (typing || event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === "Enter" && !event.shiftKey && !event.repeat) {
        if (active && (active.tagName === "BUTTON" || active.tagName === "A")) return;
        event.preventDefault();
        startQuestions(route.id);
      } else if (event.key === "Escape") {
        event.preventDefault();
        window.location.hash = "#/lesson/" + encodeURIComponent(route.id);
      }
      return;
    }

    if (route.view !== "exercise") return;
    var session = State.session;
    if (!session || session.conceptId !== route.id) return;

    if (event.key === "Enter" && !event.shiftKey) {
      if (session.submitted) {
        if (typing) return;
        event.preventDefault();
        nextExercise(route.id);
        return;
      }
      if (typing) {
        if (active.tagName === "TEXTAREA" && (event.ctrlKey || event.metaKey)) {
          event.preventDefault();
          submitCurrentForm();
        }
        return;
      }
      if (active && (active.tagName === "BUTTON" || active.tagName === "A")) return;
      event.preventDefault();
      submitCurrentForm();
      return;
    }

    if (!typing && !session.submitted && /^[1-9]$/.test(event.key)) {
      var options = view.querySelectorAll(".options .option");
      var choice = options[Number(event.key) - 1];
      if (choice) {
        event.preventDefault();
        choice.click();
      }
    }
  });

  themeButton.addEventListener("click", function () {
    setThemePickerOpen(!State.themePickerOpen);
  });

  if (langToggleEl) {
    langToggleEl.addEventListener("click", function () {
      setLangPickerOpen(!State.langPickerOpen);
    });
  }
  if (mobileLangToggleEl) {
    mobileLangToggleEl.addEventListener("click", function () {
      setLangPickerOpen(!State.langPickerOpen);
    });
  }
  if (langPickerEl) {
    langPickerEl.addEventListener("click", function (event) {
      event.stopPropagation();
      if (event.target.closest("#lang-picker-close")) {
        setLangPickerOpen(false, true);
        return;
      }
      var option = event.target.closest('[data-action="select-language"]');
      if (option) {
        selectLanguage(option.getAttribute("data-lang-id"));
      }
    });
  }

  if (themePickerEl) {
    themePickerEl.addEventListener("click", function (event) {
      event.stopPropagation();
      if (event.target.closest("#theme-picker-close")) {
        setThemePickerOpen(false, true);
        return;
      }
      if (event.target.closest('[data-action="reset-appearance"]')) {
        confirmResetAppearance(true);
        return;
      }
      var tabBtn = event.target.closest('[data-action="picker-tab"]');
      if (tabBtn) {
        var rawTab = tabBtn.getAttribute("data-tab");
        var nextTab = rawTab === "font" ? "font" : rawTab === "background" ? "background" : "theme";
        State.themePickerTab = nextTab;
        renderThemePicker();
        var focusedTab = themePickerEl.querySelector('[data-action="picker-tab"][data-tab="' + nextTab + '"]');
        if (focusedTab) {
          try { focusedTab.focus({ preventScroll: true }); } catch (error) { focusedTab.focus(); }
        }
        return;
      }
      var swatch = event.target.closest('[data-action="select-theme"]');
      if (swatch) {
        selectTheme(swatch.getAttribute("data-theme-id"), themePickerEl);
        return;
      }
      var fontBtn = event.target.closest('[data-action="select-font"]');
      if (fontBtn) {
        selectFont(fontBtn.getAttribute("data-font-id"), themePickerEl);
        return;
      }
      var bgBtn = event.target.closest('[data-action="select-bg"]');
      if (bgBtn) {
        selectBackground(bgBtn.getAttribute("data-bg-id"), themePickerEl);
        return;
      }
      if (event.target.closest('[data-action="clear-custom-font"]')) {
        clearCustomFont(themePickerEl);
      }
    });
    themePickerEl.addEventListener("input", function (event) {
      if (event.target && event.target.classList && event.target.classList.contains("font-custom-input")) {
        handleCustomFontInput(event.target, themePickerEl);
      }
    });
    themePickerEl.addEventListener("submit", function (event) {
      if (event.target && event.target.getAttribute("data-form") === "custom-font") {
        event.preventDefault();
        var input = event.target.querySelector(".font-custom-input");
        applyCustomFont(input ? input.value : "", themePickerEl);
      }
    });
  }

  document.addEventListener("click", function (event) {
    var path = typeof event.composedPath === "function" ? event.composedPath() : null;
    if (State.themePickerOpen && themePickerEl) {
      var inThemePicker = themePickerEl.contains(event.target) || (path && path.indexOf(themePickerEl) !== -1);
      var inThemeBtn = themeButton && (themeButton.contains(event.target) || (path && path.indexOf(themeButton) !== -1));
      if (!inThemePicker && !inThemeBtn) setThemePickerOpen(false);
    }
    if (State.langPickerOpen && langPickerEl) {
      var inLangPicker = langPickerEl.contains(event.target) || (path && path.indexOf(langPickerEl) !== -1);
      var inDesktopBtn = langToggleEl && (langToggleEl.contains(event.target) || (path && path.indexOf(langToggleEl) !== -1));
      var inMobileBtn = mobileLangToggleEl && (mobileLangToggleEl.contains(event.target) || (path && path.indexOf(mobileLangToggleEl) !== -1));
      if (!inLangPicker && !inDesktopBtn && !inMobileBtn) setLangPickerOpen(false);
    }
  });

  function noteVirtualInputPointer(event) {
    var target = event.target;
    if (!target) return;
    var input = isVirtualKeyboardInput(target) ? target : (target.closest ? target.closest("input, textarea, [contenteditable]") : null);
    if (input && isVirtualKeyboardInput(input)) {
      lastInputPointerTs = Date.now();
    }
  }

  document.addEventListener("pointerdown", noteVirtualInputPointer, true);
  document.addEventListener("touchstart", noteVirtualInputPointer, true);

  document.addEventListener("focusin", function (event) {
    window.clearTimeout(kbBlurTimer);
    if (isVirtualKeyboardInput(event.target) && Date.now() - lastInputPointerTs < 650) {
      kbUserInputFocus = true;
    }
    syncKeyboardVisibility();
  });

  document.addEventListener("focusout", function () {
    window.clearTimeout(kbBlurTimer);
    kbBlurTimer = window.setTimeout(function () {
      if (!isVirtualKeyboardInput(document.activeElement)) {
        kbUserInputFocus = false;
      }
      syncKeyboardVisibility();
    }, 80);
  });

  window.addEventListener("resize", syncKeyboardVisibility);
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", syncKeyboardVisibility);
  }

  if (window.matchMedia) {
    var colorSchemeMq = window.matchMedia("(prefers-color-scheme: dark)");
    var onColorSchemeChange = function () {
      if (Storage.getTheme() === "auto") applyTheme();
    };
    if (typeof colorSchemeMq.addEventListener === "function") colorSchemeMq.addEventListener("change", onColorSchemeChange);
    else if (typeof colorSchemeMq.addListener === "function") colorSchemeMq.addListener(onColorSchemeChange);
  }

  /* Warn before leaving an unfinished run through any in-app link. */
  document.addEventListener("click", function (event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    var link = event.target && event.target.closest ? event.target.closest('a[href^="#/"]') : null;
    if (!link || !activeRun()) return;
    var href = link.getAttribute("href");
    if (!href || href === window.location.hash || goesToSameRun(href)) return;
    event.preventDefault();
    event.stopPropagation();
    confirmLeaveRun(function () {
      State.skipLeaveGuard = true;
      window.location.hash = href;
    });
  }, true);

  /* Warn before closing or reloading the tab mid-run. */
  window.addEventListener("beforeunload", function (event) {
    if (!activeRun()) return;
    event.preventDefault();
    event.returnValue = "";
  });

  window.addEventListener("hashchange", function () {
    if (State.suppressHashChange) {
      State.suppressHashChange = false;
      return;
    }
    if (confirmDialog && confirmDialog.isOpen()) confirmDialog.close(false);
    if (State.themePickerOpen) setThemePickerOpen(false);
    if (State.langPickerOpen) setLangPickerOpen(false);
    if (State.skipLeaveGuard) {
      State.skipLeaveGuard = false;
      renderRoute();
      return;
    }
    if (activeRun() && window.location.hash !== State.lastHash && !goesToSameRun(window.location.hash)) {
      var targetHash = window.location.hash || "#/";
      var stayHash = State.lastHash || "#/";
      State.suppressHashChange = true;
      window.location.hash = stayHash;
      confirmLeaveRun(function () {
        State.skipLeaveGuard = true;
        window.location.hash = targetHash;
      });
      return;
    }
    renderRoute();
  });

  applyTheme();
  applyFont();
  applyBackground();
  updateChrome();
  renderLoading("Loading…");
  if (syncErrorClose) {
    syncErrorClose.addEventListener("click", hideSyncError);
  }

  Storage.onSyncStatus(function (status, message) {
    if (status === "error") showSyncError(message);
    else if (status === "synced") hideSyncError();
  });

  if (Firebase && Firebase.onAuthChange) {
    Firebase.onAuthChange(handleAuthState);
  } else {
    handleAuthState(null);
  }

  if (!Storage.isAvailable()) {
    window.setTimeout(function () { toast("This browser cannot save progress locally."); }, 500);
  }
})();
