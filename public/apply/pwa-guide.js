/* 枫琴申请工作站 · 微信外跳引导 + 移动端电脑建议 + 全端 PWA 安装守护（零内联脚本，遵循严格 CSP） */
(function () {
  'use strict';
  if (window.__fqPwaGuide) return;
  window.__fqPwaGuide = true;

  var isEmbedded = location.pathname === '/embed-login' || (document.body && document.body.classList.contains('fq-embedded'));
  if (isEmbedded) return;

  var ua = navigator.userAgent || '';
  var isWeChat = /MicroMessenger/i.test(ua);
  var isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/i.test(ua);
  var isMobile = isIOS || isAndroid || /Mobile|HarmonyOS|MQQBrowser|UCBrowser/i.test(ua) || (window.innerWidth > 0 && window.innerWidth <= 820 && navigator.maxTouchPoints > 0);
  var isMacSafari = !isMobile && /Macintosh/i.test(ua) && /Safari/i.test(ua) && !/Chrome|Chromium|Edg|OPR|Firefox/i.test(ua);
  var isStandalone = Boolean((window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true);

  var envInfo = { isWeChat: isWeChat, isIOS: isIOS, isAndroid: isAndroid, isMobile: isMobile, isMacSafari: isMacSafari, isStandalone: isStandalone };

  // 注册最小安全 PWA Service Worker（仅缓存公开品牌图标，不触碰 API 与登录态页面）
  if (!isWeChat && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(function () {});
    });
  }

  var deferredPrompt = null;
  var installed = isStandalone;
  var DISMISS_KEY = 'fq:pwa_guide_dismiss_v1';
  var cdnOrigin = (document.documentElement && document.documentElement.dataset && document.documentElement.dataset.cdn) || '';
  var iconSrc = (cdnOrigin ? cdnOrigin + '/cdn-assets' : '') + '/icon-192.png';
  var shareUrl = location.origin + '/';

  function readDismiss() {
    try {
      var raw = localStorage.getItem(DISMISS_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_) { return {}; }
  }
  function isDismissed(bucket) {
    var d = readDismiss();
    var until = Number(d[bucket] || 0);
    return until > Date.now();
  }
  function setDismissed(bucket, hours) {
    try {
      var d = readDismiss();
      d[bucket] = Date.now() + hours * 3600 * 1000;
      localStorage.setItem(DISMISS_KEY, JSON.stringify(d));
    } catch (_) {}
  }

  function injectStyles() {
    if (document.getElementById('fqPwaGuideStyle')) return;
    var css = [
      '.fq-env-host{width:100%;font-family:"Noto Sans SC","PingFang SC","Microsoft YaHei",system-ui,sans-serif}',
      '.fq-env-host.in-login{width:min(1020px,100%);margin:0 auto}',
      '.fq-env-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;background:linear-gradient(90deg,#F7F3FC 0%,#FFFDF9 100%);border-bottom:1px solid #DDD6EA;color:#261C3B;font-size:12.5px;line-height:1.45}',
      '.fq-env-host.in-login .fq-env-bar{border:1px solid #DDD6EA;border-radius:14px;box-shadow:0 4px 16px rgba(59,42,94,.06)}',
      '.fq-env-bar.is-wx{background:linear-gradient(90deg,#2F1F4E 0%,#4A2B75 60%,#6A2E6E 100%);border-color:rgba(255,255,255,.16);color:#fff}',
      '.fq-env-left{display:flex;align-items:center;gap:10px;min-width:0;flex:1}',
      '.fq-env-ico{width:32px;height:32px;border-radius:8px;flex-shrink:0;object-fit:cover;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.12)}',
      '.fq-env-text{min-width:0}',
      '.fq-env-title{font-weight:750;font-size:12.5px;color:inherit}',
      '.fq-env-sub{font-size:11.5px;color:#6B6476;margin-top:2px}',
      '.fq-env-bar.is-wx .fq-env-sub{color:rgba(255,255,255,.84)}',
      '.fq-env-actions{display:flex;align-items:center;gap:7px;flex-shrink:0;flex-wrap:wrap}',
      '.fq-env-btn{appearance:none;border:1px solid #CFC5E2;background:#fff;color:#3B2A5E;border-radius:8px;padding:6px 11px;font:inherit;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap;width:auto;margin:0;line-height:1.2}',
      '.fq-env-btn.primary{background:#3B2A5E;border-color:#3B2A5E;color:#fff}',
      '.fq-env-bar.is-wx .fq-env-btn{background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.28);color:#fff}',
      '.fq-env-bar.is-wx .fq-env-btn.primary{background:#FCD34D;border-color:#FCD34D;color:#3B1F0B}',
      '.fq-env-btn.ok{background:#2F7D4F!important;border-color:#2F7D4F!important;color:#fff!important}',
      '.fq-env-close{appearance:none;border:0;background:transparent;color:inherit;opacity:.65;font-size:16px;line-height:1;padding:4px 6px;cursor:pointer;width:auto;margin:0;border-radius:6px}',
      '.fq-env-close:hover{opacity:1;background:rgba(0,0,0,.06)}',
      '.fq-env-bar.is-wx .fq-env-close:hover{background:rgba(255,255,255,.15)}',
      '.fq-pwa-mask{position:fixed;inset:0;background:rgba(20,14,32,.72);backdrop-filter:blur(4px);z-index:9999;display:flex;align-items:center;justify-content:center;padding:18px;font-family:"Noto Sans SC","PingFang SC","Microsoft YaHei",system-ui,sans-serif}',
      '.fq-wx-arrow{position:fixed;top:12px;right:20px;color:#FCD34D;display:flex;flex-direction:column;align-items:flex-end;gap:4px;pointer-events:none;font-size:13px;font-weight:800;text-shadow:0 2px 10px rgba(0,0,0,.45)}',
      '.fq-wx-arrow svg{width:46px;height:46px;animation:fqBounce 1.4s ease-in-out infinite}',
      '@keyframes fqBounce{0%,100%{transform:translate(0,0)}50%{transform:translate(4px,-6px)}}',
      '.fq-pwa-card{width:min(420px,100%);background:#fff;border-radius:18px;padding:22px 20px 18px;box-shadow:0 20px 50px rgba(18,12,32,.35);color:#1E1A26;position:relative}',
      '.fq-pwa-head{display:flex;align-items:center;gap:11px;margin-bottom:12px}',
      '.fq-pwa-head img{width:44px;height:44px;border-radius:11px;border:1px solid #EAE5F3;flex-shrink:0}',
      '.fq-pwa-head h3{margin:0;font-size:16px;font-weight:800;color:#3B2A5E}',
      '.fq-pwa-head p{margin:2px 0 0;font-size:12px;color:#6B6476}',
      '.fq-pwa-steps{margin:12px 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:9px}',
      '.fq-pwa-steps li{display:flex;align-items:flex-start;gap:9px;font-size:13px;line-height:1.55;color:#2E263D;background:#F8F6FB;border:1px solid #ECE7F4;border-radius:11px;padding:9px 11px}',
      '.fq-pwa-num{width:20px;height:20px;border-radius:50%;background:#3B2A5E;color:#fff;font-size:11.5px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px}',
      '.fq-pwa-pc-tip{background:#FFF8EB;border:1px solid #F6D8A8;color:#744210;border-radius:10px;padding:9px 11px;font-size:12px;line-height:1.55;margin-top:10px}',
      '.fq-pwa-foot{display:flex;gap:8px;margin-top:14px;justify-content:flex-end;flex-wrap:wrap}',
      '.fq-pwa-foot .fq-env-btn{padding:8px 14px;font-size:12.5px}',
      '@media (max-width:860px){.fq-env-host.in-login{max-width:500px}.fq-env-bar{flex-wrap:wrap;gap:8px;padding:9px 12px}.fq-env-actions{width:100%;justify-content:flex-end}}',
      '@media print{.fq-env-host,.fq-pwa-mask{display:none!important}}'
    ].join('\n');
    var style = document.createElement('style');
    style.id = 'fqPwaGuideStyle';
    style.textContent = css;
    document.head.appendChild(style);
  }

  function copyUrl(btn) {
    var done = function () {
      if (!btn) return;
      var old = btn.dataset.origText || btn.textContent;
      btn.dataset.origText = old;
      btn.textContent = '✓ 已复制网址';
      btn.classList.add('ok');
      setTimeout(function () {
        btn.textContent = old;
        btn.classList.remove('ok');
      }, 2400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl).then(done).catch(function () { fallbackCopy(done); });
    } else {
      fallbackCopy(done);
    }
  }
  function fallbackCopy(cb) {
    try {
      var ta = document.createElement('textarea');
      ta.value = shareUrl;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      cb();
    } catch (_) {
      window.prompt('请复制下方网址并在电脑浏览器打开：', shareUrl);
    }
  }

  async function triggerInstall() {
    if (!deferredPrompt) {
      openGuide();
      return false;
    }
    var promptEvent = deferredPrompt;
    deferredPrompt = null;
    try {
      promptEvent.prompt();
      var choice = await promptEvent.userChoice;
      if (choice && choice.outcome === 'accepted') {
        installed = true;
        closeModal();
        render();
        return true;
      }
    } catch (_) {}
    render();
    return false;
  }

  function closeModal() {
    var old = document.getElementById('fqPwaModal');
    if (old) old.remove();
  }

  function openGuide() {
    injectStyles();
    closeModal();
    var mask = document.createElement('div');
    mask.id = 'fqPwaModal';
    mask.className = 'fq-pwa-mask';
    mask.setAttribute('role', 'dialog');
    mask.setAttribute('aria-modal', 'true');

    var title = '安装「枫琴申请工作站」应用';
    var subtitle = '添加后支持独立窗口秒开，随时查看选校与截止日';
    var steps = [];
    var showWxArrow = false;
    var showPcTip = isMobile || isWeChat;

    if (isWeChat) {
      showWxArrow = true;
      title = '在浏览器打开并安装到桌面';
      subtitle = '微信内无法直接安装桌面应用，两步即可完成';
      steps = [
        '点击屏幕右上角 <b>···</b> 菜单按钮',
        '选择 <b>「在默认浏览器中打开」</b>（Safari / Chrome / 系统浏览器）',
        '打开后按页面顶部提示点击 <b>「安装到桌面 / 添加到主屏幕」</b>，即可像 App 一样直接使用'
      ];
    } else if (isIOS) {
      title = '添加到 iPhone / iPad 主屏幕';
      subtitle = '无需 App Store，3 秒生成桌面图标';
      steps = [
        '请使用 <b>Safari 浏览器</b> 打开本页，点击屏幕底部中间的 <b>分享图标（方框向上箭头）</b>',
        '向上滑动菜单，点击 <b>「添加到主屏幕」</b>',
        '点击右上角 <b>「添加」</b>，桌面即出现「枫琴申请」应用图标'
      ];
    } else if (isMobile) {
      title = '安装到手机桌面';
      subtitle = '添加到桌面后全屏秒开，免反复找链接';
      steps = deferredPrompt
        ? ['点击下方 <b>「立即安装到桌面」</b> 按钮，在系统弹窗中确认即可完成安装']
        : [
            '点击手机浏览器右上角或底部的 <b>菜单按钮（⋮ 或 ≡）</b>',
            '选择 <b>「安装应用」</b> 或 <b>「添加到主屏幕」</b>',
            '点击确认后，即可从手机桌面直接启动「枫琴申请工作站」'
          ];
    } else if (isMacSafari) {
      title = '添加到 Mac 程序坞（Dock）';
      subtitle = '以独立桌面窗口运行，专注处理申请与文书';
      steps = [
        '点击电脑顶部 Safari 菜单栏中的 <b>「文件」</b>',
        '选择 <b>「添加到程序坞…」</b>（或点击地址栏右侧的分享按钮 → 添加到程序坞）',
        '点击 <b>「添加」</b>，即可像原生 Mac 应用一样随时一键启动'
      ];
    } else {
      title = '安装电脑桌面应用（PWA）';
      subtitle = 'Chrome / Edge 支持独立窗口运行，一键直达工作台';
      steps = deferredPrompt
        ? ['点击下方 <b>「立即安装桌面应用」</b> 按钮，并在浏览器提示框中点击「安装」即可']
        : [
            '点击浏览器地址栏右侧的 <b>安装图标（电脑+向下箭头）</b>',
            '或点击浏览器右上角菜单 <b>⋮ / ···</b> → <b>「应用 / 投放、保存和分享」</b> → <b>「安装此站点作为应用」</b>',
            '确认后桌面与开始菜单/启动台将生成「枫琴申请工作站」快捷图标'
          ];
    }

    var arrowHtml = showWxArrow
      ? '<div class="fq-wx-arrow"><svg viewBox="0 0 48 48" fill="none"><path d="M10 38C18 32 28 22 36 10M36 10L24 12M36 10L35 22" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>点右上角 ··· 在浏览器打开</span></div>'
      : '';

    var pcTipHtml = showPcTip
      ? '<div class="fq-pwa-pc-tip"><b>💻 建议电脑端获得完整体验：</b>手机端适合随时查截止日与进度；多校要求对比、文书写作与 PDF 报告导出建议在电脑浏览器打开。可点击下方复制网址发到微信「文件传输助手」。</div>'
      : '';

    var primaryBtnHtml = deferredPrompt
      ? '<button type="button" class="fq-env-btn primary" data-pwa-act="install">立即安装应用</button>'
      : '';
    var copyBtnHtml = showPcTip
      ? '<button type="button" class="fq-env-btn" data-pwa-act="copy">复制电脑端网址</button>'
      : '';

    mask.innerHTML = arrowHtml +
      '<div class="fq-pwa-card">' +
        '<div class="fq-pwa-head">' +
          '<img src="' + iconSrc + '" alt="枫琴申请工作站" data-fallback="/icon-192.png">' +
          '<div><h3>' + title + '</h3><p>' + subtitle + '</p></div>' +
        '</div>' +
        '<ol class="fq-pwa-steps">' + steps.map(function (s, idx) {
          return '<li><span class="fq-pwa-num">' + (idx + 1) + '</span><div>' + s + '</div></li>';
        }).join('') + '</ol>' +
        pcTipHtml +
        '<div class="fq-pwa-foot">' +
          copyBtnHtml +
          primaryBtnHtml +
          '<button type="button" class="fq-env-btn' + (primaryBtnHtml ? '' : ' primary') + '" data-pwa-act="close">我知道了</button>' +
        '</div>' +
      '</div>';

    mask.addEventListener('click', function (e) {
      if (e.target === mask) { closeModal(); return; }
      var actBtn = e.target.closest('[data-pwa-act]');
      if (!actBtn) return;
      var act = actBtn.dataset.pwaAct;
      if (act === 'close') closeModal();
      else if (act === 'copy') copyUrl(actBtn);
      else if (act === 'install') triggerInstall();
    });
    document.body.appendChild(mask);
  }

  function ensureHost() {
    var host = document.getElementById('fqEnvHost');
    if (host) return host;
    host = document.createElement('div');
    host.id = 'fqEnvHost';
    host.className = 'fq-env-host';
    var loginWrap = document.querySelector('.wrap');
    if (loginWrap && document.querySelector('.auth-shell')) {
      host.classList.add('in-login');
      loginWrap.insertBefore(host, loginWrap.firstChild);
    } else {
      var ribbon = document.querySelector('.ribbon');
      if (ribbon && ribbon.parentNode) ribbon.parentNode.insertBefore(host, ribbon.nextSibling);
      else document.body.insertBefore(host, document.body.firstChild);
    }
    return host;
  }

  function render() {
    if (!document.body) return;
    if (document.documentElement) document.documentElement.classList.toggle('fq-pwa-installed', !!installed);
    if (document.body.classList.contains('fq-setup') || document.body.classList.contains('fq-embedded')) {
      var existing = document.getElementById('fqEnvHost');
      if (existing) existing.innerHTML = '';
      return;
    }

    var bucket = isWeChat ? 'wx' : isMobile ? (installed ? 'mob_pc_tip' : 'mob_install') : 'desk_install';
    if (!isWeChat && !isMobile && installed) {
      var doneHost = document.getElementById('fqEnvHost');
      if (doneHost) doneHost.innerHTML = '';
      return;
    }
    if (isDismissed(bucket)) {
      var hiddenHost = document.getElementById('fqEnvHost');
      if (hiddenHost) hiddenHost.innerHTML = '';
      return;
    }

    injectStyles();
    var host = ensureHost();
    var barCls = 'fq-env-bar' + (isWeChat ? ' is-wx' : '');
    var titleText = '';
    var subText = '';
    var actionsHtml = '';

    if (isWeChat) {
      titleText = '微信中打开：点右上角 ··· →「在浏览器打开」，可将应用安装到手机桌面';
      subText = '💻 手机端适合随时查进度与截止日，完整选校 / 文书 / 导出体验建议电脑端打开';
      actionsHtml =
        '<button type="button" class="fq-env-btn primary" data-env-act="guide">查看指引</button>' +
        '<button type="button" class="fq-env-btn" data-env-act="copy">复制电脑网址</button>';
    } else if (isMobile) {
      if (installed) {
        titleText = '💻 完整体验建议在电脑浏览器打开';
        subText = '手机端适合随时查截止日与进度，多校要求对比、文书精修与 PDF 导出电脑端更顺手';
        actionsHtml = '<button type="button" class="fq-env-btn primary" data-env-act="copy">复制电脑网址</button>';
      } else {
        titleText = '将「枫琴申请工作站」安装到手机桌面，像 App 一样秒开使用';
        subText = '💻 完整选校对比、文书写作与导出体验建议电脑端打开';
        actionsHtml =
          '<button type="button" class="fq-env-btn primary" data-env-act="' + (deferredPrompt ? 'install' : 'guide') + '">' + (deferredPrompt ? '一键安装到桌面' : '安装到手机桌面') + '</button>' +
          '<button type="button" class="fq-env-btn" data-env-act="copy">复制网址</button>';
      }
    } else {
      titleText = deferredPrompt
        ? '安装「枫琴申请工作站」电脑桌面应用，独立窗口一键直达'
        : (isMacSafari ? '将「枫琴申请工作站」添加到 Mac 程序坞，像桌面软件一样打开' : '可将「枫琴申请工作站」安装为电脑桌面应用，独立窗口更专注');
      subText = '免反复找链接 · 不占用微信窗口 · 支持随时一键启动';
      actionsHtml =
        '<button type="button" class="fq-env-btn primary" data-env-act="' + (deferredPrompt ? 'install' : 'guide') + '">' + (deferredPrompt ? '立即安装桌面应用' : '查看安装指引') + '</button>';
    }

    host.innerHTML =
      '<div class="' + barCls + '" role="region" aria-label="应用安装与设备使用建议">' +
        '<div class="fq-env-left">' +
          '<img class="fq-env-ico" src="' + iconSrc + '" alt="" data-fallback="/icon-192.png">' +
          '<div class="fq-env-text">' +
            '<div class="fq-env-title">' + titleText + '</div>' +
            '<div class="fq-env-sub">' + subText + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="fq-env-actions">' +
          actionsHtml +
          '<button type="button" class="fq-env-close" data-env-act="dismiss" aria-label="暂不提示" title="暂不提示">×</button>' +
        '</div>' +
      '</div>';

    host.onclick = function (e) {
      var btn = e.target.closest('[data-env-act]');
      if (!btn) return;
      var act = btn.dataset.envAct;
      if (act === 'guide') openGuide();
      else if (act === 'install') triggerInstall();
      else if (act === 'copy') copyUrl(btn);
      else if (act === 'dismiss') {
        setDismissed(bucket, isWeChat ? 24 : 168);
        host.innerHTML = '';
      }
    };
  }

  // 允许页面任意带 data-act="pwa-guide" 或 #fqOpenPwaGuide 的按钮重新唤起安装/外跳指引
  document.addEventListener('click', function (e) {
    var trigger = e.target && e.target.closest && e.target.closest('[data-act="pwa-guide"],#fqOpenPwaGuide');
    if (trigger) {
      e.preventDefault();
      if (deferredPrompt && !isWeChat) triggerInstall();
      else openGuide();
    }
  });

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    render();
  });

  window.addEventListener('appinstalled', function () {
    installed = true;
    deferredPrompt = null;
    closeModal();
    render();
  });

  window.FQPWA = Object.freeze({
    env: Object.freeze(envInfo),
    openGuide: openGuide,
    install: triggerInstall,
    copyUrl: function () { copyUrl(null); }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
