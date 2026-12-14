import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import {createWorkerHarness,extractCookie} from '../../tests/regression/helpers.mjs';
const hidden={note:'PRIVATE STAFF NOTE',advisorNote:'PRIVATE ADVISOR NOTE',updatedBy:'PRIVATE AUTHOR'};
function ok(r){assert.equal(r.status,200,r.text);return r.data;}
async function fixture(){
 const files={rows:new Map(),deleted:[],async put(key,bytes,opts){this.rows.set(key,{bytes:new Uint8Array(bytes),...opts});},async get(key){const r=this.rows.get(key);return r?{key,size:r.bytes.length,body:new Response(r.bytes).body,...r}:null;},async head(key){return this.get(key);},async delete(key){this.deleted.push(key);this.rows.delete(key);}};
 const h=await createWorkerHarness({FILES:files});h.files=files;
 h.sup=extractCookie((await h.call('/api/setup',{method:'POST',body:{setupKey:h.env.APPLY_SETUP_KEY,name:'Synthetic Supervisor',username:'sup',password:'Supervisor2026',demo:false}})).headers);
 h.api=(path,body,method=body===undefined?'GET':'POST',cookie=h.sup,headers={})=>h.call('/api'+path,{cookie,method,body,headers});
 h.account=async(name,role,studentId)=>{const made=ok(await h.api('/users',{username:name,name,role,studentId}));const cookie=extractCookie((await h.call('/api/login',{method:'POST',body:{username:name,password:made.password}})).headers);ok(await h.call('/api/password',{method:'POST',cookie,body:{old:made.password,new:'ChangedPassword2026'}}));return {cookie,id:made.user.id};};
 h.advisor=await h.account('advisor','advisor');h.writer=await h.account('writer','writer');
 ok(await h.api('/t/students/student-one',{id:'student-one',name:'Synthetic Student',advisorId:h.advisor.id},'PUT'));
 h.student=await h.account('student','student','student-one');
 ok(await h.api('/t/applications/app-one',{id:'app-one',studentId:'student-one',schoolId:'rcm'},'PUT'));
 ok(await h.api('/t/students/student-empty',{id:'student-empty',name:'No applications'},'PUT'));
 h.empty=await h.account('empty-student','student','student-empty');
 const reg=await h.call('/api/diy/register',{method:'POST',body:{phone:'13900000128',name:'Synthetic DIY',password:'SyntheticDiy2026',agree:true,autoLogin:true}});h.diy=extractCookie(reg.headers,'__Host-fq_diy');
 h.head=()=>JSON.parse(h.db.raw.prepare("SELECT value FROM meta WHERE key='reqdb:head'").get().value);
 h.blob=id=>h.db.raw.prepare('SELECT value FROM meta WHERE key=?').get('reqdb:school:'+id)?.value;
 h.setHead=head=>h.db.raw.prepare("UPDATE meta SET value=? WHERE key='reqdb:head'").run(JSON.stringify(head));
 h.setRecords=(id,records)=>h.db.raw.prepare("INSERT OR REPLACE INTO meta(key,value) VALUES(?,?)").run('reqdb:school:'+id,JSON.stringify(records));
 // Serialize batches exactly as D1 does, to exercise CAS under concurrent requests.
 const original=h.db.batch.bind(h.db);let queue=Promise.resolve();h.db.batch=stmts=>{const task=queue.then(()=>original(stmts));queue=task.catch(()=>{});return task;};
 return h;
}
function record(id,school='rcm'){return {id,school,country:'UK',level:'ALL',majors:['piano'],cat:'academic',zh:'Public requirements',en:'English text',...hidden};}

test('#128 bundled seed exactly matches merged v6.2 data: 15 schools, 240 records, taxonomy v3',async()=>{
 const source=await readFile(new URL('./parts/00-seed-data.js',import.meta.url),'utf8'),seed=vm.runInNewContext(source+';JSON.stringify(Ye.reqdb)'),expected=JSON.parse(await readFile(new URL('../../docs/design/reqdb-v62-merged-seed.json',import.meta.url),'utf8'));
 assert.deepEqual(JSON.parse(seed),expected);assert.equal(expected.schools.length,15);assert.equal(expected.records.length,240);assert.equal(expected.taxonomy.majors.length,19);assert.equal(expected.taxonomy.groups.length,4);assert.equal(expected.taxonomy.platforms.length,10);assert.equal(expected.taxonomy.version,3);assert.ok(expected.schools.some(s=>s.deadlines.some(d=>d.k)));
});

