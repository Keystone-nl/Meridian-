/* "Install our app" popup. */
(function () {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () {});
  var standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (standalone || window.self !== window.top) return;   /* already installed, or inside the admin mini view */
  try { if (sessionStorage.getItem('mtInstallClosed')) return; } catch (e) {}

  var ua = navigator.userAgent;
  var iPad = /iPad/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var iOS = iPad || /iPhone|iPod/.test(ua);
  var deferred = null, box = null;

  function steps() {
    if (iOS) return 'Tap the <b>Share</b> button' + (iPad ? ' at the top' : '') + ' (square with an arrow), choose <b>Add to Home Screen</b>, then tap <b>Add</b>. If you don\'t see it, open this page in Safari.';
    if (/Android/.test(ua)) return 'Open your browser menu, then tap <b>Install app</b> or <b>Add to Home screen</b>.';
    if (/Edg|Chrome/.test(ua)) return 'Click the install icon in the address bar, or open the browser menu and choose to install this site.';
    if (/Safari/.test(ua)) return 'In the menu bar, choose <b>File</b>, then <b>Add to Dock</b>.';
    return 'This browser can\'t install the app. Open this page in Chrome or Edge.';
  }
  function close() {
    if (box) box.remove();
    box = null;
    try { sessionStorage.setItem('mtInstallClosed', '1'); } catch (e) {}
  }
  function show() {
    var css = document.createElement('style');
    css.textContent = '#mtInstall{position:fixed;z-index:2147483647;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));max-width:380px;margin-left:auto;padding:16px;border-radius:18px;background:#06281d;color:#fff;border:1px solid #ffffff33;box-shadow:0 12px 40px #0008;font:14px/1.45 system-ui,sans-serif;text-align:left}'
      + '#mtInstall .h{display:flex;gap:12px;align-items:center}#mtInstall img{width:44px;height:44px;border-radius:10px;}#mtInstall b{font-weight:700}'
      + '#mtInstall .a{display:flex;gap:8px;margin-top:12px}#mtInstall button{flex:1;padding:11px;border-radius:999px;border:1px solid #ffffff55;background:transparent;color:#fff;font:700 14px system-ui,sans-serif;cursor:pointer}'
      + '#mtInstall .go{background:#bef264;border-color:#bef264;color:#06281d}#mtInstall .s{margin:12px 0 0}';
    document.head.appendChild(css);
    box = document.createElement('div');
    box.id = 'mtInstall';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Install the Meridian app');
    box.innerHTML = '<div class="h"><img src="icons/icon-192.png" alt=""><div><b>Install the Meridian app</b><br>Open your bank straight from your home screen or desktop.</div></div>'
      + '<p class="s" hidden></p><div class="a"><button type="button" class="no">Not now</button><button type="button" class="go">Install</button></div>';
    document.body.appendChild(box);
    box.querySelector('.no').onclick = close;
    box.querySelector('.go').onclick = function () {
      if (deferred) {   /* Android, Windows, Mac, Linux in Chrome or Edge: opens the system install box */
        deferred.prompt();
        deferred.userChoice.then(close);
        deferred = null;
        return;
      }
      var s = box.querySelector('.s');
      s.innerHTML = steps();
      s.hidden = false;
      this.hidden = true;
    };
  }
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; });
  window.addEventListener('appinstalled', close);
  setTimeout(show, 1200);
})();
