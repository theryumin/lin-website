// Cookie notice (2026-12-16): centered popup; styles inside (no dependence on a cached style.css).
// Lin uses only strictly necessary / functional storage; the choice is kept in localStorage («lin.cookieNotice»).
(function () {
  var KEY = 'lin.cookieNotice';
  try { if (localStorage.getItem(KEY) === '1') return; } catch (e) { return; }
  var base = (document.currentScript && document.currentScript.getAttribute('data-base')) || '';
  var css = document.createElement('style');
  css.textContent =
    '.lin-ck-bg{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;padding:20px;' +
    'font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",Roboto,Helvetica,Arial,sans-serif}' +
    '.lin-ck{width:100%;max-width:420px;background:#fff;color:#111;border-radius:28px;padding:28px 24px 22px;text-align:center;box-shadow:0 24px 80px rgba(0,0,0,.25)}' +
    '.lin-ck h3{margin:0 0 10px;font-size:20px;font-weight:700;letter-spacing:-.01em}' +
    '.lin-ck p{margin:0 0 20px;font-size:15px;line-height:1.5;color:#55555c}' +
    '.lin-ck a{color:#111;text-decoration:underline}' +
    '.lin-ck button{display:block;width:100%;height:52px;border:0;border-radius:999px;background:#111;color:#fff;font:inherit;font-size:17px;font-weight:600;cursor:pointer}' +
    '@media (prefers-color-scheme:dark){.lin-ck{background:#1E1E21;color:#F4F4F6}.lin-ck p{color:#A0A0AA}.lin-ck a{color:#F4F4F6}.lin-ck button{background:#F4F4F6;color:#111}}';
  document.head.appendChild(css);
  var bg = document.createElement('div');
  bg.className = 'lin-ck-bg';
  bg.innerHTML = '<div class="lin-ck" role="dialog" aria-modal="true" aria-labelledby="lin-ck-t">' +
    '<h3 id="lin-ck-t">Cookies</h3>' +
    '<p>Lin uses only strictly necessary browser storage to make the site and the web app work. No advertising or tracking cookies. ' +
    'Details in our <a href="' + base + 'cookies/">Cookie Policy</a>.</p>' +
    '<button type="button">OK</button></div>';
  bg.querySelector('button').addEventListener('click', function () {
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
    bg.remove();
  });
  document.body.appendChild(bg);
})();