test('#128 formal school/query projection: only applied schools, no internal notes or private school metadata',async()=>{
 const h=await fixture();try{
 h.setRecords('rcm',[record('rcm-private')]);h.setRecords('ram',[record('ram-private','ram')]);const head=h.head();Object.assign(head.schools.find(s=>s.id==='rcm'),{pending:{UG:['piano']},none:{PG:['voice']},updatedBy:hidden.updatedBy,recordCount:1});h.setHead(head);
 assert.equal((await h.api('/reqdb/school/ram',undefined,'GET',h.student.cookie)).status,403);
 const one=ok(await h.api('/reqdb/school/rcm',undefined,'GET',h.student.cookie));assert.equal(one.records.length,1);for(const k of Object.keys(hidden))assert.equal(one.records[0][k],undefined);
 const student=ok(await h.api('/reqdb/query?country=UK',undefined,'GET',h.student.cookie));assert.deepEqual(student.head.schools.map(s=>s.id),['rcm']);assert.equal(student.records.length,1);assert.equal(student.records[0].id,'rcm-private');assert.equal(student.head._assetRevision,undefined);for(const k of ['pending','none','updatedBy'])assert.equal(student.head.schools[0][k],undefined);
 const boot=ok(await h.api('/bootstrap',undefined,'GET',h.student.cookie));assert.ok(boot.reqdb.schools[0].deadlines);assert.equal(boot.reqdb.schools[0].country,'UK');assert.equal(boot.reqdb.schools[0].pending,undefined);
 const none=ok(await h.api('/reqdb/query',undefined,'GET',h.empty.cookie));assert.deepEqual(none.head.schools,[]);assert.deepEqual(none.records,[]);
 for(const cookie of [h.sup,h.advisor.cookie,h.writer.cookie]){const staff=ok(await h.api('/reqdb/query?country=UK',undefined,'GET',cookie));assert.equal(staff.records.find(r=>r.id==='rcm-private').note,hidden.note);assert.ok(staff.head.schools.length>1);}
 const country=ok(await h.api('/reqdb/query?country=US',undefined,'GET',h.student.cookie));assert.deepEqual(country.records,[]);
 }finally{h.db.close();}
});

test('#128 DIY single/unlock/query strip notes and watermark; batch reads never load locked blobs',async()=>{
 const h=await fixture();try{
 h.setRecords('rcm',[record('rcm-private')]);h.setRecords('ram',[record('ram-private','ram')]);
 assert.equal((await h.api('/diy/reqdb/school/ram',undefined,'GET',h.diy)).status,403);const unlocked=ok(await h.api('/diy/reqdb/unlock',{schoolId:'rcm'},'POST',h.diy));for(const k of Object.keys(hidden))assert.equal(unlocked.records[0][k],undefined);assert.equal(unlocked.records[0].zh.match(/[\u200b\u200c]/g).length,16);
 const queries=[],prepare=h.db.prepare.bind(h.db);h.db.prepare=sql=>{const stmt=prepare(sql),bind=stmt.bind.bind(stmt);stmt.bind=(...values)=>{queries.push({sql,values});return bind(...values);};return stmt;};
 const batch=ok(await h.api('/diy/reqdb/query?country=UK',undefined,'GET',h.diy));assert.deepEqual(batch.records.map(r=>r.id),['rcm-private']);assert.equal(batch.watermarks.rcm,unlocked.watermark||'139****0128');for(const key of Object.keys(hidden))assert.equal(batch.records[0][key],undefined);assert.equal(batch.records[0].zh,unlocked.records[0].zh);
 const reads=queries.filter(q=>q.sql.includes("'reqdb:school:'"));assert.equal(reads.length,1);assert.deepEqual(JSON.parse(reads[0].values[0]),['rcm']);assert.equal(queries.some(q=>q.values.includes('reqdb:school:ram')),false);
 const single=ok(await h.api('/diy/reqdb/school/rcm',undefined,'GET',h.diy));assert.deepEqual(single.records,batch.records);
 const acct=ok(await h.api('/diy/bootstrap',undefined,'GET',h.diy)).me.id;h.db.raw.prepare('UPDATE diy_accounts SET grants=? WHERE id=?').run(JSON.stringify({plan:'pro_899',expires_at:'2020-01-01',unlocked_school_ids:['rcm']}),acct);
 assert.deepEqual(ok(await h.api('/diy/reqdb/query',undefined,'GET',h.diy)).records.map(r=>r.id),['rcm-private']);
 h.db.raw.prepare('UPDATE diy_accounts SET must_change=1 WHERE id=?').run(acct);assert.equal((await h.api('/diy/reqdb/query',undefined,'GET',h.diy)).status,403);
 }finally{h.db.close();}
});

test('#128 vendor files are staff-only, including encoded vendor paths',async()=>{
 const h=await fixture();try{
 for(const cookie of [h.student.cookie,h.diy,''])for(const method of ['GET','HEAD'])for(const path of ['/app/vendor/exceljs.min.js','/app/%76endor/exceljs.min.js'])assert.equal((await h.call(path,{cookie,method})).status,403);
 for(const cookie of [h.sup,h.advisor.cookie,h.writer.cookie])assert.notEqual((await h.call('/app/vendor/exceljs.min.js',{cookie})).status,403);
 }finally{h.db.close();}
});

