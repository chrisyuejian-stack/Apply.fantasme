import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import {createWorkerHarness,extractCookie} from './helpers.mjs';
const pages=await readFile(new URL('../../src/client/app/parts/30-nav-pages.js',import.meta.url),'utf8');
const boot=await readFile(new URL('../../src/client/app/parts/40-diy-boot.js',import.meta.url),'utf8');
function renderHarness(){
 const app={id:'app-review',name:'Test Conservatoire',schoolId:'rcm',deadline:'2027-10-01'};
 const ctx=vm.createContext({records:[],verified:false,e:'/logo.png',a:String,y:String,p:String,I:()=>'',diyWmLogo:()=>'',ea:{of:table=>table==='apps'?[app]:[]},diyTierQuotas:()=>({free:3,starter:5,pro:8,escort:0}),ca:()=>[],ua:{openSchools:()=>[],school:()=>true},diyNeedSchoolLoad:()=>false,fa:()=>ctx.records,mt:()=>[],diyLangCheck:()=>({status:'unknown',text:'待核对'}),diyCandidateTasks:()=>[],diyAppTasks:()=>[],diySafeDate:x=>x||'',diyPrimaryDeadline:()=>({date:app.deadline,verified:ctx.verified}),diyPlanMeta:()=>({name:'免费体验版'}),ot:()=> '钢琴',wa:()=> '研究生'});
 vm.runInContext(pages.slice(pages.indexOf('  function diyHasVisibleText('),pages.indexOf('  function ka()')),ctx);
 return {ctx,render:step=>ctx.diyOnboardingPage({id:'acct-review',name:'虚构学员'},{planEffective:'free',schoolQuota:3,aiFlashLimit:2},{step,appId:app.id})};
}
test('DIY 2.2 zero-width-only requirements produce fallback, count zero and no verified badge',()=>{
 const {ctx,render}=renderHarness();ctx.records=[{id:'empty',cat:'audition',zh:'\u200B\u200C\u200D\uFEFF \n\t'}];
 const html=render(3);assert.match(html,/共匹配 0 项/);assert.match(html,/已关联本校申请框架/);assert.doesNotMatch(html,/✓ 教研核实/);
});
test('DIY 2.2 summary selects the next visible clause and preserves its watermark',()=>{
 const {ctx,render}=renderHarness(),marked='准备两首作品\u200B\u200C';
 ctx.records=[{id:'empty',cat:'audition',zh:'\u200B\u200C'},{id:'visible',cat:'academic',zh:marked}];
 const html=render(3);assert.match(html,/共匹配 1 项/);assert.ok(html.includes(marked));assert.match(html,/✓ 教研核实/);assert.equal(ctx.records[0].zh,'\u200B\u200C');
});
test('DIY 2.2 final onboarding step has one workbench CTA and a highlighted membership link',()=>{
 const {render}=renderHarness(),html=render(5);assert.equal((html.match(/data-act="diy-ob-finish"/g)||[]).length,1);assert.match(html,/>进入工作台</);assert.match(html,/查看会员方案 · 主推联申进阶版 ¥899/);assert.doesNotMatch(html,/diy-tier-grid/);
});
test('DIY 2.2 generated schedule carries provisional provenance until based on a verified date',()=>{
 const {ctx}=renderHarness();Object.assign(ctx,{Ys:[{id:'tpl',title:'准备材料',offset:-30}],l:()=> '2027-01-01',c:(date,offset)=>new Date(Date.parse(date)+offset*86400000).toISOString().slice(0,10)});ctx.ua.template=()=>true;
 vm.runInContext(boot.slice(boot.indexOf('  function diyCandidateTasks('),boot.indexOf('  function diyOpenTaskPreviewModal(')),ctx);
 const app={id:'app-review',deadline:'2027-10-01'},acct={id:'acct-review'};
 assert.ok(ctx.diyCandidateTasks(acct,app).every(t=>t.note==='按待核对日期暂排'));
 ctx.verified=true;assert.ok(ctx.diyCandidateTasks(acct,app).every(t=>t.note===''));
});
test('DIY 2.2 legacy over-quota unlocks stay visible and new unlock returns full plan names',async()=>{
 const h=await createWorkerHarness();try{
  await h.call('/api/setup',{method:'POST',body:{setupKey:h.env.APPLY_SETUP_KEY,name:'主管',username:'sup',password:'Supervisor2026',demo:false}});
  // Old config normalization stays in the existing v2 migration path.
  h.db.raw.prepare("INSERT OR REPLACE INTO meta(key,value) VALUES('diy:config',?)").run(JSON.stringify({freeSchoolQuota:15,freeSchools:[]}));
  const registration=await h.call('/api/diy/register',{method:'POST',body:{phone:'13912345678',name:'虚构学员',password:'SyntheticDiy2026',agree:true,autoLogin:true}});assert.equal(registration.status,200,registration.text);
  const cookie=extractCookie(registration.headers,'__Host-fq_diy'),first=await h.call('/api/diy/bootstrap',{cookie}),ids=first.data.reqdb.schools.slice(0,6).map(s=>s.id),id=first.data.me.id;
  h.db.raw.prepare('UPDATE diy_accounts SET grants=? WHERE id=?').run(JSON.stringify({plan:'free',unlocked_school_ids:ids}),id);
  const state=await h.call('/api/diy/bootstrap',{cookie});assert.equal(state.data.me.entitlements.schoolQuota,3);assert.equal(state.data.reqdb.schools.filter(s=>s.open).length,6);assert.deepEqual(state.data.me.entitlements.unlockedSchoolIds,ids);
  assert.equal((await h.call('/api/diy/reqdb/school/'+ids[5],{cookie})).status,200);
  const seventh=state.data.reqdb.schools.find(s=>!s.open).id,locked=await h.call('/api/diy/reqdb/unlock',{cookie,method:'POST',body:{schoolId:seventh}});assert.equal(locked.status,403);assert.match(locked.data.error,/联申进阶版/);assert.match(locked.data.error,/尊享护航版/);
  const restricted=await h.call('/api/diy/t/repertoire/rep-review',{cookie,method:'PUT',body:{composer:'Bach',title:'Suite'}});assert.equal(restricted.status,403);assert.match(restricted.data.error,/联申进阶版/);
  const updated=await h.call('/api/diy/bootstrap',{cookie});assert.deepEqual(updated.data.me.entitlements.unlockedSchoolIds,ids);
 }finally{h.db.close();}
});
