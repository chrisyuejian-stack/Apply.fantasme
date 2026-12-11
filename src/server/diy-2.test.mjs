import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,readFile,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {createWorkerHarness,extractCookie} from '../../tests/regression/helpers.mjs';

const day=86400000;
async function fixture(){
  const h=await createWorkerHarness();
  const setup=await h.call('/api/setup',{method:'POST',body:{setupKey:h.env.APPLY_SETUP_KEY,name:'Supervisor',username:'sup',password:'Supervisor2026',demo:false}});
  assert.equal(setup.status,200,setup.text);h.sup=extractCookie(setup.headers);
  h.supId=h.db.raw.prepare("SELECT id FROM users WHERE role='supervisor'").get().id;
  const schools=Array.from({length:25},(_,i)=>({id:'school-'+i,order:i,zh:'测试校'+i,en:'School '+i,web:'https://school.test',deadlines:['2027-01-01'],recordCount:1}));
  h.db.raw.prepare("UPDATE meta SET value=? WHERE key='reqdb:head'").run(JSON.stringify({taxonomy:{majors:[]},schools}));
  for(const school of schools)h.db.raw.prepare('INSERT OR REPLACE INTO meta(key,value) VALUES(?,?)').run('reqdb:school:'+school.id,JSON.stringify([{id:'req-'+school.id,schoolId:school.id,zh:'第一行\n第二行'}]));
  // D1 serializes transactions. The in-memory adapter yields between statements;
  // serialize batches here so concurrent HTTP tests exercise the real CAS semantics.
  const original=h.db.batch.bind(h.db);let queue=Promise.resolve();h.db.batch=statements=>{const pending=queue.then(()=>original(statements));queue=pending.catch(()=>{});return pending;};
  h.admin=(path,body,method='POST')=>h.call('/api/diy-admin'+path,{cookie:h.sup,method,body});
  let next=0;
  h.member=async()=>{
    const phone='1380000'+String(++next).padStart(4,'0'),password='DiyPassword2026';
    const register=await h.call('/api/diy/register',{method:'POST',body:{phone,password,name:'DIY测试'+next,agree:true}});assert.equal(register.status,200,register.text);
    const login=await h.call('/api/diy/login',{method:'POST',body:{phone,password}});assert.equal(login.status,200,login.text);
    const cookie=extractCookie(login.headers,'__Host-fq_diy'),call=(path,body,method=body===undefined?'GET':'POST',headers={})=>h.call('/api/diy'+path,{cookie,body,method,headers});
    const boot=await call('/bootstrap');assert.equal(boot.status,200,boot.text);
    const id=boot.data.me.id;
    return {id,phone,password,cookie,call,put:(table,id,body)=>call('/t/'+table+'/'+id,body,'PUT'),activate:(plan='pro_899',extra={})=>h.admin('/accounts/'+id+'/activate',{plan,...extra})};
  };
  h.grants=(id,patch)=>{const old=h.db.raw.prepare('SELECT grants FROM diy_accounts WHERE id=?').get(id);h.db.raw.prepare('UPDATE diy_accounts SET grants=? WHERE id=?').run(JSON.stringify({...JSON.parse(old.grants),...patch}),id);};
  return h;
}
function okay(response){assert.equal(response.status,200,response.text);return response.data;}
async function codes(h,plan='pro_899',count=1,extra={}){return okay(await h.admin('/codes/generate',{plan,channel:'XHS',count,...extra})).codes;}
function ledger(h,code){return h.db.raw.prepare('SELECT value FROM meta WHERE key=?').get('diy:code:'+createHash('sha256').update(code).digest('hex'));}

