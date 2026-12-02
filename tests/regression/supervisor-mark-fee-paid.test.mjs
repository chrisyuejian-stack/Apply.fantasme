import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {LocalR2} from '../../scripts/local-r2.mjs';
import {createWorkerHarness,extractCookie} from './helpers.mjs';

async function fixture(){
 const dir=await mkdtemp(join(tmpdir(),'fq-fees-sup-confirm-')),files=new LocalR2(join(dir,'files')),h=await createWorkerHarness({FILES:files});
 const setup=await h.call('/api/setup',{method:'POST',body:{setupKey:h.env.APPLY_SETUP_KEY,name:'Supervisor',username:'sup',password:'Supervisor2026',demo:false}});
 const sup=extractCookie(setup.headers);
 async function account(username,role,studentId){
  const r=await h.call('/api/users',{method:'POST',cookie:sup,body:{username,name:username,role,studentId}});assert.equal(r.status,200,r.text);
  const c=extractCookie((await h.call('/api/login',{method:'POST',body:{username,password:r.data.password}})).headers);
  assert.equal((await h.call('/api/password',{method:'POST',cookie:c,body:{old:r.data.password,new:'ChangedPassword2026'}})).status,200);
  return {id:r.data.user.id,cookie:c};
 }
 const advisor=await account('advisor','advisor'),other=await account('other','advisor'),writer=await account('writer','writer');
 assert.equal((await h.call('/api/t/students/student-one',{method:'PUT',cookie:sup,body:{id:'student-one',name:'Student One',advisorId:advisor.id,writerIds:[writer.id]}})).status,200);
 const student=await account('student.one','student','student-one');
 const batch=h.db.batch.bind(h.db);let queue=Promise.resolve();
 h.db.batch=statements=>{const result=queue.then(()=>batch(statements));queue=result.catch(()=>{});return result;};
 return {...h,sup,advisor,other,writer,student,cleanup:async()=>{h.db.close();await rm(dir,{recursive:true,force:true});}};
}

test('supervisor can directly mark a sent fee bill as paid (confirmed) while advisor/others cannot',async()=>{
 const h=await fixture();
 try{
  const created=await h.call('/api/fees',{method:'POST',cookie:h.advisor.cookie,body:{studentId:'student-one',title:'Sent Bill',items:[{label:'App fee',amountFen:25000}]}});
  assert.equal(created.status,200,created.text);
  const id=created.data.record.id;

  // Draft cannot be confirmed even by supervisor.
  assert.equal((await h.call('/api/fees/'+id+'/confirm',{method:'POST',cookie:h.sup,body:{_base:created.data.record.updatedAt}})).status,409);

  const sent=await h.call('/api/fees/'+id+'/send',{method:'POST',cookie:h.advisor.cookie,body:{_base:created.data.record.updatedAt}});
  assert.equal(sent.status,200,sent.text);

  // Advisor, other advisor, writer, and student cannot confirm a sent bill directly.
  for(const cookie of [h.advisor.cookie,h.other.cookie,h.writer.cookie,h.student.cookie]){
   assert.equal((await h.call('/api/fees/'+id+'/confirm',{method:'POST',cookie,body:{_base:sent.data.record.updatedAt}})).status,403);
  }

  // Student sees QR before supervisor confirms.
  assert.equal((await h.call('/api/fees/collect',{cookie:h.student.cookie})).status,200);

  // Supervisor directly marks sent bill as paid -> confirmed.
  const confirmed=await h.call('/api/fees/'+id+'/confirm',{method:'POST',cookie:h.sup,body:{_base:sent.data.record.updatedAt}});
  assert.equal(confirmed.status,200,confirmed.text);
  const bill=confirmed.data.record;
  const supId=(await h.call('/api/bootstrap',{cookie:h.sup})).data.me.id;
  assert.equal(bill.status,'confirmed');
  assert.equal(bill.confirmedBy,supId);
  assert.ok(bill.confirmedAt);
  assert.equal(bill.claimedAt,null);
  assert.deepEqual(bill.history.map(x=>x.action),['create','send','confirm']);
  assert.equal(h.db.raw.prepare("SELECT COUNT(*) n FROM audit WHERE tbl='feeBills' AND rec_id=? AND action='fee-confirm'").get(id).n,1);

  // Student can still see confirmed bill status, cannot claim or access collect QR, and cannot re-confirm.
  const studentBoot=await h.call('/api/bootstrap',{cookie:h.student.cookie});
  assert.equal(studentBoot.data.data.feeBills[0].status,'confirmed');
  assert.equal((await h.call('/api/fees/collect',{cookie:h.student.cookie})).status,403);
  assert.equal((await h.call('/api/fees/'+id+'/claim',{method:'POST',cookie:h.student.cookie,body:{_base:bill.updatedAt}})).status,409);
  assert.equal((await h.call('/api/fees/'+id+'/confirm',{method:'POST',cookie:h.sup,body:{_base:bill.updatedAt}})).status,409);

  // Managing advisor can proceed with disburse after supervisor confirmed payment.
  const disbursed=await h.call('/api/fees/'+id+'/disburse',{method:'POST',cookie:h.advisor.cookie,body:{_base:bill.updatedAt}});
  assert.equal(disbursed.status,200,disbursed.text);
  assert.equal(disbursed.data.record.status,'disbursed');
 }finally{
  await h.cleanup();
 }
});

