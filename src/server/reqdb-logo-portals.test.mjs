import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {createWorkerHarness,extractCookie} from '../../tests/regression/helpers.mjs';
const ctx=vm.createContext({URL});vm.runInContext(await readFile(new URL('./parts/40-database-helpers.js',import.meta.url),'utf8')+'\nglobalThis.api={fqValidateSchoolLogo,fqValidateLogoBg,fqValidatePortals,fqValidatePlatforms,fqNormalizeReqdb};',ctx);const v=ctx.api;
const png=Uint8Array.from([137,80,78,71,13,10,26,10,0,0,0,0]),jpeg=Uint8Array.from([255,216,255,224,0,0]),webp=new TextEncoder().encode('RIFFxxxxWEBPVP8 ');
const portal={id:'rcm-main',platform:'ucas_conservatoires',label:'主申请',url:'https://apply.example.test/rcm',code:'SECRET-CODE',note:'First apply'};
class Images{
 rows=new Map();deleted=[];
 async put(key,bytes,options){this.rows.set(key,{bytes:new Uint8Array(bytes),...options});}
 async get(key){const r=this.rows.get(key);return r?{key,size:r.bytes.length,httpMetadata:r.httpMetadata,customMetadata:r.customMetadata,body:new Response(r.bytes).body}:null;}
 async head(key){const r=await this.get(key);if(r)await r.body.cancel();return r;}
 async delete(key){this.deleted.push(key);this.rows.delete(key);}
}
async function fixture(){
 const images=new Images(),h=await createWorkerHarness({FILES:images});h.images=images;
 const setup=await h.call('/api/setup',{method:'POST',body:{setupKey:h.env.APPLY_SETUP_KEY,name:'Supervisor',username:'sup',password:'Supervisor2026',demo:false}});h.sup=extractCookie(setup.headers);
 h.put=(table,row,cookie=h.sup)=>h.call('/api/t/'+table+'/'+row.id,{cookie,method:'PUT',body:row});
 h.school=(method,body,id='rcm',cookie=h.sup)=>h.call('/api/reqdb/school/'+id,{method,body,cookie});
 h.upload=(bytes=png,cookie=h.sup,headers={},id='rcm')=>h.call('/api/reqdb/school/'+id+'/logo',{method:'POST',cookie,rawBody:bytes,headers:{'Content-Type':'image/png','X-File-Name':'school.png',...headers}});
 h.account=async(username,role,studentId)=>{const r=await h.call('/api/users',{cookie:h.sup,method:'POST',body:{username,name:username,role,studentId}});assert.equal(r.status,200,r.text);const cookie=extractCookie((await h.call('/api/login',{method:'POST',body:{username,password:r.data.password}})).headers);const changed=await h.call('/api/password',{cookie,method:'POST',body:{old:r.data.password,new:'ChangedPassword2026'}});assert.equal(changed.status,200,changed.text);return {cookie,id:r.data.user.id};};
 const registration=await h.call('/api/diy/register',{method:'POST',body:{phone:'13900000122',name:'Synthetic DIY',password:'DiyPassword2026',agree:true,autoLogin:true}});h.diy=extractCookie(registration.headers,'__Host-fq_diy');
 return h;
}
function ok(r){assert.equal(r.status,200,r.text);return r.data;}

test('#122 strict logo, background, portal and platform normalization',()=>{
 for(const value of ['https://evil.test/x.png','data:image/png,x','/school-logos/x.svg','/school-logos/../x.png','/school-logos/%2e%2e.png','/api/reqdb/logo/logos/rcm/not-uuid.png',null])assert.throws(()=>v.fqValidateSchoolLogo(value));
 assert.equal(v.fqValidateSchoolLogo('/school-logos/rcm.webp'),'/school-logos/rcm.webp');assert.equal(v.fqValidateSchoolLogo('/api/reqdb/logo/logos/rcm/12345678-1234-4234-8234-123456789012.png'),'/api/reqdb/logo/logos/rcm/12345678-1234-4234-8234-123456789012.png');
 for(const color of ['red','#1234','#1234567','url(x)',null])assert.throws(()=>v.fqValidateLogoBg(color));for(const color of ['','#abc','#ABCDEF'])assert.equal(v.fqValidateLogoBg(color),color);
 for(const patch of [{url:'javascript:x'},{url:'data:x'},{url:'file:///a'},{url:'https://'},{url:'https://a.test/'+ 'x'.repeat(500)},{levels:['BAD']},{role:'unknown'},{id:'../x'},{platform:'UPPER'},{label:''},{code:'x'.repeat(41)},{note:'x'.repeat(201)}])assert.throws(()=>v.fqValidatePortals([{...portal,...patch}]));
 assert.throws(()=>v.fqValidatePortals(Array.from({length:13},(_,i)=>({...portal,id:'p'+i}))));assert.throws(()=>v.fqValidatePortals([portal,portal]));
 const normalized=v.fqValidatePortals([{label:'x'.repeat(70),url:portal.url}]);assert.equal(normalized[0].label.length,60);assert.equal(normalized[0].platform,'school_portal');assert.equal(normalized[0].role,'primary');assert.equal(normalized[0].id,'p-0');
 const platforms=v.fqValidatePlatforms();assert.equal(platforms.length,10);assert.ok(platforms.some(p=>p.id==='common_app'));
 assert.throws(()=>v.fqValidatePlatforms([{id:'x',name:'x',kind:'other',url:'javascript:x'}]));
 const merged=v.fqValidatePlatforms([{id:'acceptd',name:'Custom',kind:'media',url:'https://custom.test'}]);assert.equal(merged.length,10);assert.equal(merged.find(p=>p.id==='acceptd').name,'Custom');
});