test('DIY 2.0 pure entitlement matrix, UTC boundaries, add-ons and legacy grants',async()=>{
  const dir=await mkdtemp(join(tmpdir(),'diy2-'));
  try{
    const path=join(dir,'worker.mjs');await writeFile(path,(await readFile(new URL('../../dist/_worker.js',import.meta.url),'utf8'))+'\nexport {fqDiyEntitlements};');
    const {fqDiyEntitlements:e}=await import(pathToFileURL(path).href),now=Date.parse('2026-12-07T00:00:00Z'),cfg={freeSchools:[]};
    for(const [plan,flash,pro,advanced,voucher,quota,allSchools] of [['free',2,0,false,false,3,false],['starter_599',15,0,false,false,5,false],['pro_899',80,20,true,false,8,false],['escort_1299',200,60,true,true,9999,true]]){
      const ent=e(cfg,{grants:{plan,expires_at:new Date(now+365*day).toISOString()}},now);
      assert.equal(ent.aiFlashLimit,flash);assert.equal(ent.aiProLimit,pro);assert.equal(ent.hasRepertoire,advanced);assert.equal(ent.hasVoucher,voucher);assert.equal(ent.schoolQuota,quota);assert.equal(ent.allSchools,allSchools);assert.equal(ent.appLimit,plan==='free'?3:30);assert.equal(ent.readOnly,false);
    }
    assert.equal(e(cfg,{grants:{all:true}},now).aiProLimit,20);
    assert.equal(e(cfg,{grants:{all:true}},now).allSchools,true);
    assert.equal(e(cfg,{grants:{all:true,plan:'free'}},now).allSchools,true);
    const grants={plan:'pro_899',expires_at:new Date(now+30*day).toISOString(),unlocked_school_ids:['school-4'],addon_ai_flash:7,addon_ai_pro:3};
    assert.equal(e(cfg,{grants},now).renewingWindow,true);assert.equal(e(cfg,{grants},now).daysLeft,30);assert.equal(e(cfg,{grants},now).aiFlashLimit,87);
    const expired=e(cfg,{grants},now+30*day);assert.equal(expired.readOnly,true);assert.equal(expired.aiFlashLimit,0);assert.equal(expired.allSchools,false);assert.deepEqual(expired.unlockedSchoolIds,['school-4']);
  }finally{await rm(dir,{recursive:true,force:true});}
});

test('DIY sessions keep latest two; mustChange and internal AI separation remain enforced',async()=>{
  const h=await fixture();try{
    const a=await h.member(),cookies=[a.cookie];
    for(let i=0;i<2;i++)cookies.push(extractCookie((await h.call('/api/diy/login',{method:'POST',body:{phone:a.phone,password:a.password}})).headers,'__Host-fq_diy'));
    assert.equal(h.db.raw.prepare('SELECT count(*) n FROM diy_sessions WHERE acct=?').get(a.id).n,2);
    assert.equal((await h.call('/api/diy/bootstrap',{cookie:cookies[0]})).status,401);
    assert.equal((await h.call('/api/diy/bootstrap',{cookie:cookies[2]})).status,200);
    assert.equal((await h.call('/api/ai/status',{cookie:cookies[2]})).status,401);
    h.db.raw.prepare('UPDATE diy_accounts SET must_change=1 WHERE id=?').run(a.id);
    for(const [path,body] of [['/reqdb/unlock',{schoolId:'school-4'}],['/redeem',{code:'bad'}],['/voucher/book',{choice:'essay'}],['/profile',{name:'new'}],['/request',{kind:'service'}],['/delete-self',{}]])assert.equal((await h.call('/api/diy'+path,{method:'POST',cookie:cookies[2],body})).status,403,path);
  }finally{h.db.close();}
});

