(function () {
  var names = {en: 'English', de: 'Deutsch', es: 'Español', fr: 'Français', it: 'Italiano', ru: 'Русский'};
  var themeNames = {en: {auto: 'Auto', light: 'Light', dark: 'Dark'}, de: {auto: 'Automatisch', light: 'Hell', dark: 'Dunkel'}, es: {auto: 'Automático', light: 'Claro', dark: 'Oscuro'}, fr: {auto: 'Automatique', light: 'Clair', dark: 'Sombre'}, it: {auto: 'Automatico', light: 'Chiaro', dark: 'Scuro'}, ru: {auto: 'Авто', light: 'Светлая', dark: 'Тёмная'}};
  var button = document.getElementById('lang-button');
  var label = document.getElementById('lang-name');
  var menu = document.getElementById('lang-menu');
  var themeButton = document.getElementById('theme-button');
  var themeMenu = document.getElementById('theme-menu');
  var root = document.documentElement;
  var darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  var baseTitle = document.title;

  function apply(lang) {
    if (!names[lang]) lang = 'en';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-lang]').forEach(function (block) {
      var isCurrent = block.getAttribute('data-lang') === lang;
      block.hidden = !isCurrent;
      if (isCurrent && document.body.getAttribute('data-titled') === 'true') {
        document.title = 'Pilvy — ' + block.querySelector('h1').textContent;
      }
    });
    document.querySelectorAll('[data-set-lang]').forEach(function (item) {
      item.setAttribute('aria-current', String(item.getAttribute('data-set-lang') === lang));
    });
    label.textContent = names[lang];
    document.querySelectorAll('[data-set-theme]').forEach(function (item) {
      item.firstElementChild.textContent = themeNames[lang][item.getAttribute('data-set-theme')];
    });
    if (document.body.getAttribute('data-titled') !== 'true') document.title = baseTitle;
  }

  function setOpen(isOpen) {
    menu.hidden = !isOpen;
    button.setAttribute('aria-expanded', String(isOpen));
  }

  function setThemeOpen(isOpen) {
    themeMenu.hidden = !isOpen;
    themeButton.setAttribute('aria-expanded', String(isOpen));
  }

  function applyTheme(mode) {
    var isDark = mode === 'dark' || (mode === 'auto' && darkQuery.matches);
    root.setAttribute('data-theme', isDark ? 'dark' : 'light');
    root.setAttribute('data-theme-mode', mode);
    document.querySelectorAll('[data-set-theme]').forEach(function (item) {
      item.setAttribute('aria-current', String(item.getAttribute('data-set-theme') === mode));
    });
  }

  var saved = null;
  try { saved = localStorage.getItem('pilvy-lang'); } catch (error) { saved = null; }
  apply(new URLSearchParams(location.search).get('lang') || saved || 'en');

  applyTheme(root.getAttribute('data-theme-mode') || 'auto');
  darkQuery.addEventListener('change', function () { applyTheme(root.getAttribute('data-theme-mode')); });
  window.addEventListener('hashchange', function () {
    var match = location.hash.match(/theme=(light|dark)/);
    if (match) applyTheme(match[1]);
  });

  button.addEventListener('click', function (event) {
    event.stopPropagation();
    setThemeOpen(false);
    setOpen(menu.hidden);
  });
  themeButton.addEventListener('click', function (event) {
    event.stopPropagation();
    setOpen(false);
    setThemeOpen(themeMenu.hidden);
  });
  themeMenu.addEventListener('click', function (event) {
    var item = event.target.closest('[data-set-theme]');
    if (!item) return;
    var mode = item.getAttribute('data-set-theme');
    try { localStorage.setItem('pilvy-theme', mode); } catch (error) { saved = null; }
    applyTheme(mode);
    setThemeOpen(false);
  });
  menu.addEventListener('click', function (event) {
    var item = event.target.closest('[data-set-lang]');
    if (!item) return;
    var lang = item.getAttribute('data-set-lang');
    try { localStorage.setItem('pilvy-lang', lang); } catch (error) { saved = null; }
    apply(lang);
    setOpen(false);
  });
  document.addEventListener('click', function () {
    setOpen(false);
    setThemeOpen(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    setOpen(false);
    setThemeOpen(false);
  });
})();
