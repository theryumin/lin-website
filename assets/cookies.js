// Cookie notice (2026-12-16): Lin uses only strictly necessary / functional storage.
// Shown until closed; the choice itself is kept in localStorage («lin.cookieNotice»).
(function () {
  var KEY = 'lin.cookieNotice';
  try { if (localStorage.getItem(KEY) === '1') return; } catch (e) { return; }
  var base = document.currentScript && document.currentScript.getAttribute('data-base') || '';
  var box = document.createElement('div');
  box.className = 'cookie-note';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'Cookie notice');
  box.innerHTML = '<p>Lin uses only strictly necessary browser storage to make the site and app work. No advertising or tracking cookies. ' +
    '<a href="' + base + 'cookies/">Cookie Policy</a></p><button type="button">OK</button>';
  box.querySelector('button').addEventListener('click', function () {
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
    box.remove();
  });
  document.body.appendChild(box);
})();