test('School bootstrap is minimal; 3/5/8/unlimited tier unlocks, watermark, ownership and rates',async()=>{
  const h=await fixture();try{
    const a=await h.member(),b=await h.member(),boot=okay(await a.call('/bootstrap'));
    assert.deepEqual(boot.reqdb.records,[]);assert.equal(boot.reqdb.schools.filter(s=>s.open).length,0);assert.equal(boot.reqdb.schools[4].web,undefined);
    assert.equal((await a.put('apps','locked-app',{schoolId:'school-4'})).status,403);
    for(const id of ['school-0','school-1','school-4'])okay(await a.call('/reqdb/unlock',{schoolId:id}));
    const repeated=okay(await a.call('/reqdb/unlock',{schoolId:'school-4'}));assert.equal(repeated.unlockedSchoolIds.length,3);
    assert.equal((await a.call('/reqdb/unlock',{schoolId:'school-15'})).status,403);
    okay(await a.activate('starter_599'));
    for(const id of ['school-5','school-6'])okay(await a.call('/reqdb/unlock',{schoolId:id}));
    assert.equal((await a.call('/reqdb/unlock',{schoolId:'school-7'})).status,403);
    okay(await a.activate('pro_899'));
    for(const id of ['school-7','school-8','school-9'])okay(await a.call('/reqdb/unlock',{schoolId:id}));
    assert.equal((await a.call('/reqdb/unlock',{schoolId:'school-10'})).status,403);
    assert.equal((await b.call('/reqdb/school/school-4')).status,403);
    const one=okay(await a.call('/reqdb/school/school-4')),two=okay(await a.call('/reqdb/school/school-4'));
    assert.deepEqual(one.records,two.records);assert.equal(one.records[0].zh.match(/[\u200b\u200c]/g).length,16);assert.ok(one.watermark.includes('****'));
    assert.equal(JSON.parse(h.db.raw.prepare("SELECT value FROM meta WHERE key='reqdb:school:school-4'").get().value)[0].zh,'第一行\n第二行');
    for(let i=0;i<8;i++)await a.call('/reqdb/unlock',{schoolId:'school-4'});
    assert.equal((await a.call('/reqdb/unlock',{schoolId:'school-4'})).status,429);
    h.db.raw.prepare("INSERT OR REPLACE INTO login_attempts(key,count,locked_until,updated_at) VALUES(?,80,0,?)").run('diyreq|'+a.id,Date.now());
    assert.equal((await a.call('/reqdb/school/school-4')).status,429);
  }finally{h.db.close();}
});

test('Expired plans retain data, previous school reads and backups, reject writes, allow renew/delete',async()=>{
  const h=await fixture();try{
    const a=await h.member();okay(await a.activate());okay(await a.put('apps','retained',{name:'Custom'}));okay(await a.call('/reqdb/unlock',{schoolId:'school-8'}));okay(await a.call('/reqdb/school/school-8'));
    h.grants(a.id,{expires_at:new Date(Date.now()-1).toISOString()});
    for(const [path,method,body] of [['/t/tasks/new-task','PUT',{title:'x'}],['/t/apps/retained','DELETE',undefined],['/profile','POST',{name:'x'}],['/reqdb/unlock','POST',{schoolId:'school-9'}],['/voucher/book','POST',{choice:'essay'}]]){
      const res=await a.call(path,body,method);assert.equal(res.status,403,res.text);assert.equal(res.data.expired,true);assert.match(res.data.error,/只读/);
    }
    assert.equal((await a.call('/reqdb/school/school-8')).status,200);assert.equal((await a.call('/reqdb/school/school-9')).status,403);
    const exported=okay(await a.call('/export'));assert.equal(exported.format,'fq-diy-backup-v2');assert.equal(exported.data.apps.length,1);assert.ok(exported.account.phone.includes('****'));assert.equal(exported.account.pw_hash,undefined);
    okay(await a.call('/request',{kind:'service'}));const [code]=await codes(h);okay(await a.call('/redeem',{code}));assert.equal(okay(await a.call('/bootstrap')).me.entitlements.readOnly,false);
    h.grants(a.id,{expires_at:new Date(Date.now()-1).toISOString()});okay(await a.call('/delete-self',{}));assert.equal((await a.call('/bootstrap')).status,401);
  }finally{h.db.close();}
});