test('#128 supervisor CRUD validates school matrices/deadlines, records, taxonomy and timestamps',async()=>{
 const h=await fixture();try{
 const school=ok(await h.api('/reqdb/schools',{id:'new-school',abbr:'NS',zh:'测试',en:'Synthetic school',country:'UK',deadlines:[{lv:'ALL',mj:['piano'],d:'2027-01-01',k:['app','pre']}],pending:{UG:['composition']},none:{PG:[]}}));assert.equal(school.school.recordCount,0);assert.deepEqual(JSON.parse(h.blob('new-school')),[]);assert.equal(school.school.updatedBy,'Synthetic Supervisor');
 assert.equal((await h.api('/reqdb/schools',{id:'new-school',abbr:'x',zh:'x',en:'x',country:'UK'})).status,409);
 for(const body of [{deadlines:[{d:'2027-99-99'}]},{deadlines:[{k:'evil'}]},{offers:{BAD:['piano']}},{web:'javascript:x'},{logo:'/api/reqdb/logo/logos/rcm/12345678-1234-4234-8234-123456789012.png'}])assert.equal((await h.api('/reqdb/school/new-school',body,'PATCH')).status,400);
 const made=ok(await h.api('/reqdb/school/new-school/records',{cat:'audition',level:'UG',majors:['piano'],zh:'Two works',note:hidden.note,src:['https://school.test'],stages:[{k:'pre',zh:'First stage'}],ielts:[{o:'6.5',m:'6.0'}],updatedBy:'forged'}));assert.equal(made.records.length,1);assert.equal(made.record.country,'UK');assert.equal(made.record.updatedBy,'Synthetic Supervisor');const id=made.record.id;
 const updated=ok(await h.api('/reqdb/school/new-school/records/'+id,{...made.record,zh:'Three works',advisorNote:'Advisor'},'PUT'));assert.equal(updated.record.zh,'Three works');assert.equal(updated.head.schools.find(s=>s.id==='new-school').recordCount,1);
 for(const body of [{...made.record,id:0},{...made.record,id:'bad-url',src:['data:x']},{...made.record,id:'bad-cat',cat:'unknown'},{...made.record,id:'bad-level',level:'BAD'},{...made.record,id:'bad-note',note:'x'.repeat(4001)}])assert.equal((await h.api('/reqdb/school/new-school/records',body)).status,400);
 assert.equal((await h.api('/reqdb/school/new-school/records/'+id,{id:'another'},'PUT')).status,400);assert.equal((await h.api('/reqdb/school/rcm/records/'+id,{},'PUT')).status,404);
 const tax=h.head().taxonomy;assert.equal((await h.api('/reqdb/taxonomy',{taxonomy:{...tax,countries:tax.countries.filter(c=>c.id!=='UK')}},'PUT')).status,400);
 tax.countries.push({id:'FR',zh:'法国',en:'France'});ok(await h.api('/reqdb/taxonomy',{taxonomy:tax},'PUT'));ok(await h.api('/reqdb/school/new-school',{country:'FR',offers:{UG:['piano']},related:{PG:['composition']}},'PATCH'));assert.equal(JSON.parse(h.blob('new-school'))[0].country,'FR');
 const removed=ok(await h.api('/reqdb/school/new-school/records/'+id,undefined,'DELETE'));assert.equal(removed.records.length,0);assert.equal(removed.head.schools.find(s=>s.id==='new-school').recordCount,0);ok(await h.api('/reqdb/school/new-school',undefined,'DELETE'));assert.equal(h.blob('new-school'),undefined);
 assert.ok(h.db.raw.prepare("SELECT count(*) n FROM audit WHERE action LIKE 'reqdb-%'").get().n===7);
 }finally{h.db.close();}
});

test('#128 every new write endpoint rejects advisor/writer/student and cross-site/missing-X-FQ',async()=>{
 const h=await fixture();try{
 const paths=[['/reqdb/schools','POST'],['/reqdb/school/rcm','PATCH'],['/reqdb/school/rcm','DELETE'],['/reqdb/school/rcm/records','POST'],['/reqdb/school/rcm/records/test-id','PUT'],['/reqdb/school/rcm/records/test-id','DELETE'],['/reqdb/taxonomy','PUT'],['/reqdb/import','POST']];
 for(const cookie of [h.advisor.cookie,h.writer.cookie,h.student.cookie])for(const [path,method]of paths)assert.equal((await h.api(path,method==='DELETE'?undefined:{},method,cookie)).status,403,path);
 for(const [path,method]of paths)for(const headers of [{'X-FQ':null},{Origin:'https://evil.test'}])assert.equal((await h.api(path,method==='DELETE'?undefined:{},method,h.sup,headers)).status,403,path);
 h.db.raw.prepare("UPDATE users SET must_change=1 WHERE role='supervisor'").run();for(const [path,method]of paths)assert.equal((await h.api(path,method==='DELETE'?undefined:{},method)).status,403);
 }finally{h.db.close();}
});

test('#128 merge/replace imports preserve configured assets/platforms, deduplicate IDs and retain internal fields',async()=>{
 const h=await fixture();try{
 const head=h.head(),s=head.schools.find(s=>s.id==='rcm');Object.assign(s,{logo:'/school-logos/rcm.png',logoBg:'#abc',portals:[{id:'p',platform:'school_portal',label:'Custom',role:'primary',levels:['ALL'],url:'https://configured.test',code:'R54',note:''}]});head.taxonomy.platforms.find(p=>p.id==='acceptd').url='https://configured-platform.test';h.setHead(head);h.setRecords('rcm',[record('old-record')]);
 const data={format:'fantasme-reqdb',version:2,taxonomy:structuredClone(head.taxonomy),schools:[{id:'rcm',abbr:'RCM',country:'UK',zh:'导入名称',logo:'',logoBg:'',portals:[],deadlines:[{k:['app','pre'],d:'2027-01-01'}],pending:{PG:['piano']},none:{UG:[]},updatedBy:'imported-school-author'}],records:[{...record('new-record'),updatedBy:'imported-record-author'}]};
 const merged=ok(await h.api('/reqdb/import',{mode:'merge',data}));assert.equal(merged.head.schools.length,15);const school=merged.head.schools.find(s=>s.id==='rcm');assert.equal(school.logo,'/school-logos/rcm.png');assert.equal(school.logoBg,'#abc');assert.equal(school.portals[0].url,'https://configured.test');assert.deepEqual(school.deadlines[0].k,['app','pre']);assert.deepEqual(school.pending,{PG:['piano']});assert.equal(school.updatedBy,'imported-school-author');assert.equal(merged.head.taxonomy.platforms.find(p=>p.id==='acceptd').url,'https://configured-platform.test');assert.deepEqual(JSON.parse(h.blob('rcm')).map(r=>r.id),['old-record','new-record']);assert.equal(JSON.parse(h.blob('rcm'))[1].updatedBy,'imported-record-author');
 const replaced=ok(await h.api('/reqdb/import',{mode:'replace',data}));assert.equal(replaced.counts.schools,1);assert.equal(replaced.counts.records,1);assert.equal(h.blob('ram'),undefined);
 const before=h.blob('rcm');assert.equal((await h.api('/reqdb/import',{mode:'merge',data:{...data,schools:[{...data.schools[0],portals:[{id:'bad',label:'x',url:'javascript:x'}]}]}})).status,400);assert.equal(h.blob('rcm'),before);
 assert.equal((await h.call('/api/reqdb/import',{cookie:h.sup,method:'POST',rawBody:' ',headers:{'Content-Length':String(16*1024*1024+1)}})).status,413);
 assert.equal((await h.call('/api/reqdb/schools',{cookie:h.sup,method:'POST',rawBody:' ',headers:{'Content-Length':String(1*1024*1024+1)}})).status,413);
 }finally{h.db.close();}
});

