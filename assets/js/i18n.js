/* =====================================================================
   i18n.js - language support (English / Spanish).

   How it works, in plain words:
   - The pages and scripts are written in ENGLISH. English is the default
     and nothing changes if you never touch the language button.
   - The chosen language ("en" or "es") is saved in localStorage under
     "ts.lang". Every page and iframe on the site reads the same value.
   - When the language is Spanish, this file looks at every piece of text
     on the page and swaps it for the Spanish version from lang-es.js.
     It does the same for placeholders, aria-labels and titles.
   - Text that scripts add LATER (the cart, the table, the chat...) is
     translated too, because we watch the page for changes.
   - The language button in the top banner (see layout.js) calls
     setLang(), which saves the choice and reloads the page. Reloading
     keeps things simple: every script just starts again in the new language.

   Handy things:
     t('Some English text')   -> the text in the current language (or the
                                 same text back if there is no translation)
     currentLang()            -> 'en' or 'es'
     setLang('es')            -> switch language and reload

   Why a dictionary instead of putting data-i18n on every element? So the
   HTML and scripts stay readable and the Pendo-tagging practice elements
   (ids, classes, structure) are exactly the same in both languages.

   Loaded in the <head> of every page, after lang-es.js.
   ===================================================================== */

(function () {
  var KEY = 'ts.lang';
  var LANGUAGES = ['en', 'es'];             // add new language codes here (and a lang-xx.js file)

  // ---------- 1. WHICH LANGUAGE? ----------
  function getLang() {
    var saved = localStorage.getItem(KEY);
    return LANGUAGES.indexOf(saved) !== -1 ? saved : 'en';
  }
  var lang = getLang();

  window.currentLang = getLang;

  window.setLang = function (next) {
    localStorage.setItem(KEY, next);
    location.reload();                      // start every script again in the new language
  };

  // Tell the browser (and screen readers) which language the page is in.
  document.documentElement.setAttribute('lang', lang);

  // English needs no work at all: stop here, with a t() that returns its input.
  if (lang === 'en') {
    window.t = function (text) { return text; };
    return;
  }


  // ---------- 2. TRANSLATING ONE PIECE OF TEXT ----------
  var table = (window.TS_LANGUAGES && window.TS_LANGUAGES[lang]) || { words: {}, patterns: [] };

  // Looks for a translation of a piece of text. Returns undefined if there isn't one.
  function lookup(text) {
    // Extra spaces and line breaks in the HTML don't matter.
    var key = text.replace(/\s+/g, ' ').trim();
    if (!key) return undefined;

    // 1) An exact match in the word list.
    if (Object.prototype.hasOwnProperty.call(table.words, key)) return table.words[key];

    // 2) A pattern (text with a number or name in it).
    for (var i = 0; i < table.patterns.length; i++) {
      var match = key.match(table.patterns[i][0]);
      if (match) return table.patterns[i][1](match, window.t);
    }
    return undefined;
  }

  // The public helper. Keeps any spaces around the text as they were.
  window.t = function (text) {
    if (typeof text !== 'string') return text;
    var translated = lookup(text);
    if (translated === undefined) return text;
    var before = text.match(/^\s*/)[0];
    var after  = text.match(/\s*$/)[0];
    return before + translated + after;
  };


  // ---------- 3. TRANSLATING THE PAGE ----------
  var ATTRIBUTES = ['placeholder', 'aria-label', 'title'];

  // Parts of the page we never touch: code, things the visitor typed,
  // and the simulator's technical log.
  var SKIP = 'script, style, .msg-user, #sim-log, [data-no-i18n]';

  function translateTextNode(node) {
    var parent = node.parentElement;
    // (A textarea's text is what the visitor typed, so leave it alone.
    // Its placeholder and aria-label are still translated below.)
    if (!parent || parent.closest(SKIP + ', textarea')) return;
    var translated = window.t(node.nodeValue);
    if (translated !== node.nodeValue) node.nodeValue = translated;   // only write when it changed
  }

  function translateAttributes(element) {
    if (element.nodeType !== 1 || element.closest(SKIP)) return;
    ATTRIBUTES.forEach(function (name) {
      if (!element.hasAttribute(name)) return;
      var current = element.getAttribute(name);
      var translated = window.t(current);
      if (translated !== current) element.setAttribute(name, translated);
    });
  }

  // Translate everything inside (and including) one element.
  function translateTree(root) {
    if (root.nodeType === 3) { translateTextNode(root); return; }
    if (root.nodeType !== 1) return;

    translateAttributes(root);
    root.querySelectorAll('[placeholder], [aria-label], [title]').forEach(translateAttributes);

    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) translateTextNode(node);
  }


  // ---------- 4. WATCH FOR TEXT ADDED LATER ----------
  function watchForChanges() {
    var observer = new MutationObserver(function (changes) {
      changes.forEach(function (change) {
        if (change.type === 'childList') {
          change.addedNodes.forEach(translateTree);
        } else if (change.type === 'characterData') {
          translateTextNode(change.target);
        } else if (change.type === 'attributes') {
          translateAttributes(change.target);
        }
      });
    });
    observer.observe(document.body, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRIBUTES
    });
  }


  // ---------- 5. GO! ----------
  // Wait until the whole page and its scripts have run (the nav, tables and
  // other scripts build their text while loading), then translate once and
  // keep watching.
  document.addEventListener('DOMContentLoaded', function () {
    document.title = window.t(document.title);
    translateTree(document.body);
    watchForChanges();
  });
})();