test('#122 static logos bypass D1; arbitrary paths do not use that bypass',async()=>{
 const h=await createWorkerHarness({APPLY_DB:{prepare(){throw Error('D1 unavailable');},batch(){throw Error('D1 unavailable');}},ASSETS:{fetch:async request=>new Response(request.method==='HEAD'?null:png,{headers:{'Content-Type':'image/png'}})}});
 for(const method of ['GET','HEAD']){const r=await h.call('/school-logos/rcm.png',{method});assert.equal(r.status,200);assert.equal(r.headers.get('Cache-Control'),'public, max-age=86400');if(method==='HEAD')assert.equal(r.text,'');}
 const original=console.error;console.error=()=>{};try{assert.equal((await h.call('/school-logos/x.svg')).status,500);}finally{console.error=original;h.db.close();}
});

test('#122 upload/read permission matrix, canonical types, security headers, replacement and orphan denial',async()=>{
 const h=await fixture();try{
 const advisor=await h.account('advisor','advisor');ok(await h.put('students',{id:'student-one',name:'Synthetic',advisorId:advisor.id}));const student=await h.account('student','student','student-one');
 for(const [cookie,status] of [['',401],[h.diy,401],[advisor.cookie,403],[student.cookie,403]])assert.equal((await h.upload(png,cookie)).status,status);
 assert.equal((await h.upload(png,h.sup,{'X-FQ':null})).status,403);assert.equal((await h.upload(png,h.sup,{Origin:'https://evil.test'})).status,403);assert.equal(h.images.rows.size,0);
 let logo=ok(await h.upload()).logo;assert.match(logo,/^\/api\/reqdb\/logo\/logos\/rcm\/[a-f0-9-]{36}\.png$/);
 assert.equal((await h.call(logo)).status,401);
 for(const cookie of [h.sup,h.diy,advisor.cookie,student.cookie])for(const method of ['GET','HEAD']){
  const r=await h.call(logo,{cookie,method});assert.equal(r.status,200,r.text);assert.equal(r.headers.get('Content-Type'),'image/png');assert.equal(r.headers.get('Content-Disposition'),'inline; filename="school-logo.png"');assert.equal(r.headers.get('Content-Security-Policy'),"default-src 'none'; sandbox");assert.equal(r.headers.get('X-Content-Type-Options'),'nosniff');assert.equal(r.headers.get('Cache-Control'),'private, max-age=3600');if(method==='HEAD')assert.equal(r.text,'');
 }
 const previous=logo;logo=ok(await h.upload(jpeg,h.sup,{'Content-Type':'image/jpeg','X-File-Name':'school.jpeg'})).logo;assert.match(logo,/\.jpg$/);assert.ok(h.images.deleted.includes(previous.slice(16)));assert.equal((await h.call(previous,{cookie:h.diy})).status,404);
 logo=ok(await h.upload(webp,h.sup,{'Content-Type':'image/webp','X-File-Name':'school.webp'})).logo;assert.equal((await h.call(logo,{cookie:h.diy})).headers.get('Content-Type'),'image/webp');
 const orphan='logos/rcm/12345678-1234-4234-8234-123456789012.png';await h.images.put(orphan,png,{});assert.equal((await h.call('/api/reqdb/logo/'+orphan,{cookie:h.diy})).status,404);
 ok(await h.call('/api/reqdb/school/rcm/logo',{cookie:h.sup,method:'DELETE'}));assert.equal((await h.call(logo,{cookie:h.diy})).status,404);assert.equal(h.images.rows.has(logo.slice(16)),false);
 assert.ok(h.db.raw.prepare("SELECT count(*) n FROM audit WHERE action='reqdb-logo-upload'").get().n>=3);
 }finally{h.db.close();}
});