test('concurrent supervisor sent->confirmed and student claim or cancel resolves with one 200 and one 409',async()=>{
 const h=await fixture();
 try{
  const b1=await h.call('/api/fees',{method:'POST',cookie:h.sup,body:{studentId:'student-one',title:'Race 1',items:[{label:'Fee',amountFen:100}]}});
  const s1=await h.call('/api/fees/'+b1.data.record.id+'/send',{method:'POST',cookie:h.sup,body:{_base:b1.data.record.updatedAt}});
  const r1=await Promise.all([
   h.call('/api/fees/'+b1.data.record.id+'/confirm',{method:'POST',cookie:h.sup,body:{_base:s1.data.record.updatedAt}}),
   h.call('/api/fees/'+b1.data.record.id+'/claim',{method:'POST',cookie:h.student.cookie,body:{_base:s1.data.record.updatedAt}})
  ]);
  assert.deepEqual(r1.map(x=>x.status).sort(),[200,409]);

  const b2=await h.call('/api/fees',{method:'POST',cookie:h.sup,body:{studentId:'student-one',title:'Race 2',items:[{label:'Fee',amountFen:200}]}});
  const s2=await h.call('/api/fees/'+b2.data.record.id+'/send',{method:'POST',cookie:h.sup,body:{_base:b2.data.record.updatedAt}});
  const r2=await Promise.all([
   h.call('/api/fees/'+b2.data.record.id+'/confirm',{method:'POST',cookie:h.sup,body:{_base:s2.data.record.updatedAt}}),
   h.call('/api/fees/'+b2.data.record.id+'/cancel',{method:'POST',cookie:h.advisor.cookie,body:{_base:s2.data.record.updatedAt}})
  ]);
  assert.deepEqual(r2.map(x=>x.status).sort(),[200,409]);
 }finally{
  await h.cleanup();
 }
});

test('client UI shows 标记已付款 button on sent feeBills only for supervisor',async()=>{
 const src=await readFile(new URL('../../src/client/app/parts/36-payments.js',import.meta.url),'utf8');
 assert.match(src,/bill\.status==='sent'&&de\(\)\?fqFeeButton\(bill,'confirm','标记已付款',true\):''/);
 const built=await readFile(new URL('../../public/apply/app/app.js',import.meta.url),'utf8');
 assert.match(built,/bill\.status==='sent'&&de\(\)\?fqFeeButton\(bill,'confirm','标记已付款',true\):''/);
});
