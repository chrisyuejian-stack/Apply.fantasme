/* 枫琴申请工作站 · 静态 CDN 自动容灾降级守护（支持 async 非阻塞加载，严格遵循 script-src 'self'） */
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

  function isScriptReady(el) {
    if (!el || loadedScripts.has(el)) return true;
    var fb = (el.dataset && el.dataset.fallback) || '';
    if (/^\/login\.js(?:$|\?)/.test(fb) && window.__fqlogin) return true;
    if (/^\/pwa-guide\.js(?:$|\?)/.test(fb) && window.__fqPwaGuide) return true;
    if (/^\/app\/app\.js(?:$|\?)/.test(fb) && window.FQAPP) return true;
    if (/^\/app\/ai\.js(?:$|\?)/.test(fb) && (window.__fqai || window.FQAI)) return true;
    return false;
  }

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
      if (!isScriptReady(nodes[i]) && !nodes[i].dataset.retried) pending.push(nodes[i]);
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

  function scanImages() {
    var imgs = document.querySelectorAll('img[data-fallback]');
    for (var i = 0; i < imgs.length; i++) {
      if (imgs[i].complete && imgs[i].naturalWidth === 0) recoverImage(imgs[i]);
    }
  }

  function scanAll() {
    scanImages();
    var links = document.querySelectorAll('link[rel="stylesheet"][data-fallback]');
    for (var i = 0; i < links.length; i++) {
      try {
        if (!links[i].sheet) recoverStylesheet(links[i]);
      } catch (_) {}
    }
    var scripts = document.querySelectorAll('script[data-fallback]');
    for (var k = 0; k < scripts.length; k++) {
      if (!isScriptReady(scripts[k])) {
        recoverScripts();
        break;
      }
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

  scanImages();
  if (document.readyState === 'complete') {
    setTimeout(scanAll, 0);
  } else {
    window.addEventListener('load', scanAll);
  }
  setTimeout(scanAll, 4500);
})();