test('#122 binary limits, SVG/PDF/HTML spoofing, metadata and stored-byte tampering',async()=>{
 const h=await fixture();try{
 for(const [bytes,headers] of [[png,{'Content-Type':'image/svg+xml','X-File-Name':'x.svg'}],[new TextEncoder().encode('<svg/>'),{}],[new TextEncoder().encode('<html>'),{}],[new TextEncoder().encode('%PDF-1.7'),{}],[new Uint8Array(),{}],[new Uint8Array(200*1024+1),{}],[png,{'Content-Length':String(200*1024+1)}],[png,{'X-File-Name':'%INVALID'}]])assert.ok([400,413,415].includes((await h.upload(bytes,h.sup,headers)).status));assert.equal(h.images.rows.size,0);
 const bytes=new Uint8Array(200*1024);bytes.set(png);const logo=ok(await h.upload(bytes)).logo,key=logo.slice(16),object=h.images.rows.get(key);assert.equal((await h.call(logo,{cookie:h.diy})).status,200);
 object.httpMetadata.contentType='text/html';assert.equal((await h.call(logo,{cookie:h.diy})).status,409);object.httpMetadata.contentType='image/png';object.bytes[20]=1;assert.equal((await h.call(logo,{cookie:h.diy})).status,409);
 }finally{h.db.close();}
});

test('#122 PATCH validates metadata, cannot forge R2 references; DIY strips locked URLs and returns unlocked school',async()=>{
 const h=await fixture();try{
 const patch={logo:'/school-logos/rcm.webp',logoBg:'#fff',web:'https://rcm.test',portals:[portal],system:'UCAS',china:'London',verified:'2026-12-13'};ok(await h.school('PATCH',patch));
 for(const body of [{logo:'/api/reqdb/logo/logos/rcm/12345678-1234-4234-8234-123456789012.png'},{web:'javascript:x'},{portals:[{...portal,url:'data:x'}]},{logoBg:'red'},{id:'another'}])assert.equal((await h.school('PATCH',body)).status,400);
 assert.equal((await h.school('PATCH',patch,'rcm',h.diy)).status,401);
 const locked=ok(await h.call('/api/diy/bootstrap',{cookie:h.diy})),school=locked.reqdb.schools.find(s=>s.id==='rcm');assert.equal(school.open,false);assert.equal(school.logo,patch.logo);assert.equal(school.portalCount,1);assert.deepEqual(school.portalPlatforms,['ucas_conservatoires']);assert.equal(school.portals,undefined);assert.equal(school.web,undefined);assert.equal(JSON.stringify(school).includes('SECRET-CODE'),false);assert.ok(locked.reqdb.taxonomy.platforms.some(p=>p.id==='acceptd'));
 assert.equal((await h.call('/api/diy/reqdb/school/rcm',{cookie:h.diy})).status,403);
 const unlock=ok(await h.call('/api/diy/reqdb/unlock',{cookie:h.diy,method:'POST',body:{schoolId:'rcm'}}));assert.equal(unlock.school.open,true);assert.equal(unlock.school.portals[0].code,'SECRET-CODE');assert.equal(unlock.school.web,patch.web);const again=ok(await h.call('/api/diy/reqdb/unlock',{cookie:h.diy,method:'POST',body:{schoolId:'rcm'}}));assert.equal(again.school.portals[0].url,portal.url);
 }finally{h.db.close();}
});