test('Record gates, counts, URL protocol rejection, text limits and cross-account references',async()=>{
  const h=await fixture();try{
    const a=await h.member(),b=await h.member();
    for(let i=0;i<3;i++)okay(await a.put('apps','free-'+i,{name:'Custom'+i}));assert.equal((await a.put('apps','fourth',{name:'x'})).status,403);
    assert.equal((await a.put('apps','free-0',{name:'x',parts:[{},{}]})).status,403);
    for(const table of ['rounds','repertoire','recommenders','refRequests','versions'])assert.equal((await a.put(table,'paid-only',{title:'x',composer:'x',name:'x',recommenderId:'aa',documentId:'aa'})).status,403);
    for(const link of ['javascript:alert(1)','data:text/plain,x','file:///tmp/x','https://'])assert.equal((await a.put('docs','bad-link',{title:'x',link})).status,400);
    assert.equal((await a.put('mats','bad-nested',{title:'x',versions:[{link:'data:x'}]})).status,400);
    assert.equal((await a.put('apps','free-0',{name:'x',parts:[{url:'javascript:x'}]})).status,400);
    assert.equal((await a.put('docs','too-long',{title:'x',text:'word '.repeat(5001)})).status,400);
    assert.equal((await a.put('docs','too-many-chars',{title:'x',text:'!'.repeat(100001)})).status,400);
    okay(await a.put('docs','max-text',{title:'x',text:'word '.repeat(5000),link:'https://example.test'}));
    okay(await b.put('apps','foreign-app',{name:'Foreign'}));assert.equal((await a.put('tasks','foreign-link',{title:'x',appId:'foreign-app'})).status,400);
    assert.equal((await a.put('apps','foreign-app',{name:'overwrite'})).status,403);
    okay(await a.activate());okay(await a.put('apps','fourth',{name:'upgraded'}));
    assert.equal((await a.put('versions','no-upload',{documentId:'max-text',kind:'upload'})).status,400);
    okay(await a.put('rounds','round-one',{applicationId:'free-0',kind:'live'}));okay(await a.put('tasks','linked-task',{title:'x',applicationId:'free-0'}));
    okay(await a.call('/t/apps/free-0',undefined,'DELETE'));const data=okay(await a.call('/bootstrap')).data;assert.equal(data.rounds.length,0);assert.equal(data.tasks.length,0);
  }finally{h.db.close();}
});

test('Concurrent free app creation never exceeds quota',async()=>{
  const h=await fixture();try{
    const a=await h.member();for(let i=0;i<2;i++)okay(await a.put('apps','base-'+i,{name:'x'}));
    const responses=await Promise.all([a.put('apps','race-one',{name:'one'}),a.put('apps','race-two',{name:'two'})]);
    assert.equal(responses.filter(r=>r.status===200).length,1);assert.equal(h.db.raw.prepare("SELECT count(*) n FROM diy_records WHERE acct=? AND tbl='apps'").get(a.id).n,3);
  }finally{h.db.close();}
});

test('Codes only persist hashes; redemption extends once, preserves cycle and forbids downgrade',async()=>{
  const h=await fixture();try{
    const a=await h.member(),[first,second,lower]=await codes(h,'pro_899',3);
    assert.match(first,/^XHS-PRO899-[A-HJ-NP-Z2-9]{6}-[A-HJ-NP-Z2-9]{6}$/);
    assert.equal(JSON.stringify(h.db.raw.prepare("SELECT value FROM meta WHERE key LIKE 'diy:%'").all()).includes(first),false);
    const initial=okay(await a.call('/redeem',{code:first.toLowerCase().trim(),idempotencyKey:'click-1'})).me;
    const duplicate=okay(await a.call('/redeem',{code:first,idempotencyKey:'click-1'}));assert.equal(duplicate.idempotent,true);assert.equal(duplicate.me.entitlements.expiresAt,initial.entitlements.expiresAt);
    const renewed=okay(await a.call('/redeem',{code:second})).me;assert.equal(Date.parse(renewed.entitlements.expiresAt)-Date.parse(initial.entitlements.expiresAt),365*day);assert.equal(renewed.entitlements.cycleKey,initial.entitlements.cycleKey);
    const [starter]=await codes(h,'starter_599');assert.equal((await a.call('/redeem',{code:starter})).status,400);assert.equal(JSON.parse(ledger(h,starter).value).status,'unused');
    const list=okay(await h.admin('/codes',undefined,'GET')).codes;assert.equal(list.length,4);assert.equal(JSON.stringify(list).includes(lower),false);
    okay(await h.admin('/codes/revoke',{hash:JSON.parse(ledger(h,lower).value).hash}));assert.equal((await a.call('/redeem',{code:lower})).data.error,'兑换码无效或不可用');
    assert.equal((await h.admin('/codes/revoke',{hash:JSON.parse(ledger(h,first).value).hash})).status,409);
    // Two missing keys are not an infinite idempotency token after the 30-second window.
    const used=JSON.parse(ledger(h,second).value);used.redeemedAt=new Date(Date.now()-60000).toISOString();h.db.raw.prepare('UPDATE meta SET value=? WHERE key=?').run(JSON.stringify(used),'diy:code:'+used.hash);
    assert.equal((await a.call('/redeem',{code:second})).status,400);
  }finally{h.db.close();}
});