test('#128 simultaneous record writes conflict atomically; audit failure rolls back counts and blobs',async()=>{
 const h=await fixture();try{
 h.setRecords('rcm',[]);const old=h.head();old.schools.find(s=>s.id==='rcm').recordCount=0;h.setHead(old);
 const prepare=h.db.prepare.bind(h.db);let arrivals=0,release;const gate=new Promise(resolve=>release=resolve);
 h.db.prepare=sql=>{const stmt=prepare(sql);if(sql==="SELECT value FROM meta WHERE key='reqdb:head'"){const first=stmt.first.bind(stmt);stmt.first=async(...args)=>{const row=await first(...args);if(++arrivals<=2){if(arrivals===2)release();await gate;}return row;};}return stmt;};
 const results=await Promise.all([h.api('/reqdb/school/rcm/records',record('race-one')),h.api('/reqdb/school/rcm/records',record('race-two'))]);assert.deepEqual(results.map(r=>r.status).sort(),[200,409]);assert.equal(JSON.parse(h.blob('rcm')).length,1);assert.equal(h.head().schools.find(s=>s.id==='rcm').recordCount,1);h.db.prepare=prepare;
 const before=h.blob('rcm'),headBefore=JSON.stringify(h.head());h.db.raw.exec("CREATE TRIGGER reqdb_audit_fail BEFORE INSERT ON audit WHEN NEW.action='reqdb-record-create' BEGIN SELECT RAISE(ABORT,'synthetic audit failure'); END");
 const log=console.error;console.error=()=>{};try{assert.equal((await h.api('/reqdb/school/rcm/records',record('rollback-record'))).status,500);}finally{console.error=log;}
 assert.equal(h.blob('rcm'),before);assert.equal(JSON.stringify(h.head()),headBefore);
 }finally{h.db.close();}
});

test('#128 cold upgrade adds only missing taxonomy/schools and never replaces persisted records or custom metadata',async()=>{
 const h=await fixture();try{
 const head=h.head();head.schools=head.schools.filter(s=>s.id!=='peabody');head.schools.find(s=>s.id==='rcm').zh='Custom persisted school';head.taxonomy.groups=[{id:'classical',zh:'Custom group'}];head.taxonomy.majors=[{id:'piano',zh:'Custom piano',group:'classical'}];head.taxonomy.platforms=head.taxonomy.platforms.filter(p=>p.id!=='embark');head.taxonomy.version=2;h.setHead(head);h.setRecords('rcm',[record('persisted-record')]);h.db.raw.prepare("DELETE FROM meta WHERE key='reqdb:school:peabody'").run();const prior=h.blob('rcm');
 h.env.APPLY_DB={prepare:h.db.prepare.bind(h.db),batch:h.db.batch.bind(h.db)};ok(await h.api('/setup-status'));
 const updated=h.head();assert.equal(updated.schools.length,15);assert.equal(updated.taxonomy.majors.length,19);assert.equal(updated.taxonomy.groups.length,4);assert.equal(updated.taxonomy.platforms.length,10);assert.equal(updated.taxonomy.version,3);assert.equal(updated.taxonomy.majors.find(m=>m.id==='piano').zh,'Custom piano');assert.equal(updated.schools.find(s=>s.id==='rcm').zh,'Custom persisted school');assert.equal(h.blob('rcm'),prior);assert.ok(JSON.parse(h.blob('peabody')).length);
 }finally{h.db.close();}
});

test('#128 intentional school deletion survives cold seed hydration; R2 logo is cleaned',async()=>{
 const h=await fixture();try{
 const png=Uint8Array.from([137,80,78,71,13,10,26,10]);const upload=ok(await h.call('/api/reqdb/school/ram/logo',{method:'POST',cookie:h.sup,rawBody:png,headers:{'Content-Type':'image/png','X-File-Name':'ram.png'}}));ok(await h.api('/reqdb/school/ram',undefined,'DELETE'));assert.ok(h.files.deleted.includes(upload.logo.slice(16)));
 h.env.APPLY_DB={prepare:h.db.prepare.bind(h.db),batch:h.db.batch.bind(h.db)};ok(await h.api('/setup-status'));assert.equal(h.head().schools.some(s=>s.id==='ram'),false);assert.equal(h.blob('ram'),undefined);
 }finally{h.db.close();}
});

