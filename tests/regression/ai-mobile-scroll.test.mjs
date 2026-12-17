import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../../', import.meta.url);
const read = (rel) => readFile(new URL(rel, root), 'utf8');

test('AI assistant mobile scroll hygiene: no <=440px 100vh override, flex min-height:0, touch scroll, and visualViewport sync', async () => {
  const aiCss = await read('public/apply/app/ai.css');
  const aiJs = await read('public/apply/app/ai.js');
  const indexHtml = await read('public/apply/app/index.html');

  // 1. Regression guard: the <=440px media query must NEVER override .fqai-panel with calc(100vh - 16px)
  const mq440 = aiCss.match(/@media\s*\(max-width:\s*440px\)\s*\{[\s\S]*?\n\}/);
  assert.ok(mq440, '440px media query block should exist');
  assert.equal(mq440[0].includes('.fqai-panel'), false, '<=440px media query must not override .fqai-panel height/inset');
  assert.equal(mq440[0].includes('100vh'), false, '<=440px media query must not use 100vh');

  // 2. Flex scroll container invariants on .fqai-body and .fqai-dbody
  const bodyRule = aiCss.match(/\.fqai-body\{[^}]+\}/)?.[0] || '';
  assert.ok(bodyRule.includes('min-height:0'), '.fqai-body must set min-height:0 so flex child can scroll');
  assert.ok(bodyRule.includes('overflow-y:auto'), '.fqai-body must allow vertical scrolling');
  assert.ok(bodyRule.includes('-webkit-overflow-scrolling:touch'), '.fqai-body must enable iOS momentum scrolling');
  assert.ok(bodyRule.includes('overscroll-behavior:contain'), '.fqai-body must contain overscroll');

  const dbodyRule = aiCss.match(/\.fqai-dbody\{[^}]+\}/)?.[0] || '';
  assert.ok(dbodyRule.includes('min-height:0'), '.fqai-dbody must set min-height:0');
  assert.ok(dbodyRule.includes('overflow-y:auto'), '.fqai-dbody must allow vertical scrolling');
  assert.ok(dbodyRule.includes('overscroll-behavior:contain'), '.fqai-dbody must contain overscroll');

  // 3. Non-scrolling chrome bars stay flex:none, content items stay flex-shrink:0
  for (const sel of ['.fqai-head', '.fqai-ctx', '.fqai-input', '.fqai-foot', '.fqai-dhead']) {
    const rule = aiCss.match(new RegExp(sel.replace('.', '\\.') + '\\{[^}]+\\}'))?.[0] || '';
    assert.ok(rule.includes('flex:none'), `${sel} must set flex:none`);
  }
  assert.match(aiCss, /\.fqai-msg\{[^}]*flex-shrink:0/, '.fqai-msg must not shrink inside flex-column .fqai-body');
  assert.match(aiCss, /\.fqai-empty\{[^}]*flex-shrink:0/, '.fqai-empty must not shrink inside flex-column .fqai-body');

  // 4. Mobile <=640px uses 100dvh fullscreen, locks background page scroll via .fqai-open, and compacts verbose footer
  const mq640 = aiCss.match(/@media\s*\(max-width:\s*640px\)\s*\{[\s\S]*?\n\}/)?.[0] || '';
  assert.ok(mq640.includes('html.fqai-open,body.fqai-open{overflow:hidden!important'), 'mobile must lock background page scroll when AI drawer is open');
  assert.ok(mq640.includes('height:100dvh'), 'mobile .fqai-panel must use 100dvh');
  assert.ok(mq640.includes('.fqai-foot-privacy{display:none}'), 'mobile must hide verbose footer privacy block to preserve scroll area');

  // 5. ai.js syncs visualViewport + fqai-open class and resets to top on empty conversation
  assert.ok(aiJs.includes('function syncViewport()'), 'ai.js must define syncViewport()');
  assert.ok(aiJs.includes("classList.toggle('fqai-open', isOpen)"), 'ai.js must toggle fqai-open class');
  assert.ok(aiJs.includes('window.visualViewport.addEventListener'), 'ai.js must listen to visualViewport resize/scroll');
  assert.ok(aiJs.includes('fqai-foot-privacy'), 'ai.js must wrap footer privacy copy in .fqai-foot-privacy');
  assert.ok(aiJs.includes('if (conv.length) scrollEnd();'), 'ai.js must only scrollEnd when conversation is non-empty');

  // 6. index.html busts ai.css and ai.js caches
  assert.match(indexHtml, /\/app\/ai\.css\?v=2026\d{4}-/, 'index.html must carry dated cache version for ai.css');
  assert.match(indexHtml, /\/app\/ai\.js\?v=2026\d{4}-/, 'index.html must carry dated cache version for ai.js');
});
