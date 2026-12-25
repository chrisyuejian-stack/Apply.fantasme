(function () {
  'use strict';
  if (window.__fqlogin) return;
  window.__fqlogin = true;
  const embedded=location.pathname==='/embed-login';
  const wantRegTab=new URLSearchParams(location.search).get('tab')==='reg'||location.hash==='#reg';
  function enterApp(hash){ if(embedded && window.parent!==window) parent.postMessage({type:'fq-login-success'},'*'); else location.href='/'+(typeof hash==='string'?hash:''); }
  if(embedded) {
    new ResizeObserver(()=>parent.postMessage({type:'fq-login-height',height:document.body.scrollHeight},'*')).observe(document.body);
  }
  const $ = id => document.getElementById(id);
  const utm = (() => {
    const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];
    let cur = {};
    try { cur = JSON.parse(sessionStorage.getItem('fq_utm_v1') || '{}') || {}; } catch {}
    const sp = new URLSearchParams(location.search);
    let dirty = false;
    for (const k of keys) {
      const v = (sp.get(k) || '').trim().slice(0, 120);
      if (v) { cur[k] = v; dirty = true; }
    }
    if (dirty) { try { sessionStorage.setItem('fq_utm_v1', JSON.stringify(cur)); } catch {} }
    return cur;
  })();
  const sendUtm = (eventType) => {
    try {
      fetch('/api/utm', {
        method: 'POST',
        credentials: 'same-origin',
        keepalive: true,
        headers: { 'Content-Type': 'application/json', 'X-FQ': '1' },
        body: JSON.stringify({ event_type: eventType, ...utm, path: location.pathname, referrer: document.referrer || '' })
      }).catch(() => {});
    } catch {}
  };
  let regEngaged = false;
  if (!embedded) sendUtm('pageview');
  const call = async (path, body) => {
    const res = await fetch('/api' + path, { method: body ? 'POST' : 'GET', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-FQ': '1' }, body: body ? JSON.stringify(body) : undefined });
    let data = {}; try { data = await res.json(); } catch (e) { }
    if (!res.ok) { const err = new Error(data.error || '网络或服务暂时繁忙，请稍后再试'); err.status = res.status; throw err; }
    return data;
  };
  const msg = (id, text, ok) => { const m = $(id); m.textContent = text; m.className = 'msg ' + (ok ? 'ok' : 'err'); };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let openRegister = true;
  const heroBtn = $('heroGoReg');
  const tab = t => {
    for (const b of $('seg').querySelectorAll('button')) b.classList.toggle('on', b.dataset.tab === t);
    $('login').hidden = t !== 'login'; $('reg').hidden = t !== 'reg';
    if (heroBtn) heroBtn.hidden = !openRegister || t === 'reg';
    if (t === 'reg' && !regEngaged && !embedded) { regEngaged = true; sendUtm('engage'); }
    if (!embedded) (t === 'login' ? $('u') : $('rp')).focus();
  };

  if (embedded && document.body.dataset.sessionReady) {
    $('login').hidden = true;
    $('reg').hidden = true;
    $('seg').hidden = true;
    if (heroBtn) heroBtn.hidden = true;
    const panel=document.createElement('div');
    const title=document.createElement('h2'); title.textContent='已登录申请管理系统';
    const detail=document.createElement('p'); detail.textContent='当前账号可以直接进入申请工作台。';
    const button=document.createElement('button'); button.type='button';button.id='fq-enter-session';button.textContent='进入申请工作台';button.addEventListener('click',()=>enterApp());
    panel.append(title,detail,button);document.querySelector('.card').appendChild(panel);
    return;
  }

  // Login and registration controls are visible in initial HTML; background checks never delay first paint.
  if (wantRegTab) tab('reg');
  function focusIfIdle(){ if(!embedded && !wantRegTab && document.activeElement===document.body) $('u').focus(); }
  call('/setup-status').then(r => {
    if (r.needsSetup && embedded) { msg('loginMsg','登录服务尚未初始化，请联系工作人员'); return; }
    if (r.needsSetup) {
      document.body.classList.add('fq-setup');
      $('login').hidden = true; $('reg').hidden = true; $('seg').hidden = true;
      if (heroBtn) heroBtn.hidden = true;
      $('setup').hidden = false; if(document.activeElement===document.body) $('sk').focus();
    }
  }).catch(() => { /* The login API remains authoritative even when this check fails. */ });
  call('/diy/status').then(d => {
    openRegister = !!d.openRegister;
    if (Array.isArray(d.majors) && d.majors.length) {
      const sel = $('rm'), prev = sel.value;
      sel.innerHTML = d.majors.map(m => `<option value="${esc(m.id)}">${esc(m.zh)} · ${esc(m.en)}</option>`).join('');
      if (prev && d.majors.some(m => m.id === prev)) sel.value = prev;
    }
    if (!openRegister) {
      $('seg').hidden = true;
      if (heroBtn) heroBtn.hidden = true;
      if (!$('reg').hidden && $('setup').hidden) tab('login');
    } else if ($('setup').hidden) {
      $('seg').hidden = false;
      if (heroBtn) heroBtn.hidden = !$('reg').hidden;
    }
  }).catch(() => { /* Registration options stay available from initial HTML when check is slow. */ });
  focusIfIdle();

  $('seg').addEventListener('click', e => { const b = e.target.closest('button[data-tab]'); if (b) tab(b.dataset.tab); });
  if (heroBtn) heroBtn.addEventListener('click', () => tab('reg'));

  $('login').addEventListener('submit', async e => {
    e.preventDefault(); const b = e.target.querySelector('button[type=submit]'); b.disabled = true;
    const name = $('u').value.trim(), pw = $('p').value;
    try {
      // 11 位手机号优先尝试 DIY 免费体验版账号；若 401/429 则回退尝试正式学员/员工账号（避免无 DIY 账号时连登 5 次被 DIY 限流锁死）
      if (/^1\d{10}$/.test(name)) {
        try { await call('/diy/login', { phone: name, password: pw }); }
        catch (diyErr) {
          if (diyErr && (diyErr.status === 401 || diyErr.status === 429)) {
            try { await call('/login', { username: name, password: pw }); }
            catch (loginErr) { throw (loginErr && (loginErr.status === 429 || loginErr.status >= 500)) ? loginErr : diyErr; }
          } else throw diyErr;
        }
      } else await call('/login', { username: name, password: pw });
      enterApp();
    } catch (err) { msg('loginMsg', err.message); $('p').value = ''; $('p').focus(); }
    finally { b.disabled = false; }
  });

  $('reg').addEventListener('submit', async e => {
    e.preventDefault();
    if ($('rw').value !== $('rw2').value) return msg('regMsg', '两次输入的密码不一致');
    if (!$('ra').checked) return msg('regMsg', '请先同意枫琴规划老师就留学申请事宜与你联系');
    const b = e.target.querySelector('button[type=submit]'); b.disabled = true;
    try {
      const phone = $('rp').value.trim(), rawWc = ($('rwc') ? $('rwc').value.trim() : '');
      const wechat = /^同手机/.test(rawWc) ? phone : rawWc;
      const res = await call('/diy/register', { phone, name: $('rn').value.trim(), wechat, password: $('rw').value, level: $('rl').value, season: $('rs').value.trim(), majorId: $('rm').value, agree: true, autoLogin: true, utm });
      if (res && res.autoLogin) {
        msg('regMsg', '✓ 注册成功！正在为你开启首校建档向导…', true);
        enterApp('#/onboarding');
        return;
      }
      e.target.reset(); tab('login'); $('u').value = phone; $('p').focus();
      msg('loginMsg', '✓ 注册成功，请使用手机号和密码登录', true);
    } catch (err) { msg('regMsg', err.message); }
    finally { b.disabled = false; }
  });

  $('setup').addEventListener('submit', async e => {
    e.preventDefault();
    if ($('sp').value !== $('sp2').value) return msg('setupMsg', '两次输入的密码不一致');
    const b = e.target.querySelector('button'); b.disabled = true; msg('setupMsg', '正在初始化，请稍候…', true);
    try {
      const r = await call('/setup', { setupKey: $('sk').value, name: $('sn').value.trim(), username: $('su').value.trim(), password: $('sp').value, demo: $('sd').checked });
      if (r.accounts && r.accounts.length) {
        $('setup').hidden = true; $('done').hidden = false;
        $('acc').querySelector('tbody').innerHTML = r.accounts.map(a => `<tr><td>${esc(a.name)}</td><td>${esc(a.username)}</td><td><code>${esc(a.password)}</code></td></tr>`).join('');
      } else enterApp();
    } catch (err) { msg('setupMsg', err.message); }
    finally { b.disabled = false; }
  });
  $('enter').addEventListener('click', () => { enterApp(); });
})();