test('#128 DIY AI record lookup cannot leak internal notes or cached private search text',async()=>{
 const h=await fixture();try{
 h.setRecords('rcm',[record('private-ai-record')]);ok(await h.api('/diy/reqdb/unlock',{schoolId:'rcm'},'POST',h.diy));
 const result=ok(await h.api('/diy/ai/record/private-ai-record',undefined,'GET',h.diy));const text=JSON.stringify(result);for(const secret of Object.values(hidden))assert.equal(text.includes(secret),false);
 }finally{h.db.close();}
});

test('#128 generated record IDs remain valid for a maximum-length school ID',async()=>{
 const h=await fixture();try{
 const id='s'.repeat(64);ok(await h.api('/reqdb/schools',{id,abbr:'LONG',zh:'测试校',en:'Long school',country:'UK'}));
 const created=ok(await h.api('/reqdb/school/'+id+'/records',{cat:'academic',level:'ALL',majors:['*'],zh:'Requirement'}));assert.match(created.record.id,/^[A-Za-z0-9_-]{2,80}$/);assert.equal(created.record.school,id);
 }finally{h.db.close();}
});

test('#128 hardening: /app/vendor gate blocks duplicate/encoded slashes, dot-segments, casing and mustChange',async()=>{
 const h=await fixture();try{
 const bypassPaths=[
  '/app//vendor/exceljs.min.js',
  '/app/%2fvendor/exceljs.min.js',
  '/app/%2576endor/exceljs.min.js',
  '/app/x/../vendor/exceljs.min.js',
  '/app/%5cvendor/exceljs.min.js',
  '/app/VENDOR/exceljs.min.js',
  '/app/vendor'
 ];
 for(const cookie of [h.student.cookie,h.diy,'']){
  for(const path of bypassPaths){
   const res=await h.call(path,{cookie,method:'GET'});
   assert.ok(res.status===403||res.status===400,`${path} expected 403/400, got ${res.status}`);
  }
 }
 // Staff user with mustChange=1 cannot download vendor bundles either
 h.db.raw.prepare("UPDATE users SET must_change=1 WHERE id=?").run(h.advisor.id);
 assert.equal((await h.call('/app/vendor/exceljs.min.js',{cookie:h.advisor.cookie})).status,403);
 // Normal staff still allowed
 assert.notEqual((await h.call('/app/vendor/exceljs.min.js',{cookie:h.sup})).status,403);
 }finally{h.db.close();}
});

test('#128 hardening: staff head responses strip internal _assetRevision and _deletedSchoolIds',async()=>{
 const h=await fixture();try{
 const deleted=ok(await h.api('/reqdb/school/ram',undefined,'DELETE'));
 assert.equal(deleted.head._assetRevision,undefined);
 assert.equal(deleted.head._deletedSchoolIds,undefined);
 // Verify internal fields ARE still persisted in D1
 const raw=h.head();
 assert.ok(raw._assetRevision);
 assert.ok(Array.isArray(raw._deletedSchoolIds)&&raw._deletedSchoolIds.includes('ram'));
 // Verify GET /api/reqdb/query, /api/bootstrap, and all write endpoints strip them for staff
 const q=ok(await h.api('/reqdb/query?country=UK'));
 assert.equal(q.head._assetRevision,undefined);
 assert.equal(q.head._deletedSchoolIds,undefined);
 const boot=ok(await h.api('/bootstrap'));
 assert.equal(boot.reqdb._assetRevision,undefined);
 assert.equal(boot.reqdb._deletedSchoolIds,undefined);
 const patched=ok(await h.api('/reqdb/school/rcm',{cycle:'2027 Fall'},'PATCH'));
 assert.equal(patched.head._assetRevision,undefined);
 assert.equal(patched.head._deletedSchoolIds,undefined);
 const created=ok(await h.api('/reqdb/school/rcm/records',{cat:'academic',level:'UG',majors:['piano'],zh:'Check'}));
 assert.equal(created.head._assetRevision,undefined);
 assert.equal(created.head._deletedSchoolIds,undefined);
 const taxRes=ok(await h.api('/reqdb/taxonomy',{taxonomy:boot.reqdb.taxonomy},'PUT'));
 assert.equal(taxRes.head._assetRevision,undefined);
 assert.equal(taxRes.head._deletedSchoolIds,undefined);
 }finally{h.db.close();}
});

test('#128 hardening: same-byte-length in-place record edit busts fqaiLoad cache via _assetRevision',async()=>{
 const h=await fixture();try{
 const rec=ok(await h.api('/reqdb/school/rcm/records',{id:'rcm-cache-test',cat:'academic',level:'UG',majors:['piano'],zh:'IELTS 6.0 required'}));
 ok(await h.api('/diy/reqdb/unlock',{schoolId:'rcm'},'POST',h.diy));
 const first=ok(await h.api('/diy/ai/record/rcm-cache-test',undefined,'GET',h.diy));
 assert.equal(first.record.zh,'IELTS 6.0 required');
 // Perform an exact same-byte-length update ("6.0" -> "6.5")
 ok(await h.api('/reqdb/school/rcm/records/rcm-cache-test',{...rec.record,zh:'IELTS 6.5 required'},'PUT'));
 const second=ok(await h.api('/diy/ai/record/rcm-cache-test',undefined,'GET',h.diy));
 assert.equal(second.record.zh,'IELTS 6.5 required');
 }finally{h.db.close();}
});