test('#122 formal student bootstrap includes only applied schools with logos, portals and platform fallback; both submission routes validate URLs',async()=>{
 const h=await fixture();try{
 const advisor=await h.account('advisor','advisor');ok(await h.put('students',{id:'student-one',name:'Synthetic',advisorId:advisor.id}));const student=await h.account('student','student','student-one');ok(await h.put('applications',{id:'app-one',studentId:'student-one',schoolId:'rcm'}));ok(await h.school('PATCH',{portals:[portal],logo:'/school-logos/rcm.png',web:'https://school.test',system:'UCAS'}));
 const legacyHead=JSON.parse(h.db.raw.prepare("SELECT value FROM meta WHERE key='reqdb:head'").get().value);legacyHead.taxonomy.platforms=null;h.db.raw.prepare("UPDATE meta SET value=? WHERE key='reqdb:head'").run(JSON.stringify(legacyHead));
 const diyFallback=ok(await h.call('/api/diy/bootstrap',{cookie:h.diy}));assert.equal(diyFallback.reqdb.taxonomy.platforms.length,10);
 const data=ok(await h.call('/api/bootstrap',{cookie:student.cookie}));assert.equal(data.reqdb.schools.length,1);assert.equal(data.reqdb.schools[0].portals[0].url,portal.url);assert.equal(data.reqdb.schools[0].web,'https://school.test');assert.equal(data.reqdb.schools[0].logo,'/school-logos/rcm.png');assert.equal(data.reqdb.taxonomy.platforms.length,10);
 for(const portalUrl of ['javascript:x','data:x','file:///x','https://','https://a.test/'+'x'.repeat(500)]){
  assert.equal((await h.put('submissions',{id:'bad-sub',studentId:'student-one',portalUrl})).status,400);
  assert.equal((await h.call('/api/diy/t/submissions/diy-sub',{cookie:h.diy,method:'PUT',body:{portalUrl}})).status,400);
 }
 assert.equal(ok(await h.put('submissions',{id:'good-sub',studentId:'student-one',portalUrl:portal.url})).record.portalUrl,portal.url);assert.equal(ok(await h.call('/api/diy/t/submissions/diy-sub',{cookie:h.diy,method:'PUT',body:{portalUrl:portal.url}})).record.portalUrl,portal.url);
 }finally{h.db.close();}
});

test('#122 full library and backup imports reject malicious metadata before replacing data; old imports gain defaults',async()=>{
 const h=await fixture();try{
 const library=ok(await h.call('/api/reqdb',{cookie:h.sup}));const snapshot=()=>JSON.stringify(h.db.raw.prepare("SELECT * FROM meta WHERE key LIKE 'reqdb:%' ORDER BY key").all());const before=snapshot();
 for(const change of [school=>school.logo='https://evil.test/logo.png',school=>school.logoBg='red',school=>school.portals=[{...portal,url:'javascript:x'}]]){
  const bad=structuredClone(library);change(bad.schools[0]);
  assert.equal((await h.call('/api/reqdb',{cookie:h.sup,method:'PUT',body:bad})).status,400);assert.equal(snapshot(),before);
  assert.equal((await h.call('/api/admin/import',{cookie:h.sup,method:'POST',body:{format:'fq-admissions',reqdb:bad}})).status,400);assert.equal(snapshot(),before);
 }
 const bad=structuredClone(library);bad.taxonomy.platforms=[{id:'bad',name:'bad',kind:'other',url:'javascript:x'}];assert.equal((await h.call('/api/admin/import',{cookie:h.sup,method:'POST',body:{format:'fq-admissions',reqdb:bad}})).status,400);assert.equal(snapshot(),before);
 delete library.taxonomy.platforms;for(const school of library.schools){delete school.logo;delete school.portals;delete school.logoBg;}ok(await h.call('/api/reqdb',{cookie:h.sup,method:'PUT',body:library}));const exported=ok(await h.call('/api/reqdb',{cookie:h.sup}));assert.equal(exported.taxonomy.platforms.length,10);assert.deepEqual(exported.schools[0].portals,[]);
 }finally{h.db.close();}
});