test('Same-code concurrent redeemers: one winner; same-account retry is idempotent',async()=>{
  const h=await fixture();try{
    const a=await h.member(),b=await h.member(),[code,code2]=await codes(h,'pro_899',2);
    const result=await Promise.all([a.call('/redeem',{code}),b.call('/redeem',{code})]);assert.deepEqual(result.map(r=>r.status).sort(),[200,400]);
    const same=await Promise.all([a.call('/redeem',{code:code2,idempotencyKey:'double'}),a.call('/redeem',{code:code2,idempotencyKey:'double'})]);assert.deepEqual(same.map(r=>r.status),[200,200]);assert.equal(same.filter(r=>r.data.idempotent).length,1);
    const audit=h.db.raw.prepare("SELECT count(*) n FROM meta WHERE key LIKE 'diy:audit:%' AND json_extract(value,'$.action')='redeem'").get();assert.equal(audit.n,2);
  }finally{h.db.close();}
});

test('Code environment isolation, uniform failures and account/IP five-failure lock',async()=>{
  const h=await fixture();try{
    const a=await h.member(),[code]=await codes(h),row=JSON.parse(ledger(h,code).value);row.env='preview';h.db.raw.prepare('UPDATE meta SET value=? WHERE key=?').run(JSON.stringify(row),'diy:code:'+row.hash);
    assert.equal((await a.call('/redeem',{code})).data.error,'兑换码无效或不可用');
    for(let i=0;i<4;i++)assert.equal((await a.call('/redeem',{code:'not-a-code'})).status,400);
    assert.equal((await a.call('/redeem',{code})).status,429);
    const b=await h.member();assert.equal((await b.call('/redeem',{code:'bad'})).status,429,'same-IP lock');
    assert.equal((await a.call('/redeem',{code:'bad'},'POST',{'CF-Connecting-IP':'192.0.2.1'})).status,429,'account lock survives IP change');
    h.db.raw.prepare('UPDATE login_attempts SET locked_until=0,updated_at=? WHERE key LIKE ?').run(Date.now()-900001,'diyredeem_%');
    assert.equal((await a.call('/redeem',{code:'bad'})).status,400);
  }finally{h.db.close();}
});

async function populate(a){
  okay(await a.put('apps','app-one',{name:'Custom',schoolName:'Conservatoire',program:'Music',system:'UCAS',deadline:'2027-01-01',reqConfirmed:{req:true}}));
  okay(await a.put('submissions','sub-one',{platform:'Portal',name:'Main',applicationId:'app-one'}));
  okay(await a.put('apps','app-parts',{name:'Parts',parts:[{submissionId:'sub-one',deadline:'2027-01-01'}]}));
  okay(await a.put('rounds','round-one',{applicationId:'app-one',kind:'live'}));
  okay(await a.put('repertoire','rep-one',{composer:'Bach',title:'Suite',applicationIds:['app-one'],link:'https://audio.test/1'}));
  okay(await a.put('recommenders','rec-one',{name:'Teacher',email:'teacher@example.test'}));
  okay(await a.put('refRequests','ref-one',{recommenderId:'rec-one',target:'Portal',status:'invited'}));
  okay(await a.put('docs','doc-one',{title:'Essay',text:'inline draft',link:'https://draft.test',applicationIds:['app-one'],submissionId:'sub-one'}));
  okay(await a.put('versions','version-one',{documentId:'doc-one',no:1,kind:'text',text:'old draft'}));
  okay(await a.put('docs','doc-one',{title:'Essay',text:'inline draft',link:'https://draft.test',applicationIds:['app-one'],submissionId:'sub-one',currentVersionId:'version-one'}));
  okay(await a.put('docs','doc-child',{title:'Child',parentDocumentId:'doc-one',text:'child'}));
  okay(await a.put('mats','mat-one',{title:'Passport',applicationIds:['app-one'],roundIds:['round-one'],versions:[{link:'https://file.test/1'}]}));
  okay(await a.put('tasks','task-one',{title:'Task',applicationId:'app-one',submissionId:'sub-one',roundId:'round-one',documentId:'doc-one',status:'na'}));
  okay(await a.put('tasks','task-two',{title:'Dependency',dependsOn:['task-one']}));
  okay(await a.put('activity','activity-one',{applicationId:'app-one',text:'Registered'}));
}