test('#128 hardening: POST with recordId rejected with 404 and merge preserves version/exportedAt/max taxonomy.version',async()=>{
 const h=await fixture();try{
 const beforeCount=JSON.parse(h.blob('rcm')).length;
 assert.equal((await h.api('/reqdb/school/rcm/records/some-id',{cat:'academic',level:'UG',majors:['piano'],zh:'Should fail'},'POST')).status,404);
 assert.equal(JSON.parse(h.blob('rcm')).length,beforeCount);
 assert.equal((await h.api('/reqdb/school/rcm/records',{},'PUT')).status,404);
 assert.equal((await h.api('/reqdb/school/rcm/records',undefined,'DELETE')).status,404);

 const curHead=h.head();
 const partialMerge={
  format:'fantasme-reqdb',
  taxonomy:{version:2,countries:curHead.taxonomy.countries,majors:curHead.taxonomy.majors,cats:curHead.taxonomy.cats},
  schools:[{id:'rcm',abbr:'RCM',country:'UK',zh:'皇家音乐学院'}],
  records:[]
 };
 const merged=ok(await h.api('/reqdb/import',{mode:'merge',data:partialMerge}));
 assert.equal(merged.head.version,curHead.version);
 assert.equal(merged.head.exportedAt,curHead.exportedAt);
 assert.equal(merged.head.taxonomy.version,3);
 assert.equal(merged.head._assetRevision,undefined);
 assert.equal(merged.head._deletedSchoolIds,undefined);
 }finally{h.db.close();}
});

test('#133 P2 polish: merge rejects cross-school record ID collision (409) and locked DIY bootstrap strips notOffered text',async()=>{
 const h=await fixture();try{
 // P2-3: cross-school record ID collision must return 409 without mutating either school
 h.setRecords('ram',[record('shared-rec-id','ram')]);
 const ramBefore=h.blob('ram'),rcmBefore=h.blob('rcm');
 const curHead=h.head();
 const hijack={
  format:'fantasme-reqdb',
  taxonomy:curHead.taxonomy,
  schools:[{id:'rcm',abbr:'RCM',country:'UK',zh:'皇家音乐学院'}],
  records:[record('shared-rec-id','rcm')]
 };
 assert.equal((await h.api('/reqdb/import',{mode:'merge',data:hijack})).status,409);
 assert.equal(h.blob('ram'),ramBefore);
 assert.equal(h.blob('rcm'),rcmBefore);

 // P2-2: locked DIY schools keep boolean notOffered keys for major-hinting, but strip explanatory text
 curHead.schools.find(s=>s.id==='ram').notOffered={'UG:pop':'SECRET NOT OFFERED EXPLANATION'};
 h.setHead(curHead);
 const boot=ok(await h.api('/diy/bootstrap',undefined,'GET',h.diy));
 const lockedRam=boot.reqdb.schools.find(s=>s.id==='ram');
 assert.equal(lockedRam.open,false);
 assert.deepEqual(lockedRam.notOffered,{'UG:pop':true});
 assert.equal(JSON.stringify(lockedRam).includes('SECRET NOT OFFERED EXPLANATION'),false);
 }finally{h.db.close();}
});

test('scalable import: 55-school dataset keeps every SQL bind param strictly < 1.8MB and skips untouched schools on merge',async()=>{
 const h=await fixture();try{
 const tax=h.head().taxonomy;
 const pad='音乐表演与学术综合要求说明'.repeat(60); // ~2.1 KB UTF-8 per record -> ~70 KB/school, ~3.9 MB total across 55 schools
 const allSchools=[],allRecords=[];
 for(let i=1;i<=55;i++){
  const sid='scale-'+String(i).padStart(2,'0');
  allSchools.push({id:sid,order:i,country:'UK',abbr:'SC'+i,zh:'规模测试院校 '+i,en:'Scale Conservatory '+i,deadlines:[{lv:'UG',mj:['piano','violin'],d:'2026-10-01',k:['app','pre'],p:'UCAS 主截止'}]});
  for(let r=1;r<=33;r++)allRecords.push({id:sid+'-rec-'+r,school:sid,country:'UK',cat:'academic',level:'UG',majors:['piano'],zh:pad+' #'+r,en:'Requirement '+r});
 }
 const enc=new TextEncoder();
 let maxParamBytes=0,maxParamSql='';
 const writtenSchoolKeys=[];
 const origPrepare=h.db.prepare.bind(h.db);
 h.db.prepare=sql=>{
  const stmt=origPrepare(sql),origBind=stmt.bind.bind(stmt);
  stmt.bind=(...args)=>{
   for(const arg of args){
    const bytes=typeof arg==='string'?enc.encode(arg).byteLength:(arg instanceof Uint8Array?arg.byteLength:0);
    if(bytes>maxParamBytes){maxParamBytes=bytes;maxParamSql=sql.slice(0,60);}
   }
   if(sql.includes('INSERT INTO meta(key,value)')&&typeof args[0]==='string'&&args[0].startsWith('reqdb:school:'))writtenSchoolKeys.push(args[0]);
   return origBind(...args);
  };
  return stmt;
 };

 // 1. Chunked merge import of 55 schools (6 batches of <=10 schools)
 let lastRes;
 for(let i=0;i<allSchools.length;i+=10){
  const batchSchools=allSchools.slice(i,i+10);
  const batchIds=new Set(batchSchools.map(s=>s.id));
  const batchRecords=allRecords.filter(r=>batchIds.has(r.school));
  lastRes=ok(await h.api('/reqdb/import',{mode:'merge',data:{format:'fantasme-reqdb',version:3,taxonomy:tax,schools:batchSchools,records:batchRecords}}));
 }
 assert.equal(lastRes.head._schoolRevs,undefined,'_schoolRevs must be stripped from staff response');
 assert.ok(lastRes.metrics&&lastRes.metrics.headBytes>0&&lastRes.metrics.headLimitBytes===2*1024*1024&&lastRes.metrics.maxSchoolBytes>0);
 assert.equal(h.head().schools.length,15+55);
 assert.ok(maxParamBytes<1.8*1024*1024,`max SQL bind param (${maxParamBytes} B on ${maxParamSql}) exceeded 1.8 MB`);

 // 2. Incremental merge touching ONLY 1 school must NOT rewrite the other 69 schools
 writtenSchoolKeys.length=0;
 const oneSchool=allSchools[0];
 const oneRes=ok(await h.api('/reqdb/import',{mode:'merge',data:{format:'fantasme-reqdb',version:3,taxonomy:tax,schools:[oneSchool],records:[{id:'scale-01-rec-1',school:'scale-01',country:'UK',cat:'academic',level:'UG',majors:['piano'],zh:pad+' updated',en:'Updated'}]}}));
 assert.deepEqual(writtenSchoolKeys,['reqdb:school:scale-01'],'untouched schools must not be rewritten on merge');
 assert.ok(oneRes.metrics.headBytes<1.8*1024*1024);

 // 3. Full replace of 55 schools + pruneMissingExcept also stays strictly < 1.8 MB per SQL param
 const repRes=ok(await h.api('/reqdb/import',{mode:'replace',data:{format:'fantasme-reqdb',version:3,taxonomy:tax,schools:allSchools,records:allRecords}}));
 assert.equal(repRes.counts.schools,55);
 assert.equal(repRes.counts.records,55*33);
 assert.ok(maxParamBytes<1.8*1024*1024,`max SQL bind param after replace (${maxParamBytes} B) exceeded 1.8 MB`);
 }finally{h.db.close();}
});