test('#122 cold start fills missing defaults while preserving manual empty/custom school fields',async()=>{
 const h=await fixture();try{
 const row=h.db.raw.prepare("SELECT value FROM meta WHERE key='reqdb:head'").get(),head=JSON.parse(row.value);delete head.taxonomy.platforms;const school=head.schools.find(s=>s.id==='rcm');school.logo='';school.portals=[portal];school.logoBg='#abc';const other=head.schools.find(s=>s.id==='ram');delete other.logo;delete other.logoBg;delete other.portals;h.db.raw.prepare("UPDATE meta SET value=? WHERE key='reqdb:head'").run(JSON.stringify(head));
 // A fresh adapter identity emulates a worker cold start against this same persisted DB.
 const proxy={prepare:h.db.prepare.bind(h.db),batch:h.db.batch.bind(h.db)};h.env.APPLY_DB=proxy;ok(await h.call('/api/setup-status'));
 const updated=JSON.parse(h.db.raw.prepare("SELECT value FROM meta WHERE key='reqdb:head'").get().value);assert.equal(updated.taxonomy.platforms.length,10);assert.deepEqual(updated.schools.find(s=>s.id==='rcm').portals,[portal]);assert.equal(updated.schools.find(s=>s.id==='rcm').logo,'');assert.equal(updated.schools.find(s=>s.id==='rcm').logoBg,'#abc');const ram=updated.schools.find(s=>s.id==='ram');
 for(const key of ['logo','logoBg','portals'])assert.equal(Object.hasOwn(ram,key),false,'Phase 1 must leave missing seed fields absent: '+key);
 // A future seed can backfill absent fields; explicit manual values still win.
 ctx.Ht=[];ctx.Ye={reqdb:{schools:[{id:'ram',logo:'/school-logos/ram.webp',logoBg:'#fff',portals:[portal]},{id:'rcm',logo:'/school-logos/rcm.webp',logoBg:'#000',portals:[]}]}};
 await ctx.Hn({DB:h.db});
 const phase2=JSON.parse(h.db.raw.prepare("SELECT value FROM meta WHERE key='reqdb:head'").get().value),filled=phase2.schools.find(s=>s.id==='ram'),manual=phase2.schools.find(s=>s.id==='rcm');
 assert.equal(filled.logo,'/school-logos/ram.webp');assert.equal(filled.logoBg,'#fff');assert.deepEqual(filled.portals,[portal]);assert.equal(manual.logo,'');assert.equal(manual.logoBg,'#abc');assert.deepEqual(manual.portals,[portal]);
 }finally{h.db.close();}
});

test('#122 head CAS rejects stale uploads without losing metadata or leaking orphan files',async()=>{
 const h=await fixture();try{
 const original=h.images.put.bind(h.images);let uploadedKey;
 h.images.put=async(key,...args)=>{uploadedKey=key;await original(key,...args);ok(await h.school('PATCH',{system:'Concurrent edit'}));};
 const response=await h.upload();assert.equal(response.status,409,response.text);assert.equal(h.images.rows.has(uploadedKey),false);
 const head=JSON.parse(h.db.raw.prepare("SELECT value FROM meta WHERE key='reqdb:head'").get().value);assert.equal(head.schools.find(s=>s.id==='rcm').system,'Concurrent edit');assert.equal(h.db.raw.prepare("SELECT count(*) n FROM audit WHERE action='reqdb-logo-upload'").get().n,0);
 h.images.put=original;const logo=ok(await h.upload()).logo;
 // A logo referenced by another school must not be deleted during replacement.
 const current=JSON.parse(h.db.raw.prepare("SELECT value FROM meta WHERE key='reqdb:head'").get().value);current.schools.find(s=>s.id==='ram').logo=logo;h.db.raw.prepare("UPDATE meta SET value=? WHERE key='reqdb:head'").run(JSON.stringify(current));
 ok(await h.school('PATCH',{logo:'/school-logos/rcm.png'}));assert.equal(h.images.rows.has(logo.slice(16)),true);assert.equal((await h.call(logo,{cookie:h.diy})).status,200);
 }finally{h.db.close();}
});

test('#122 failed audit rolls back head and cleans new image; missing storage and mustChange fail closed',async()=>{
 const h=await fixture();try{
 h.db.raw.exec("CREATE TRIGGER fail_logo_audit BEFORE INSERT ON audit WHEN NEW.action='reqdb-logo-upload' BEGIN SELECT RAISE(ABORT,'synthetic audit failure'); END");
 const original=console.error;console.error=()=>{};try{assert.equal((await h.upload()).status,500);}finally{console.error=original;}
 assert.equal(h.images.rows.size,0);const head=JSON.parse(h.db.raw.prepare("SELECT value FROM meta WHERE key='reqdb:head'").get().value);assert.ok(!head.schools.find(s=>s.id==='rcm').logo);h.db.raw.exec('DROP TRIGGER fail_logo_audit');
 h.env.FILES=undefined;assert.equal((await h.upload()).status,503);h.env.FILES=h.images;
 const writer=await h.account('writer','writer');assert.equal((await h.upload(png,writer.cookie)).status,403);assert.equal((await h.school('PATCH',{system:'x'},'rcm',writer.cookie)).status,403);assert.equal((await h.call('/api/reqdb/school/rcm/logo',{cookie:writer.cookie,method:'DELETE'})).status,403);
 h.db.raw.prepare("UPDATE users SET must_change=1 WHERE role='supervisor'").run();assert.equal((await h.upload()).status,403);assert.equal((await h.school('PATCH',{system:'x'})).status,403);
 }finally{h.db.close();}
});
