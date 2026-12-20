// Offline synthetic account walkthrough. First run npm test.
// NODE_PATH=$(npm root -g) node tests/e2e/diy-22-review.browser.mjs
// Playwright + Chromium required. CHROMIUM_EXECUTABLE defaults to /usr/bin/chromium.
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {DatabaseSync} from 'node:sqlite';
import {createRequire} from 'node:module';
import {startHttpsServer} from '../regression/helpers.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const server=await startHttpsServer({setupKey:'DiyReviewSynthetic2026',extraEnv:{AI_WEB:'off',DEEPSEEK_API_KEY:''}}),base='https://localhost:'+server.port;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||'/usr/bin/chromium',args:['--no-sandbox']});
const evidence=new URL('./evidence/diy-22-review/',import.meta.url);await mkdir(evidence,{recursive:true});
const failures=[],measurements=[];let db;
try{
 const setup=await browser.newContext({ignoreHTTPSErrors:true});
 const response=await setup.request.post(base+'/api/setup',{headers:{'X-FQ':'1',Origin:base},data:{setupKey:'DiyReviewSynthetic2026',name:'测试主管',username:'review.sup',password:'SyntheticPassword2026',demo:false}});assert.equal(response.status(),200);
 db=new DatabaseSync(join(server.dir,'apply.sqlite'));
 // A real server watermark is appended to these synthetic empty clauses on read.
 const source=JSON.parse(db.prepare("SELECT value FROM meta WHERE key='reqdb:school:rcm'").get().value);
 for(const r of source)if(['audition','portfolio'].includes(r.cat))r.zh='\u200b\u200c\u200d\ufeff \n';
 db.prepare("UPDATE meta SET value=? WHERE key='reqdb:school:rcm'").run(JSON.stringify(source));
 const head=JSON.parse(db.prepare("SELECT value FROM meta WHERE key='reqdb:head'").get().value);
 measurements.push({localMajorCount:head.taxonomy.majors.length});
 await setup.close();
 for(const width of [390,1440]){
  const context=await browser.newContext({ignoreHTTPSErrors:true,viewport:{width,height:900}}),page=await context.newPage();page.on('pageerror',e=>failures.push(e.message));
  const api=async(method,path,body)=>{const r=await context.request.fetch(base+'/api/diy'+path,{method,headers:{'X-FQ':'1',Origin:base},data:body});const j=await r.json();assert.equal(r.status(),200,JSON.stringify(j));return j;};
  async function capture(name){
   if(name==='paywall')await page.evaluate(()=>window.scrollTo(0,0));
   await page.waitForTimeout(250);await page.evaluate(()=>document.fonts.ready);
   const layout=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,body:document.body.scrollWidth,offenders:[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width&&s.position!=='fixed'&&r.right>innerWidth+1&&s.visibility!=='hidden';}).slice(0,15).map(e=>({tag:e.tagName,cls:e.className,w:e.getBoundingClientRect().width,text:e.innerText?.slice(0,45)}))}));
   measurements.push({width,page:name,...layout});
   await page.screenshot({path:new URL(width+'-'+name+'.png',evidence).pathname,fullPage:name!=='paywall'});
   assert.ok(layout.scroll<=width+1&&layout.body<=width+1,JSON.stringify({name,...layout}));
  }
  await page.goto(base+'/login?tab=reg');await page.locator('#reg:not([hidden])').waitFor();await capture('register');
  await page.locator('#rp').fill(width===390?'13900000390':'13900001440');await page.locator('#rn').fill('林知音（虚构测试）');await page.locator('#rw').fill('SyntheticDiy2026');await page.locator('#rw2').fill('SyntheticDiy2026');await page.locator('#rwc').fill('fictional-review');await page.locator('#rm').selectOption('piano');
  await page.locator('#reg button[type=submit]').click();assert.match(await page.locator('#regMsg').innerText(),/同意.*联系/);
  await page.locator('#ra').check();await page.locator('#reg button[type=submit]').click();await page.locator('#diyObStep1Form').waitFor();await capture('step-1');
  await page.locator('[name=lang]').fill('IELTS 6.0');await page.locator('#diyObStep1Form button[type=submit]').click();await page.locator('#diyObStep2Form').waitFor();await capture('step-2');
  const card=page.locator('.diy-pick').filter({has:page.locator('input[value=rcm]')});await card.scrollIntoViewIfNeeded();await card.locator('input').check();
  if(width===390){const textWidth=await card.locator('span[style="flex:1"]').evaluate(e=>e.getBoundingClientRect().width);assert.ok(textWidth>=150,'school text column must remain readable: '+textWidth);}
  await page.locator('#diyObStep2Form button[type=submit]').click();await page.locator('#diyObStep3Form').waitFor();await capture('step-3');
  assert.equal(await page.locator('#diyObStep3Form').getByText('按待核对日期暂排',{exact:false}).count(),0);
  await page.locator('#diyObStep3Form button[type=submit]').click();await page.locator('[data-act=diy-ob-complete]').waitFor();await capture('step-4');
  await page.locator('[data-act=diy-ob-complete]').click();await page.locator('[data-act=diy-ob-finish]').waitFor();await capture('step-5');assert.equal(await page.locator('[data-act=diy-ob-finish]').count(),1);assert.equal(await page.locator('.diy-tier-grid').count(),0);
  await page.locator('[data-act=diy-ob-finish]').click();await page.waitForURL('**/#/home');await page.locator('.diy-task-table').waitFor();await capture('home');assert.equal(await page.locator('#diyHomeRedeemForm').count(),0);assert.equal(await page.locator('.diy-service').count(),0);
  const taskWidth=await page.locator('.diy-task-table .td-main').first().evaluate(e=>e.getBoundingClientRect().width);assert.ok(taskWidth>=160,'task title width '+taskWidth);
  const boot=await api('GET','/bootstrap');assert.ok(boot.data.tasks.every(t=>t.note!=='按待核对日期暂排'));const app=boot.data.apps[0];
  await page.goto(base+'/#/app/'+app.id);await page.locator('.diy-task-table').waitFor();await capture('school-overview');
  await page.goto(base+'/#/library');await page.locator('[data-act=diy-lib-q]').waitFor();await capture('library');
  await page.goto(base+'/#/membership');await page.locator('#diyRedeemForm').waitFor();await capture('membership');assert.ok((await page.locator('.diy-tier-card.hot').innerText()).includes('80 次常规 + 20 次深度精修'));
  await page.locator('.diy-tier-card.hot [data-act=diy-paywall]').click();await page.locator('.diy-paywall').waitFor();await capture('paywall');assert.equal(await page.locator('[data-act=diy-pw-tier][data-tier=pro_899]').getAttribute('aria-pressed'),'true');assert.equal(await page.locator('.diy-contact img').count(),0);
  // Switching plans must not repeat irrelevant features or falsely claim contact consent.
  await page.locator('[data-act=diy-pw-tier][data-tier=starter_599]').click();await page.locator('.diy-selected-tier').getByText('启航版 ¥599 / 365 天').waitFor();
  await page.locator('[data-act=diy-pw-tier][data-tier=escort_1299]').click();assert.match(await page.locator('.diy-selected-tier').innerText(),/200 次常规 \+ 60 次深度精修/);
  await context.close();
 }
 assert.deepEqual(failures,[]);await writeFile(new URL('results.json',evidence),JSON.stringify({pass:true,measurements,pageErrors:failures},null,2));console.log(JSON.stringify({pass:true,screenshots:22,measurements,pageErrors:failures}));
}finally{db?.close();await browser.close();await server.cleanup();}