test('scalable import: lossless deadlines deduplication merges mj arrays before 100-item cap',async()=>{
 const h=await fixture();try{
 const tax=h.head().taxonomy;
 // 25 majors x 6 identical dates = 150 raw rows (>100 old limit), should compact losslessly into 6 rows
 const majors=Array.from({length:25},(_,i)=>'major_'+i);
 const rawDeadlines=[];
 for(const mj of majors){
  for(let d=1;d<=6;d++)rawDeadlines.push({lv:'UG',mj:[mj],d:`2026-10-0${d}`,k:['app','pre'],p:`轮次 ${d}`,pen:`Round ${d}`});
 }
 assert.equal(rawDeadlines.length,150);
 const res=ok(await h.api('/reqdb/import',{mode:'merge',data:{format:'fantasme-reqdb',version:3,taxonomy:tax,schools:[{id:'rcm',abbr:'RCM',country:'UK',zh:'皇家音乐学院',deadlines:rawDeadlines}],records:[]}}));
 const rcm=res.head.schools.find(s=>s.id==='rcm');
 assert.equal(rcm.deadlines.length,6,'150 redundant per-major deadlines must compact to 6');
 assert.equal(rcm.deadlines[0].mj.length,25,'all 25 majors must be preserved losslessly');
 assert.deepEqual(rcm.deadlines[0].mj,majors);

 // 101 genuinely distinct dates still fail validation with 400
 const distinct101=Array.from({length:101},(_,i)=>({lv:'UG',mj:['piano'],d:'2026-10-01',k:'app',p:'Distinct '+i}));
 assert.equal((await h.api('/reqdb/school/rcm',{deadlines:distinct101},'PATCH')).status,400);
 }finally{h.db.close();}
});