test('Escort voucher, full lossless conversion, linked IDs, deduction and repeat/cross-account protection',async()=>{
  const h=await fixture();try{
    const a=await h.member(),b=await h.member();okay(await a.activate('escort_1299'));await populate(a);okay(await b.put('tasks','foreign-task',{title:'Do not migrate'}));
    okay(await a.call('/profile',{name:'DIY applicant',lang:'IELTS 7.5',currentSchool:'Music School'}));
    const voucher=okay(await a.call('/voucher/book',{choice:'essay',note:'check'}));assert.equal(voucher.me.entitlements.voucherState.status,'booked');assert.equal((await a.call('/voucher/book',{choice:'essay'})).status,409);
    okay(await h.admin('/accounts/'+a.id+'/voucher',{action:'consume'}));assert.equal((await h.admin('/accounts/'+a.id+'/voucher',{action:'consume'})).status,409);
    const preview=okay(await h.admin('/accounts/'+a.id+'/preview-convert',undefined,'GET'));assert.equal(preview.counts.apps,2);assert.equal(preview.counts.tasks,2);
    const converted=okay(await h.admin('/accounts/'+a.id+'/convert-full',{advisorId:h.supId,applyDeduction:true})),sid=converted.studentId;
    const rows=h.db.raw.prepare('SELECT tbl,data,student_id FROM records WHERE student_id=?').all(sid),by=table=>rows.filter(r=>r.tbl===table).map(r=>JSON.parse(r.data)),student=by('students')[0];
    assert.equal(student.diySourceAcctId,a.id);assert.equal(student.profile.lang,'IELTS 7.5');assert.equal(student.deductionCredit.status,'applied');assert.equal(student.deductionCredit.appliedStudentId,sid);
    assert.equal(by('applications').length,2);assert.equal(by('submissions').length,2);assert.equal(by('documents').length,2);assert.equal(by('versions').length,4);assert.equal(by('tasks').length,2);assert.equal(by('recommenders')[0].fromIntake,true);
    const app=by('applications').find(r=>r.diyOriginal.id==='app-one'),doc=by('documents').find(r=>r.diyOriginal.id==='doc-one'),task=by('tasks').find(r=>r.diyOriginal.id==='task-one');
    assert.deepEqual(app.reqConfirmed,{req:true});assert.equal(task.applicationId,app.id);assert.equal(task.documentId,doc.id);assert.equal(doc.link,'https://draft.test');assert.equal(by('versions').find(v=>v.id===doc.currentVersionId).text,'inline draft');
    assert.equal(by('documents').find(r=>r.diyOriginal.id==='doc-child').parentDocumentId,doc.id);assert.equal(by('tasks').find(r=>r.diyOriginal.id==='task-two').dependsOn[0],task.id);
    assert.equal((await a.call('/bootstrap')).status,401);assert.equal(h.db.raw.prepare('SELECT count(*) n FROM diy_sessions WHERE acct=?').get(a.id).n,0);
    assert.equal((await h.admin('/accounts/'+a.id+'/convert-full',{advisorId:h.supId,applyDeduction:true})).status,409);assert.equal((await h.admin('/accounts/'+a.id+'/active',{active:true})).status,409);
    h.grants(b.id,{deduction_credit:student.deductionCredit});assert.equal((await h.admin('/accounts/'+b.id+'/convert-full',{advisorId:h.supId,applyDeduction:true})).status,400);
    assert.equal((await b.call('/bootstrap')).data.data.tasks[0].id,'foreign-task');
  }finally{h.db.close();}
});

