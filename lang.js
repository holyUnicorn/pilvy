(function () {
  var names = { en: 'English', ru: 'Русский' };
  var button = document.getElementById('lang-button');
  var menu = document.getElementById('lang-menu');

  function apply(lang) {
    if (!names[lang]) lang = 'en';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-lang]').forEach(function (block) {
      block.hidden = block.getAttribute('data-lang') !== lang;
    });
    document.querySelectorAll('[data-set-lang]').forEach(function (item) {
      item.setAttribute('aria-current', String(item.getAttribute('data-set-lang') === lang));
    });
    button.textContent = names[lang];
  }

  function close() {
    menu.hidden = true;
    button.setAttribute('aria-expanded', 'false');
  }

  var saved = null;
  try { saved = localStorage.getItem('pilvy-lang'); } catch (error) { saved = null; }
  apply(new URLSearchParams(location.search).get('lang') || saved || 'en');

  button.addEventListener('click', function (event) {
    event.stopPropagation();
    menu.hidden = !menu.hidden;
    button.setAttribute('aria-expanded', String(!menu.hidden));
  });
  menu.addEventListener('click', function (event) {
    var lang = event.target.getAttribute('data-set-lang');
    if (!lang) return;
    try { localStorage.setItem('pilvy-lang', lang); } catch (error) { saved = null; }
    apply(lang);
    close();
  });
  document.addEventListener('click', close);
})();
