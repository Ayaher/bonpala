/* Versioned localStorage progress store with an in-memory fallback. */
(function () {
  "use strict";

  var KEY = "globasa.progress.v1";
  var VERSION = 2;
  var SCHEMA_VERSION = 1;
  var SYNC_DEBOUNCE_MS = 1500;

  var memory = null;
  var available = true;
  var currentUserUid = null;
  var syncTimeoutId = null;
  var isDirty = false;
  var syncStatus = "offline";
  var syncStatusCallback = null;
  var suspendSyncScheduling = false;

  function canUseWindow() {
    return typeof window !== "undefined";
  }

  function getLocalStorage() {
    if (!canUseWindow() || !window.localStorage) return null;
    return window.localStorage;
  }

  function defaultLangId() {
    if (canUseWindow() && window.AppLanguages && typeof window.AppLanguages.defaultId === "function") {
      return window.AppLanguages.defaultId();
    }
    return "globasa";
  }

  function resolveLangId(raw) {
    var candidate = typeof raw === "string" ? raw.trim().toLowerCase() : "";
    if (canUseWindow() && window.AppLanguages && typeof window.AppLanguages.list === "function" && window.AppLanguages.list().length > 0) {
      if (candidate && window.AppLanguages.isValid(candidate)) return candidate;
      return window.AppLanguages.defaultId();
    }
    return candidate || defaultLangId();
  }

  function emptyBucket() {
    return {
      concepts: {},
      lastConcept: null
    };
  }

  function ensureBucket(state, langId) {
    if (!state.languages || typeof state.languages !== "object") {
      state.languages = {};
    }
    var id = langId || resolveLangId(state.settings && state.settings.language);
    if (!state.languages[id] || typeof state.languages[id] !== "object") {
      state.languages[id] = emptyBucket();
    }
    var bucket = state.languages[id];
    if (!bucket.concepts || typeof bucket.concepts !== "object") bucket.concepts = {};
    if (typeof bucket.lastConcept !== "string") bucket.lastConcept = null;
    return bucket;
  }

  function syncActiveBucketPointers(state) {
    var bucket = ensureBucket(state, resolveLangId(state.settings && state.settings.language));
    state.concepts = bucket.concepts;
    state.lastConcept = bucket.lastConcept;
  }

  function emptyState() {
    var langId = defaultLangId();
    var languages = {};
    languages[langId] = emptyBucket();
    return {
      version: VERSION,
      concepts: languages[langId].concepts,
      lastConcept: null,
      languages: languages,
      settings: { language: langId, theme: "auto", font: "default", customFont: "", background: "empty", wordLookup: true, customKeyboard: true }
    };
  }

  function read() {
    if (memory) return memory;
    try {
      var localStorage = getLocalStorage();
      if (!localStorage) {
        memory = emptyState();
        available = false;
        return memory;
      }
      var raw = localStorage.getItem(KEY);
      if (!raw) {
        memory = emptyState();
        return memory;
      }
      var parsed = JSON.parse(raw);
      memory = migrate(parsed);
    } catch (error) {
      available = false;
      memory = emptyState();
    }
    return memory;
  }

  function migrate(value) {
    if (!value || typeof value !== "object") return emptyState();
    var state = emptyState();
    state.settings = Object.assign(state.settings, value.settings || {});
    if (state.settings.font === "reading-sans") {
      state.settings.font = "default";
    }
    if (typeof state.settings.language !== "string" || !state.settings.language.trim()) {
      state.settings.language = defaultLangId();
    }
    state.languages = {};
    if (value.languages && typeof value.languages === "object") {
      var langKeys = Object.keys(value.languages);
      for (var i = 0; i < langKeys.length; i += 1) {
        var lk = langKeys[i];
        var rawBucket = value.languages[lk];
        if (rawBucket && typeof rawBucket === "object") {
          state.languages[lk] = {
            concepts: rawBucket.concepts && typeof rawBucket.concepts === "object" ? rawBucket.concepts : {},
            lastConcept: typeof rawBucket.lastConcept === "string" ? rawBucket.lastConcept : null
          };
        }
      }
    }
    var hasLegacyConcepts = value.concepts && typeof value.concepts === "object" && Object.keys(value.concepts).length > 0;
    var hasLegacyLast = typeof value.lastConcept === "string" && value.lastConcept.length > 0;
    if (!state.languages.globasa && (hasLegacyConcepts || hasLegacyLast)) {
      state.languages.globasa = {
        concepts: value.concepts && typeof value.concepts === "object" ? value.concepts : {},
        lastConcept: typeof value.lastConcept === "string" ? value.lastConcept : null
      };
    } else if (state.languages.globasa && (hasLegacyConcepts || hasLegacyLast)) {
      /* If legacy top-level fields exist without being empty, keep bucket as authoritative when non-empty. */
      if (!Object.keys(state.languages.globasa.concepts).length && hasLegacyConcepts) {
        state.languages.globasa.concepts = value.concepts;
      }
      if (!state.languages.globasa.lastConcept && hasLegacyLast) {
        state.languages.globasa.lastConcept = value.lastConcept;
      }
    }
    syncActiveBucketPointers(state);
    state.version = VERSION;
    return state;
  }

  function write(state, options) {
    var opts = options || {};
    memory = state;
    try {
      var localStorage = getLocalStorage();
      if (!localStorage) {
        available = false;
      } else {
        localStorage.setItem(KEY, JSON.stringify(state));
      }
    } catch (error) {
      available = false;
    }
    if (!opts.skipCloud && !suspendSyncScheduling) {
      scheduleCloudSave();
    }
  }

  function activeBucket(state) {
    var bucket = ensureBucket(state, resolveLangId(state.settings && state.settings.language));
    state.concepts = bucket.concepts;
    state.lastConcept = bucket.lastConcept;
    return bucket;
  }

  function conceptRecord(state, conceptId) {
    var bucket = activeBucket(state);
    if (!bucket.concepts[conceptId]) {
      bucket.concepts[conceptId] = {
        answers: {},
        bestScore: null,
        lastScore: null,
        runs: 0,
        lastRunAt: null
      };
    }
    var record = bucket.concepts[conceptId];
    record.answers = record.answers || {};
    return record;
  }

  function getConcept(conceptId) {
    var state = read();
    var bucket = activeBucket(state);
    var record = bucket.concepts[conceptId];
    if (!record) return null;
    record.answers = record.answers || {};
    record.bestScore = typeof record.bestScore === "number" ? record.bestScore : null;
    record.lastScore = typeof record.lastScore === "number" ? record.lastScore : null;
    record.runs = typeof record.runs === "number" ? record.runs : 0;
    record.review = record.review && typeof record.review === "object" ? record.review : null;
    return record;
  }

  function recordAnswer(conceptId, exerciseId, correct) {
    var state = read();
    var bucket = activeBucket(state);
    var record = conceptRecord(state, conceptId);
    var previous = record.answers[exerciseId] || { attempts: 0 };
    record.answers[exerciseId] = {
      correct: Boolean(correct),
      attempts: previous.attempts + 1,
      updatedAt: new Date().toISOString()
    };
    bucket.lastConcept = conceptId;
    state.lastConcept = conceptId;
    write(state);
    return record.answers[exerciseId];
  }

  function finishLesson(conceptId, score, total) {
    var state = read();
    var bucket = activeBucket(state);
    var record = conceptRecord(state, conceptId);
    var normalizedScore = Math.max(0, Math.min(total, Number(score) || 0));
    record.lastScore = normalizedScore;
    record.bestScore = record.bestScore == null ? normalizedScore : Math.max(record.bestScore, normalizedScore);
    record.runs = (record.runs || 0) + 1;
    record.lastRunAt = new Date().toISOString();
    bucket.lastConcept = conceptId;
    state.lastConcept = conceptId;
    write(state);
    return record;
  }

  function setLastConcept(conceptId) {
    var state = read();
    var bucket = activeBucket(state);
    bucket.lastConcept = conceptId;
    state.lastConcept = conceptId;
    write(state);
  }

  function getLastConcept() {
    var state = read();
    return activeBucket(state).lastConcept;
  }

  function getLanguage() {
    var state = read();
    return resolveLangId(state.settings && state.settings.language);
  }

  function setLanguage(langId) {
    var state = read();
    var resolved = resolveLangId(langId);
    state.settings.language = resolved;
    syncActiveBucketPointers(state);
    write(state);
    return resolved;
  }

  function resetLanguage(langId) {
    var state = read();
    var target = langId ? resolveLangId(langId) : resolveLangId(state.settings && state.settings.language);
    if (!state.languages || typeof state.languages !== "object") state.languages = {};
    state.languages[target] = emptyBucket();
    syncActiveBucketPointers(state);
    write(state);
  }

  /* Spaced-repetition state lives beside the answers so a single record holds
     everything known about a lesson. */
  function setReview(conceptId, review) {
    var state = read();
    var record = conceptRecord(state, conceptId);
    record.review = review;
    write(state);
    return record.review;
  }

  function getTheme() {
    return read().settings.theme || "auto";
  }

  function setTheme(theme) {
    var state = read();
    var valid = window.GlobasaThemes && window.GlobasaThemes.isValid ?
      window.GlobasaThemes.isValid(theme) :
      (typeof theme === "string" && theme.length > 0);
    state.settings.theme = valid ? theme : "auto";
    write(state);
  }

  function sanitizeFontName(value) {
    if (window.GlobasaFonts && window.GlobasaFonts.sanitizeCustomName) {
      return window.GlobasaFonts.sanitizeCustomName(value);
    }
    return String(value == null ? "" : value)
      .replace(/["'`;{}\\\\<>\r\n\t]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 64);
  }

  function getFont() {
    return read().settings.font || "default";
  }

  function setFont(font) {
    var state = read();
    var valid = window.GlobasaFonts && window.GlobasaFonts.isValid ?
      window.GlobasaFonts.isValid(font) :
      (typeof font === "string" && font.length > 0);
    state.settings.font = valid ? font : "default";
    write(state);
  }

  function getCustomFont() {
    var value = read().settings.customFont;
    return typeof value === "string" ? value : "";
  }

  function setCustomFont(name) {
    var state = read();
    state.settings.customFont = sanitizeFontName(name);
    write(state);
  }

  function getBackground() {
    return read().settings.background || "empty";
  }

  function setBackground(bg) {
    var state = read();
    var valid = window.GlobasaBackgrounds && window.GlobasaBackgrounds.isValid ?
      window.GlobasaBackgrounds.isValid(bg) :
      (typeof bg === "string" && bg.length > 0);
    state.settings.background = valid ? bg : "empty";
    write(state);
  }

  function resetAppearance() {
    var state = read();
    state.settings.theme = "auto";
    state.settings.font = "default";
    state.settings.customFont = "";
    state.settings.background = "empty";
    write(state);
  }

  function getDynamic() {
    return Boolean(read().settings.dynamic);
  }

  function setDynamic(on) {
    var state = read();
    state.settings.dynamic = Boolean(on);
    write(state);
  }

  function getWordLookup() {
    return read().settings.wordLookup !== false;
  }

  function setWordLookup(on) {
    var state = read();
    state.settings.wordLookup = Boolean(on);
    write(state);
  }

  function getCustomKeyboard() {
    return read().settings.customKeyboard !== false;
  }

  function setCustomKeyboard(on) {
    var state = read();
    state.settings.customKeyboard = Boolean(on);
    write(state);
  }

  function reset() {
    memory = emptyState();
    try {
      var localStorage = getLocalStorage();
      if (localStorage) localStorage.removeItem(KEY);
      else available = false;
    } catch (error) {
      available = false;
    }
    write(memory);
  }

  function exportState() {
    return JSON.parse(JSON.stringify(read()));
  }

  function notifySyncStatus(status, message) {
    syncStatus = status;
    if (typeof syncStatusCallback === "function") {
      syncStatusCallback(status, message || "");
    }
  }

  function firebaseService() {
    if (!canUseWindow()) return null;
    return window.FirebaseService || null;
  }

  function canSyncToCloud() {
    var service = firebaseService();
    return Boolean(currentUserUid && service && service.isReady && service.isReady());
  }

  function clearPendingSync() {
    if (!syncTimeoutId) return;
    window.clearTimeout(syncTimeoutId);
    syncTimeoutId = null;
  }

  function cloudPayload() {
    return {
      payload: exportState(),
      schemaVersion: SCHEMA_VERSION,
      updatedAt: firebaseService().serverTimestamp()
    };
  }

  function writeRemoteState() {
    if (!canSyncToCloud()) return Promise.resolve(false);
    var service = firebaseService();
    var ref = service.getUserDocRef(currentUserUid);
    notifySyncStatus("syncing");
    return ref.set(cloudPayload(), { merge: true }).then(function () {
      isDirty = false;
      notifySyncStatus("synced");
      return true;
    }).catch(function (error) {
      notifySyncStatus("error", error && error.message ? error.message : "Cloud sync failed.");
      throw error;
    });
  }

  function scheduleCloudSave() {
    if (!currentUserUid) return;
    isDirty = true;
    if (!canSyncToCloud()) {
      notifySyncStatus("offline");
      return;
    }
    clearPendingSync();
    syncTimeoutId = window.setTimeout(function () {
      syncTimeoutId = null;
      if (!isDirty) return;
      writeRemoteState().catch(function () {});
    }, SYNC_DEBOUNCE_MS);
  }

  function flushCloudSave() {
    clearPendingSync();
    if (!isDirty) return Promise.resolve(true);
    if (!canSyncToCloud()) {
      notifySyncStatus("offline");
      return Promise.reject(new Error("Cloud sync is not available."));
    }
    return writeRemoteState();
  }

  function initCloudSync(uid) {
    currentUserUid = uid || null;
    isDirty = false;
    clearPendingSync();
    if (!currentUserUid) {
      notifySyncStatus("offline");
      return Promise.resolve(false);
    }
    if (!canSyncToCloud()) {
      notifySyncStatus("offline");
      return Promise.reject(new Error("Firebase is not configured."));
    }

    notifySyncStatus("syncing");
    var service = firebaseService();
    var ref = service.getUserDocRef(currentUserUid);
    return ref.get().then(function (snapshot) {
      if (snapshot.exists) {
        var remote = snapshot.data() || {};
        var remoteState = remote.payload;
        if (remoteState && typeof remoteState === "object") {
          suspendSyncScheduling = true;
          write(migrate(remoteState), { skipCloud: true });
          suspendSyncScheduling = false;
        }
        notifySyncStatus("synced");
        return true;
      }
      return writeRemoteState();
    }).catch(function (error) {
      notifySyncStatus("error", error && error.message ? error.message : "Initial sync failed.");
      throw error;
    });
  }

  function clearCloudSession() {
    var pending = isDirty ? flushCloudSave() : Promise.resolve(true);
    return pending.then(function () {
      currentUserUid = null;
      isDirty = false;
      clearPendingSync();
      notifySyncStatus("offline");
      return true;
    });
  }

  function onSyncStatus(callback) {
    syncStatusCallback = typeof callback === "function" ? callback : null;
    if (syncStatusCallback) syncStatusCallback(syncStatus, "");
  }

  if (canUseWindow() && typeof window.addEventListener === "function") {
    window.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden" && isDirty) flushCloudSave().catch(function () {});
    });
    window.addEventListener("beforeunload", function () {
      if (isDirty) flushCloudSave().catch(function () {});
    });
  }

  window.GlobasaStorage = {
    getState: read,
    getConcept: getConcept,
    recordAnswer: recordAnswer,
    finishLesson: finishLesson,
    setLastConcept: setLastConcept,
    getLastConcept: getLastConcept,
    getLanguage: getLanguage,
    setLanguage: setLanguage,
    resetLanguage: resetLanguage,
    setReview: setReview,
    getTheme: getTheme,
    setTheme: setTheme,
    getFont: getFont,
    setFont: setFont,
    getCustomFont: getCustomFont,
    setCustomFont: setCustomFont,
    getBackground: getBackground,
    setBackground: setBackground,
    resetAppearance: resetAppearance,
    getDynamic: getDynamic,
    setDynamic: setDynamic,
    getWordLookup: getWordLookup,
    setWordLookup: setWordLookup,
    getCustomKeyboard: getCustomKeyboard,
    setCustomKeyboard: setCustomKeyboard,
    reset: reset,
    exportState: exportState,
    initCloudSync: initCloudSync,
    flushCloudSave: flushCloudSave,
    clearCloudSession: clearCloudSession,
    onSyncStatus: onSyncStatus,
    getSyncStatus: function () { return syncStatus; },
    isAvailable: function () {
      return available;
    }
  };
})();