test('Conversion validates staff/orphans/expired credit and rolls back all writes on insert failure',async()=>{
  const h=await fixture();try{
    const a=await h.member();okay(await a.activate('escort_1299'));okay(await a.put('apps','rollback-app',{name:'Custom'}));
    assert.equal((await h.admin('/accounts/'+a.id+'/convert-full',{advisorId:'missing'})).status,400);
    assert.equal((await h.admin('/accounts/'+a.id+'/convert-full',{advisorId:h.supId,writerIds:[h.supId]})).status,400);
    const snapshot=JSON.parse(h.db.raw.prepare('SELECT grants FROM diy_accounts WHERE id=?').get(a.id).grants),credit=snapshot.deduction_credit;
    h.grants(a.id,{deduction_credit:{...credit,expiresAt:new Date(Date.now()-1).toISOString()}});assert.equal((await h.admin('/accounts/'+a.id+'/convert-full',{advisorId:h.supId,applyDeduction:true})).status,400);h.grants(a.id,{deduction_credit:credit});
    const beforeCount=h.db.raw.prepare('SELECT count(*) n FROM records').get().n;
    h.db.raw.exec("CREATE TRIGGER fail_diy_conversion BEFORE INSERT ON records WHEN NEW.tbl='applications' BEGIN SELECT RAISE(ABORT,'simulated insert failure'); END");
    assert.equal((await h.admin('/accounts/'+a.id+'/convert-full',{advisorId:h.supId,applyDeduction:true})).status,500);
    assert.equal(h.db.raw.prepare('SELECT count(*) n FROM records').get().n,beforeCount);const after=h.db.raw.prepare('SELECT active,converted_to,grants FROM diy_accounts WHERE id=?').get(a.id);assert.equal(after.active,1);assert.equal(after.converted_to,null);assert.equal(JSON.parse(after.grants).deduction_credit.status,'available');assert.equal((await a.call('/bootstrap')).status,200);
    h.db.raw.exec('DROP TRIGGER fail_diy_conversion');
    h.db.raw.prepare('INSERT INTO diy_records(tbl,id,acct,data,updated_at) VALUES(?,?,?,?,?)').run('tasks','orphan-task',a.id,JSON.stringify({id:'orphan-task',appId:'missing-app'}),new Date().toISOString());
    assert.equal((await h.admin('/accounts/'+a.id+'/convert-full',{advisorId:h.supId})).status,409);
  }finally{h.db.close();}
});

test('Paid 30-app cap, starter feature boundaries and per-table 300 cap; legacy grants preserve commercial fields',async()=>{
  const h=await fixture();try{
    const a=await h.member();okay(await a.activate('starter_599'));
    for(const table of ['rounds','repertoire','recommenders','refRequests','versions'])assert.equal((await a.put(table,'starter-locked',{title:'x',composer:'x',name:'x',documentId:'xx',recommenderId:'xx'})).status,403);
    const insert=h.db.raw.prepare('INSERT INTO diy_records(tbl,id,acct,data,updated_at) VALUES(?,?,?,?,?)');
    for(let i=0;i<29;i++)insert.run('apps','paid-'+i,a.id,JSON.stringify({id:'paid-'+i,acct:a.id,name:'School'}),new Date().toISOString());
    okay(await a.put('apps','paid-last',{name:'Last',parts:[{},{}]}));assert.equal((await a.put('apps','paid-over',{name:'Over'})).status,403);okay(await a.put('apps','paid-last',{name:'Edited'}));
    for(let i=0;i<300;i++)insert.run('tasks','task-cap-'+i,a.id,JSON.stringify({id:'task-cap-'+i,acct:a.id,title:'Task'}),new Date().toISOString());
    assert.equal((await a.put('tasks','task-over',{title:'Over'})).status,403);okay(await a.put('tasks','task-cap-0',{title:'Updated'}));
    const before=okay(await a.call('/bootstrap')).me.grants;
    okay(await h.admin('/accounts/'+a.id+'/grants',{grants:{all:true,schools:['school-7'],plan:'escort_1299',deduction_credit:{amount:99999}}},'PUT'));
    okay(await h.admin('/accounts/'+a.id+'/grants',{grants:{schools:[]}},'PUT'));
    const after=okay(await a.call('/bootstrap')).me;assert.equal(after.grants.plan,'starter_599');assert.equal(after.grants.expires_at,before.expires_at);assert.equal(after.grants.cycle_key,before.cycle_key);assert.equal(after.grants.deduction_credit,undefined);assert.ok(after.entitlements.unlockedSchoolIds.includes('school-7'));
    const state=okay(await h.admin('/state',undefined,'GET'));assert.equal(state.counts.tasks,300);assert.ok(state.accounts[0].entitlements);assert.equal(state.data.apps.length,30);
  }finally{h.db.close();}
});

