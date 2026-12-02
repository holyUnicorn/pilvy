(function () {
  var names = {en: 'English', de: 'Deutsch', es: 'Español', fr: 'Français', it: 'Italiano', ru: 'Русский'};
  var button = document.getElementById('lang-button');
  var label = document.getElementById('lang-name');
  var menu = document.getElementById('lang-menu');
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
    if (document.body.getAttribute('data-titled') !== 'true') document.title = baseTitle;
  }

  function setOpen(isOpen) {
    menu.hidden = !isOpen;
    button.setAttribute('aria-expanded', String(isOpen));
  }

  var saved = null;
  try { saved = localStorage.getItem('pilvy-lang'); } catch (error) { saved = null; }
  apply(new URLSearchParams(location.search).get('lang') || saved || 'en');

  button.addEventListener('click', function (event) {
    event.stopPropagation();
    setOpen(menu.hidden);
  });
  menu.addEventListener('click', function (event) {
    var item = event.target.closest('[data-set-lang]');
    if (!item) return;
    var lang = item.getAttribute('data-set-lang');
    try { localStorage.setItem('pilvy-lang', lang); } catch (error) { saved = null; }
    apply(lang);
    setOpen(false);
  });
  document.addEventListener('click', function () { setOpen(false); });
  document.addEventListener('keydown', function (event) { if (event.key === 'Escape') setOpen(false); });
})();