test('scalable import: two-phase safe replace (pruneMissingExcept + replaceSchoolRecords), R2 cleanup, CAS 409 and 1.85MB row guard',async()=>{
 const h=await fixture();try{
 const tax=h.head().taxonomy;
 // Upload a logo for ram so we verify orphan R2 cleanup on pruneMissingExcept
 const png=Uint8Array.from([137,80,78,71,13,10,26,10]);
 const up=ok(await h.call('/api/reqdb/school/ram/logo',{method:'POST',cookie:h.sup,rawBody:png,headers:{'Content-Type':'image/png','X-File-Name':'ram.png'}}));
 h.setRecords('rcm',[record('rcm-old-obsolete','rcm')]);

 // Batch 1: merge + replaceSchoolRecords for rcm (does NOT prune ram yet!)
 const b1=ok(await h.api('/reqdb/import',{mode:'merge',replaceSchoolRecords:true,data:{format:'fantasme-reqdb',version:3,taxonomy:tax,schools:[{id:'rcm',abbr:'RCM',country:'UK',zh:'皇家音乐学院'}],records:[record('rcm-fresh','rcm')]}}));
 assert.ok(b1.head.schools.some(s=>s.id==='ram'),'batch 1 must not delete ram prematurely');
 assert.deepEqual(JSON.parse(h.blob('rcm')).map(r=>r.id),['rcm-fresh'],'replaceSchoolRecords replaces rcm records');

 // Batch 2 (final): merge + pruneMissingExcept keeps only rcm & new-sch, prunes ram & cleans its R2 logo
 const b2=ok(await h.api('/reqdb/import',{mode:'merge',replaceSchoolRecords:true,pruneMissingExcept:['rcm','new-sch'],data:{format:'fantasme-reqdb',version:3,taxonomy:tax,schools:[{id:'new-sch',abbr:'NS',country:'UK',zh:'新校'}],records:[record('ns-rec','new-sch')]}}));
 assert.deepEqual(b2.head.schools.map(s=>s.id).sort(),['new-sch','rcm']);
 assert.equal(h.blob('ram'),undefined,'pruned school blob must be deleted');
 assert.ok(h.files.deleted.includes(up.logo.slice(16)),'pruned school orphan R2 logo must be cleaned');
 assert.ok(h.head()._deletedSchoolIds.includes('ram'),'pruned seed school recorded in _deletedSchoolIds');

 // pruneMissingExcept rejected with non-merge mode or invalid IDs
 assert.equal((await h.api('/reqdb/import',{mode:'replace',pruneMissingExcept:['rcm'],data:{format:'fantasme-reqdb',taxonomy:tax,schools:[{id:'rcm',abbr:'RCM',country:'UK',zh:'RCM'}],records:[]}})).status,400);
 assert.equal((await h.api('/reqdb/import',{mode:'merge',pruneMissingExcept:['bad id!'],data:{format:'fantasme-reqdb',taxonomy:tax,schools:[{id:'rcm',abbr:'RCM',country:'UK',zh:'RCM'}],records:[]}})).status,400);

 // 1.85 MB single-school row guard returns 413 cleanly
 const hugeRecs=Array.from({length:110},(_,i)=>({id:'huge-rec-'+i,school:'rcm',country:'UK',cat:'academic',level:'UG',majors:['piano'],zh:'A'.repeat(18500),en:''}));
 assert.equal((await h.api('/reqdb/import',{mode:'merge',data:{format:'fantasme-reqdb',version:3,taxonomy:tax,schools:[{id:'rcm',abbr:'RCM',country:'UK',zh:'RCM'}],records:hugeRecs}})).status,413);

 // Concurrent CAS conflict on import returns 409
 const prepare=h.db.prepare.bind(h.db);let hits=0,release;const gate=new Promise(r=>release=r);
 h.db.prepare=sql=>{const stmt=prepare(sql);if(sql==="SELECT value FROM meta WHERE key='reqdb:head'"){const first=stmt.first.bind(stmt);stmt.first=async(...a)=>{const row=await first(...a);if(++hits<=2){if(hits===2)release();await gate;}return row;};}return stmt;};
 const [r1,r2]=await Promise.all([
  h.api('/reqdb/import',{mode:'merge',data:{format:'fantasme-reqdb',version:3,taxonomy:tax,schools:[{id:'rcm',abbr:'RCM',country:'UK',zh:'RCM A'}],records:[]}}),
  h.api('/reqdb/import',{mode:'merge',data:{format:'fantasme-reqdb',version:3,taxonomy:tax,schools:[{id:'rcm',abbr:'RCM',country:'UK',zh:'RCM B'}],records:[]}})
 ]);
 assert.deepEqual([r1.status,r2.status].sort(),[200,409]);
 h.db.prepare=prepare;
 }finally{h.db.close();}
});

test('DIY /api/diy/ai/status and scoped fqaiDiyLoadIdx avoid full reqdb:school:% scans',async()=>{
 const h=await fixture();
 try{
  ok(await h.api('/reqdb/school/rcm/records',{id:'rcm-diy-status-test',cat:'academic',level:'UG',majors:['piano'],zh:'RCM test'}));
  ok(await h.api('/reqdb/school/ram/records',{id:'ram-diy-locked-test',cat:'academic',level:'UG',majors:['piano'],zh:'RAM locked'}));
  ok(await h.api('/diy/reqdb/unlock',{schoolId:'rcm'},'POST',h.diy));

  const queries=[];
  const origPrepare=h.db.prepare.bind(h.db);
  h.db.prepare=sql=>{queries.push(sql);return origPrepare(sql);};

  // 1. /api/diy/ai/status reads only reqdb:head (zero reqdb:school:% scans)
  const st=ok(await h.api('/diy/ai/status',undefined,'GET',h.diy));
  assert.equal(st.assistant,true);
  assert.equal(st.essay,true);
  assert.equal(st.data.schools,1,'only 1 unlocked school (rcm)');
  assert.ok(st.data.totalSchools>=2,'head reports total schools');
  assert.equal(queries.some(q=>q.includes("reqdb:school:%")),false,'/diy/ai/status must NEVER scan reqdb:school:%');

  // 2. /api/diy/ai/record/:id (fqaiDiyLoadIdx) only queries unlocked school keys via IN (...), never LIKE 'reqdb:school:%'
  queries.length=0;
  const rec=ok(await h.api('/diy/ai/record/rcm-diy-status-test',undefined,'GET',h.diy));
  assert.equal(rec.record.school,'RCM');
  assert.equal(rec.record.schoolId,'rcm');
  assert.equal(rec.record.country,'UK');
  assert.deepEqual(rec.record.majorIds,['piano']);
  assert.equal(rec.school.country,'UK');
  assert.equal(queries.some(q=>q.includes("reqdb:school:%")),false,'scoped DIY loadIdx must NEVER scan all reqdb:school:% rows');
  assert.ok(queries.some(q=>q.includes("WHERE key IN (")),'scoped DIY loadIdx loads only unlocked school keys');

  // 3. Locked school record still rejected with 403
  const locked=await h.api('/diy/ai/record/ram-diy-locked-test',undefined,'GET',h.diy);
  assert.equal(locked.status,403);
  h.db.prepare=origPrepare;
 }finally{h.db.close();}
});





