// Cookie notice (2026-12-16): slim bar along the bottom edge, like most sites.
// Styles inside (no dependence on a cached style.css). Choice kept in localStorage («lin.cookieNotice»).
(function () {
  var KEY = 'lin.cookieNotice';
  try { if (localStorage.getItem(KEY) === '1') return; } catch (e) { return; }
  var base = (document.currentScript && document.currentScript.getAttribute('data-base')) || '';
  var css = document.createElement('style');
  css.textContent =
    '.lin-ck-bar{position:fixed;left:0;right:0;bottom:0;z-index:9999;background:rgba(255,255,255,.96);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);' +
    'border-top:1px solid rgba(0,0,0,.08);box-shadow:0 -6px 24px rgba(0,0,0,.06);' +
    'font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#111}' +
    '.lin-ck-in{max-width:1080px;margin:0 auto;display:flex;align-items:center;gap:20px;padding:14px 24px calc(14px + env(safe-area-inset-bottom))}' +
    '.lin-ck-in p{margin:0;flex:1;font-size:14px;line-height:1.45;color:#55555c}' +
    '.lin-ck-in a{color:#111;text-decoration:underline;text-underline-offset:2px}' +
    '.lin-ck-in button{flex:none;height:40px;padding:0 22px;border:0;border-radius:999px;background:#111;color:#fff;font:inherit;font-size:14px;font-weight:600;cursor:pointer}' +
    '@media (max-width:640px){.lin-ck-in{flex-direction:column;align-items:stretch;gap:12px;padding:14px 16px calc(14px + env(safe-area-inset-bottom))}.lin-ck-in button{height:44px}}' +
    '@media (prefers-color-scheme:dark){.lin-ck-bar{background:rgba(30,30,33,.96);border-top-color:rgba(255,255,255,.08);color:#F4F4F6}.lin-ck-in p{color:#A0A0AA}.lin-ck-in a{color:#F4F4F6}.lin-ck-in button{background:#F4F4F6;color:#111}}';
  document.head.appendChild(css);
  var bar = document.createElement('div');
  bar.className = 'lin-ck-bar';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Cookie notice');
  bar.innerHTML = '<div class="lin-ck-in"><p>We use only strictly necessary cookies and browser storage to make Lin work — no advertising or tracking. ' +
    'See our <a href="' + base + 'cookies/">Cookie Policy</a>.</p><button type="button">Got it</button></div>';
  bar.querySelector('button').addEventListener('click', function () {
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
    bar.remove();
  });
  document.body.appendChild(bar);
})();
