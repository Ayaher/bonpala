/* Multi-language pack registry.
   Each language registers itself via AppLanguages.register(pack) from data/<id>/pack.js.
   Removing a language's <script> tags leaves a clean single-language build with zero JS edits. */
(function () {
  "use strict";

  var packs = [];
  var byId = Object.create(null);
  var activeId = null;

  function register(pack) {
    if (!pack || typeof pack.id !== "string" || !pack.id.trim()) return null;
    var id = pack.id.trim().toLowerCase();
    var entry = Object.assign({}, pack, { id: id });
    if (byId[id]) {
      for (var i = 0; i < packs.length; i += 1) {
        if (packs[i].id === id) {
          packs[i] = entry;
          break;
        }
      }
    } else {
      packs.push(entry);
    }
    byId[id] = entry;
    if (!activeId) activeId = id;
    return entry;
  }

  function list() {
    return packs.slice();
  }

  function get(id) {
    if (!id) return null;
    return byId[String(id).trim().toLowerCase()] || null;
  }

  function isValid(id) {
    return Boolean(get(id));
  }

  function defaultId() {
    if (byId.globasa) return "globasa";
    return packs.length ? packs[0].id : "globasa";
  }

  function getActiveId() {
    if (activeId && byId[activeId]) return activeId;
    return defaultId();
  }

  function setActive(id) {
    var pack = get(id);
    if (pack) {
      activeId = pack.id;
    } else if (!activeId || !byId[activeId]) {
      activeId = defaultId();
    }
    return active();
  }

  function active() {
    var id = getActiveId();
    return byId[id] || packs[0] || null;
  }

  function hasMultiple() {
    return packs.length > 1;
  }

  function hasCapability(cap, langId) {
    var pack = langId ? get(langId) : active();
    return Boolean(pack && pack.capabilities && pack.capabilities[cap]);
  }

  function defaultRouteFor(langId) {
    var pack = langId ? get(langId) : active();
    return (pack && typeof pack.defaultRoute === "string" && pack.defaultRoute) ? pack.defaultRoute : "#/";
  }

  function routeAllowed(viewName, langId) {
    var pack = langId ? get(langId) : active();
    if (!pack) return true;
    if (viewName === "settings" || viewName === "not-found") return true;
    if (viewName === "dashboard" || viewName === "area" || viewName === "lesson" ||
        viewName === "reading" || viewName === "exercise" || viewName === "results") {
      return hasCapability("home", pack.id);
    }
    if (viewName === "grammar" || viewName === "reference") {
      return hasCapability("grammar", pack.id);
    }
    if (viewName === "dictionary" || viewName === "dictionary-classes") {
      return hasCapability("dictionary", pack.id);
    }
    if (viewName === "reader") {
      return hasCapability("reader", pack.id);
    }
    return false;
  }

  function routeOnLanguageSwitch(route, langId) {
    var fallback = defaultRouteFor(langId);
    if (!route || !route.view) return fallback;
    var view = route.view;
    if (!routeAllowed(view, langId)) return fallback;
    if (view === "area" || view === "lesson" || view === "reading" ||
        view === "exercise" || view === "results" || view === "not-found") {
      return hasCapability("home", langId) ? "#/" : fallback;
    }
    if ((view === "grammar" && route.chapter) || view === "reference") {
      return hasCapability("grammar", langId) ? "#/grammar" : fallback;
    }
    return null;
  }

  function navVisible(navKey, langId) {
    if (navKey === "settings") return true;
    return hasCapability(navKey, langId);
  }

  window.AppLanguages = {
    register: register,
    list: list,
    get: get,
    isValid: isValid,
    defaultId: defaultId,
    getActiveId: getActiveId,
    setActive: setActive,
    active: active,
    hasMultiple: hasMultiple,
    hasCapability: hasCapability,
    defaultRouteFor: defaultRouteFor,
    routeAllowed: routeAllowed,
    routeOnLanguageSwitch: routeOnLanguageSwitch,
    navVisible: navVisible
  };
})();