test('Simultaneous school unlocks preserve both selections; paid unlock stays available after expiry',async()=>{
  const h=await fixture();try{
    const a=await h.member();const results=await Promise.all([a.call('/reqdb/unlock',{schoolId:'school-4'}),a.call('/reqdb/unlock',{schoolId:'school-5'})]);
    for(const r of results)okay(r);const ids=okay(await a.call('/bootstrap')).me.entitlements.unlockedSchoolIds;assert.ok(ids.includes('school-4')&&ids.includes('school-5'));
    okay(await a.activate());okay(await a.call('/reqdb/unlock',{schoolId:'school-23'}));h.grants(a.id,{expires_at:new Date(Date.now()-1).toISOString()});
    okay(await a.call('/reqdb/school/school-23'));assert.equal((await a.call('/reqdb/school/school-24')).status,403);
  }finally{h.db.close();}
});

test('Concurrent full conversions produce one student and apply credit exactly once',async()=>{
  const h=await fixture();try{
    const a=await h.member();okay(await a.activate('escort_1299'));okay(await a.put('apps','race-app',{name:'Custom'}));
    const convert=()=>h.admin('/accounts/'+a.id+'/convert-full',{advisorId:h.supId,applyDeduction:true});
    const results=await Promise.all([convert(),convert()]);assert.deepEqual(results.map(r=>r.status).sort(),[200,409]);
    const students=h.db.raw.prepare("SELECT data FROM records WHERE tbl='students'").all().map(r=>JSON.parse(r.data));assert.equal(students.length,1);assert.equal(students[0].deductionCredit.status,'applied');
    assert.equal(h.db.raw.prepare("SELECT count(*) n FROM records WHERE tbl='applications'").get().n,1);
    assert.equal(h.db.raw.prepare("SELECT count(*) n FROM meta WHERE key LIKE 'diy:audit:%' AND json_extract(value,'$.action')='convert-full'").get().n,1);
  }finally{h.db.close();}
});

test('In-flight member save cannot write after account conversion or password reset',async()=>{
  for(const change of ['convert','reset']){
    const h=await fixture();try{
      const a=await h.member();okay(await a.activate());const original=h.db.batch.bind(h.db);let once=false;
      h.db.batch=async statements=>{
        if(!once&&statements[0]?.query.startsWith('UPDATE diy_accounts SET grants=')){
          once=true;
          if(change==='convert')okay(await h.admin('/accounts/'+a.id+'/convert-full',{advisorId:h.supId}));
          else okay(await h.admin('/accounts/'+a.id+'/reset',{}));
        }
        return original(statements);
      };
      const result=await a.put('tasks','late-task',{title:'Late write'});assert.equal(result.status,409,result.text);
      assert.equal(h.db.raw.prepare("SELECT count(*) n FROM diy_records WHERE id='late-task'").get().n,0);
      assert.equal(h.db.raw.prepare("SELECT count(*) n FROM meta WHERE key LIKE 'diy:audit:%' AND json_extract(value,'$.id')='late-task'").get().n,0);
    }finally{h.db.close();}
  }
});

test('Redemption rolls back ledger, entitlements and audits together on storage failure',async()=>{
  const h=await fixture();try{
    const a=await h.member(),[code]=await codes(h,'escort_1299'),before=h.db.raw.prepare('SELECT grants FROM diy_accounts WHERE id=?').get(a.id).grants;
    h.db.raw.exec("CREATE TRIGGER fail_redeem_audit BEFORE INSERT ON meta WHEN NEW.key LIKE 'diy:audit:%' AND json_extract(NEW.value,'$.action')='redeem' BEGIN SELECT RAISE(ABORT,'simulated audit failure'); END");
    assert.equal((await a.call('/redeem',{code})).status,500);assert.equal(JSON.parse(ledger(h,code).value).status,'unused');assert.equal(h.db.raw.prepare('SELECT grants FROM diy_accounts WHERE id=?').get(a.id).grants,before);
    h.db.raw.exec('DROP TRIGGER fail_redeem_audit');const redeemed=okay(await a.call('/redeem',{code}));assert.equal(redeemed.me.entitlements.deductionCredit.amount,1299);assert.equal(redeemed.me.entitlements.voucherState.orderId,redeemed.me.entitlements.deductionCredit.orderId);
    for(let i=0;i<10;i++)okay(await a.call('/export'));assert.equal((await a.call('/export')).status,429);
  }finally{h.db.close();}
});
