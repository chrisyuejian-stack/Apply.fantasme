/* 枫琴申请工作站 · 静态 CDN 自动容灾降级守护（严格遵循 script-src 'self'，零内联脚本） */
(function () {
  'use strict';
  if (window.__fqCdnGuard) return;
  window.__fqCdnGuard = true;

  var scriptRecovered = false;
  var loadedScripts = new WeakSet();

  document.addEventListener('load', function (e) {
    var el = e.target;
    if (el && el.tagName === 'SCRIPT' && el.dataset && el.dataset.fallback) {
      loadedScripts.add(el);
    }
  }, true);

  function recoverStylesheet(link) {
    if (!link || !link.dataset || !link.dataset.fallback || link.dataset.retried) return;
    link.dataset.retried = '1';
    var next = document.createElement('link');
    next.rel = 'stylesheet';
    next.href = link.dataset.fallback;
    (link.parentNode || document.head).insertBefore(next, link.nextSibling);
  }

  function recoverImage(img) {
    if (!img || !img.dataset || !img.dataset.fallback || img.dataset.retried) return false;
    img.dataset.retried = '1';
    img.src = img.dataset.fallback;
    return true;
  }

  function recoverScripts() {
    if (scriptRecovered) return;
    var nodes = document.querySelectorAll('script[data-fallback]');
    var pending = [];
    for (var i = 0; i < nodes.length; i++) {
      if (!loadedScripts.has(nodes[i]) && !nodes[i].dataset.retried) pending.push(nodes[i]);
    }
    if (!pending.length) return;
    scriptRecovered = true;
    for (var j = 0; j < pending.length; j++) {
      var orig = pending[j];
      orig.dataset.retried = '1';
      var fb = document.createElement('script');
      fb.src = orig.dataset.fallback;
      fb.async = false;
      (orig.parentNode || document.body || document.head).appendChild(fb);
    }
  }

  window.addEventListener('error', function (e) {
    var el = e.target;
    if (!el || !el.tagName || !el.dataset || !el.dataset.fallback) return;
    if (el.tagName === 'LINK') recoverStylesheet(el);
    else if (el.tagName === 'IMG') {
      if (recoverImage(el) && typeof e.stopImmediatePropagation === 'function') {
        e.stopImmediatePropagation();
      }
    } else if (el.tagName === 'SCRIPT') recoverScripts();
  }, true);

  setTimeout(function () {
    var links = document.querySelectorAll('link[rel="stylesheet"][data-fallback]');
    for (var i = 0; i < links.length; i++) {
      try {
        if (!links[i].sheet) recoverStylesheet(links[i]);
      } catch (_) {}
    }
    var scripts = document.querySelectorAll('script[data-fallback]');
    for (var k = 0; k < scripts.length; k++) {
      if (!loadedScripts.has(scripts[k])) {
        recoverScripts();
        break;
      }
    }
  }, 4500);
})();
