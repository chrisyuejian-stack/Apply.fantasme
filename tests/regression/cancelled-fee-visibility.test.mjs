import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {LocalR2} from '../../scripts/local-r2.mjs';
import {createWorkerHarness,extractCookie} from './helpers.mjs';

test('cancelled sent fee bill is hidden from student (bootstrap, claim, files, collect) while staff still sees it',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'fq-fees-cancel-')),files=new LocalR2(join(dir,'files')),h=await createWorkerHarness({FILES:files});
 try{
  const setup=await h.call('/api/setup',{method:'POST',body:{setupKey:h.env.APPLY_SETUP_KEY,name:'Supervisor',username:'sup',password:'Supervisor2026',demo:false}});
  const sup=extractCookie(setup.headers);
  async function account(username,role,studentId){
   const r=await h.call('/api/users',{method:'POST',cookie:sup,body:{username,name:username,role,studentId}});assert.equal(r.status,200,r.text);
   const c=extractCookie((await h.call('/api/login',{method:'POST',body:{username,password:r.data.password}})).headers);
   assert.equal((await h.call('/api/password',{method:'POST',cookie:c,body:{old:r.data.password,new:'ChangedPassword2026'}})).status,200);
   return {id:r.data.user.id,cookie:c};
  }
  const advisor=await account('advisor','advisor');
  assert.equal((await h.call('/api/t/students/student-one',{method:'PUT',cookie:sup,body:{id:'student-one',name:'Student One',advisorId:advisor.id,writerIds:[]}})).status,200);
  const student=await account('student.one','student','student-one');

  const created=await h.call('/api/fees',{method:'POST',cookie:advisor.cookie,body:{studentId:'student-one',title:'Application Fee',items:[{label:'Fee',amountFen:50000}]}});
  assert.equal(created.status,200,created.text);
  const id=created.data.record.id;

  const up=await h.call('/api/files?'+new URLSearchParams({billId:id,purpose:'attachment'}),{
   method:'POST',cookie:advisor.cookie,rawBody:Buffer.from([137,80,78,71,13,10,26,10]),headers:{'Content-Type':'image/png','X-File-Name':'notice.png'}
  });
  assert.equal(up.status,200,up.text);
  const key=up.data.upload.key;

  const patched=await h.call('/api/fees/'+id,{method:'PATCH',cookie:advisor.cookie,body:{_base:created.data.record.updatedAt,attachments:[{key,note:'Tuition portal'}]}});
  assert.equal(patched.status,200,patched.text);
  assert.equal((await h.call('/api/fees/'+id+'/send',{method:'POST',cookie:advisor.cookie,body:{_base:patched.data.record.updatedAt}})).status,200);

  // Before cancellation: student sees the sent bill, collect QR, and attachment file.
  let studentBoot=await h.call('/api/bootstrap',{cookie:student.cookie});
  assert.equal(studentBoot.data.data.feeBills.length,1);
  assert.equal(studentBoot.data.data.feeBills[0].status,'sent');
  assert.equal((await h.call('/api/fees/collect',{cookie:student.cookie})).status,200);
  assert.equal((await h.call('/api/files/'+encodeURIComponent(key),{cookie:student.cookie})).status,200);

  // Advisor cancels the sent bill.
  const sentRow=JSON.parse(h.db.raw.prepare("SELECT data FROM records WHERE tbl='feeBills' AND id=?").get(id).data);
  assert.ok(sentRow.sentAt);
  const cancelled=await h.call('/api/fees/'+id+'/cancel',{method:'POST',cookie:advisor.cookie,body:{_base:sentRow.updatedAt}});
  assert.equal(cancelled.status,200,cancelled.text);
  assert.equal(cancelled.data.record.status,'cancelled');
  assert.ok(cancelled.data.record.sentAt);

  // Student must NOT see the cancelled bill anywhere, nor download its files / claim it / view collect QR.
  studentBoot=await h.call('/api/bootstrap',{cookie:student.cookie});
  assert.equal(studentBoot.data.data.feeBills.length,0);
  assert.equal((await h.call('/api/fees/collect',{cookie:student.cookie})).status,403);
  assert.equal((await h.call('/api/files/'+encodeURIComponent(key),{cookie:student.cookie})).status,403);
  assert.equal((await h.call('/api/fees/'+id+'/claim',{method:'POST',cookie:student.cookie,body:{}})).status,403);

  // Staff (supervisor & managing advisor) keep full visibility of cancelled bill and its attachment.
  for(const cookie of [sup,advisor.cookie]){
   const boot=await h.call('/api/bootstrap',{cookie});
   const found=boot.data.data.feeBills.find(x=>x.id===id);
   assert.ok(found);assert.equal(found.status,'cancelled');
   assert.equal((await h.call('/api/files/'+encodeURIComponent(key),{cookie})).status,200);
  }
 }finally{
  h.db.close();
  await rm(dir,{recursive:true,force:true});
 }
});

test('client student payments view defensively filters cancelled and draft feeBills',async()=>{
 const src=await readFile(new URL('../../src/client/app/parts/36-payments.js',import.meta.url),'utf8');
 assert.match(src,/fqFeeStudent\(\)\)\{const visible=rows\.filter\(bill=>!\['draft','cancelled'\]\.includes\(bill\.status\)\)/);
 const built=await readFile(new URL('../../public/apply/app/app.js',import.meta.url),'utf8');
 assert.match(built,/!\['draft','cancelled'\]\.includes\(bill\.status\)/);
});
