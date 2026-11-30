import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,readFile,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createWorkerHarness,extractCookie} from './helpers.mjs';
let api;
async function internals(){
 if(api)return api;
 const directory=await mkdtemp(join(tmpdir(),'fq-review-'));
 try{const path=join(directory,'worker.mjs');await writeFile(path,(await readFile(new URL('../../dist/_worker.js',import.meta.url),'utf8'))+'\nexport {fqReviewSplit,fqReviewProgram};');api=await import(pathToFileURL(path).href);return api;}finally{await rm(directory,{recursive:true,force:true});}
}
async function fixture(extra={}){
 const h=await createWorkerHarness({AI_WEB:'off',...extra});
 const sup=extractCookie((await h.call('/api/setup',{method:'POST',body:{setupKey:h.env.APPLY_SETUP_KEY,name:'Supervisor',username:'sup',password:'Supervisor2026',demo:false}})).headers);
 async function account(username,role,studentId){
  const result=await h.call('/api/users',{method:'POST',cookie:sup,body:{username,name:username,role,studentId}});assert.equal(result.status,200,result.text);
  const cookie=extractCookie((await h.call('/api/login',{method:'POST',body:{username,password:result.data.password}})).headers);
  assert.equal((await h.call('/api/password',{method:'POST',cookie,body:{old:result.data.password,new:'ChangedPassword2026'}})).status,200);return {id:result.data.user.id,cookie};
 }
 const advisor=await account('advisor','advisor'),foreign=await account('foreign','advisor'),writer=await account('writer','writer'),otherWriter=await account('writer.other','writer');
 const put=(tbl,id,data)=>h.db.raw.prepare('INSERT OR REPLACE INTO records(tbl,id,student_id,data,updated_at) VALUES(?,?,?,?,?)').run(tbl,id,data.studentId|| (tbl==='students'?id:null),JSON.stringify({id,...data}),data.updatedAt||'2026-11-30T00:00:00.000Z');
 put('students','student-one',{name:'李晓明',englishName:'Li Xiaoming',advisorId:advisor.id,writerIds:[writer.id,otherWriter.id],profile:{phone:'13800001234',address:'PRIVATE_ADDRESS',passport:'E12345678'}});
 put('students','student-other',{name:'Foreign',advisorId:foreign.id,writerIds:[]});
 const student=await account('student','student','student-one');
 const old='Vibrato was difficult. Community concerts made me proud.\n\nMy musical career began with Li Xiaoming (13800001234) at PRIVATE_ADDRESS; alternate phone +86 138.0000.1234.\n\nPRIVATE_UNRELATED_TAIL '+ 'Unrelated repertoire discussion. '.repeat(50);
 const current=old.replace('Vibrato was difficult.','Vibrato became a source of confidence.');
 put('documents','doc-one',{studentId:'student-one',writerId:writer.id,status:'revising',currentVersionId:'version-current',title:'Synthetic essay',updatedAt:'2026-11-30T00:00:00.000Z'});
 put('documents','doc-other-writer',{studentId:'student-one',writerId:otherWriter.id,status:'revising',currentVersionId:null});
 put('versions','version-old',{documentId:'doc-one',studentId:'student-one',kind:'text',text:old,no:1});
 put('versions','version-current',{documentId:'doc-one',studentId:'student-one',kind:'text',text:current,no:2});
 put('reviews','review-old',{documentId:'doc-one',studentId:'student-one',versionId:'version-old',decision:'changes',stage:'advisor',comment:'Old opinion must not appear',createdAt:'2026-11-29T00:00:00.000Z'});
 put('reviews','review-current',{documentId:'doc-one',studentId:'student-one',versionId:'version-old',decision:'changes',stage:'supervisor',comment:'1. 修改 “Vibrato was difficult.” 的表达。\n2. 补充 community 演出经历；③ 说明 musical career 目标（李晓明 Li Xiaoming 13800001234）。',createdAt:'2026-11-30T00:00:00.000Z'});
 const get=(cookie=writer.cookie,id='doc-one')=>h.call('/api/documents/'+id+'/review-checks',{cookie});
 const mark=(list,lineHash,checked,cookie=writer.cookie)=>h.call('/api/documents/doc-one/review-checks',{method:'POST',cookie,body:{base:list.base,reviewId:list.reviewId,versionId:list.versionId,lineHash,checked}});
 const model=(list,extra={},cookie=writer.cookie)=>h.call('/api/ai/review-checks',{method:'POST',cookie,body:{docId:'doc-one',base:list.base,reviewId:list.reviewId,versionId:list.versionId,...extra}});
 const previousHook=globalThis.__fqaiModelHook;globalThis.__fqaiModelHook=async()=>{throw Error('Unexpected model call');};
 const row=(tbl,id)=>JSON.parse(h.db.raw.prepare('SELECT data FROM records WHERE tbl=? AND id=?').get(tbl,id).data);
 return {...h,sup,advisor,foreign,writer,otherWriter,student,put,row,get,mark,model,current,cleanup:()=>{globalThis.__fqaiModelHook=previousHook;h.db.close();}};
}
const configured={DEEPSEEK_API_KEY:'synthetic-offline-model-key',AI_DAILY_CHAT:'5',AI_DAILY_PRO:'5',AI_DAILY_GLOBAL:'10'};
function answer(items){return {choices:[{message:{content:JSON.stringify({items})}}],usage:{prompt_tokens:20,completion_tokens:10}};}

test('#101: split numbering/semicolons, bounded hashes, sentence changes/deletion and unchanged text',async()=>{
 const {fqReviewSplit,fqReviewProgram}=await internals();
 assert.deepEqual(fqReviewSplit('1. First\n2. Second；① 第三；（4）第四;五、第五').lines,['First','Second','第三','第四','第五']);
 assert.equal(fqReviewSplit('A'.repeat(200)+'B'.repeat(200)+'C').lines.length,3);assert.ok(fqReviewSplit('A'.repeat(401)).lines.every(x=>[...x].length<=200));
 const many=fqReviewSplit(Array.from({length:20},(_,n)=>`${n+1}. opinion ${n}`).join('\n'));assert.equal(many.lines.length,12);assert.equal(many.omitted,8);
 assert.deepEqual(fqReviewSplit('1. same;2. same').lines,['same']);assert.deepEqual(fqReviewSplit('成绩 3.5 不应拆开').lines,['成绩 3.5 不应拆开']);
 assert.equal(fqReviewProgram('修改 “Vibrato was difficult.”','Vibrato was difficult.','Vibrato became easier.'),'found');
 assert.equal(fqReviewProgram('删除 vibrato 段落','Vibrato was difficult. Other text.','Other text.'),'found');
 assert.equal(fqReviewProgram('修改 vibrato','Vibrato was difficult.','Vibrato was difficult.'),'missing');
 assert.equal(fqReviewProgram('补充 career','Vibrato was difficult.','Vibrato became easier.'),'missing');
});

test('#101: latest review, no-key operation, own-document writer permission and metadata isolation',async()=>{
 const h=await fixture();try{
  const result=await h.get();assert.equal(result.status,200,result.text);const list=result.data.checklist;
  assert.equal(list.reviewId,'review-current');assert.equal(list.lines.length,3);assert.deepEqual(list.lines.map(line=>line.program),['found','missing','missing']);
  assert.equal((await h.get(h.otherWriter.cookie)).status,403);assert.equal((await h.get(h.writer.cookie,'doc-other-writer')).status,403);
  for(const cookie of [h.foreign.cookie,h.student.cookie])assert.equal((await h.get(cookie)).status,403);
  const marked=await h.mark(list,list.lines[1].hash,true);assert.equal(marked.status,200,marked.text);assert.equal(marked.data.checklist.lines[1].manual,true);
  assert.equal((await h.mark(list,list.lines[2].hash,true)).status,409);
  const cleared=await h.mark(marked.data.checklist,list.lines[1].hash,false);assert.equal(cleared.status,200);assert.equal(cleared.data.checklist.lines[1].manual,false);
  assert.equal((await h.mark(cleared.data.checklist,'forged',true)).status,400);
  assert.equal((await h.model(cleared.data.checklist)).status,503);assert.equal(h.db.raw.prepare('SELECT COUNT(*) n FROM fq_ai_usage').get().n,0);
  const forged=await h.call('/api/t/documents/doc-one',{method:'PUT',cookie:h.advisor.cookie,body:{...h.row('documents','doc-one'),_base:cleared.data.checklist.base,reviewChecks:{forged:true},reviewCheckResults:{forged:true}}});
  assert.equal(forged.status,200,forged.text);assert.equal(h.row('documents','doc-one').reviewChecks.forged,undefined);assert.equal(h.row('documents','doc-one').reviewCheckResults,undefined);
  const boot=await h.call('/api/bootstrap',{cookie:h.student.cookie});const doc=boot.data.data.documents.find(row=>row.id==='doc-one');assert.equal(doc.reviewChecks,undefined);assert.equal(doc.reviewCheckResults,undefined);
  const foreignBoot=await h.call('/api/bootstrap',{cookie:h.otherWriter.cookie});assert.equal(foreignBoot.data.data.documents.find(row=>row.id==='doc-one').reviewChecks,undefined);
 }finally{h.cleanup();}
});

test('#101: file/upload versions retain manual checks but never run heuristics or the model; role config only gates AI',async()=>{
 const h=await fixture({...configured,AI_ESSAY_ROLES:'supervisor,advisor'});try{
  const list=(await h.get()).data.checklist;assert.equal((await h.model(list)).status,403);assert.equal((await h.mark(list,list.lines[0].hash,true)).status,200);
  for(const kind of ['file','upload']){
   const version=h.row('versions','version-current');h.put('versions','version-current',{...version,kind,text:undefined,link:'https://files.example/essay.docx'});
   const response=await h.get();assert.equal(response.status,200);const checklist=response.data.checklist;assert.equal(checklist.readable,false);assert.ok(checklist.lines.every(line=>line.program===null));assert.equal(checklist.lines[0].manual,true);
   const result=await h.mark(checklist,checklist.lines[1].hash,true);assert.equal(result.status,200);
  }
  assert.equal(h.db.raw.prepare('SELECT COUNT(*) n FROM fq_ai_usage').get().n,0);
 }finally{h.cleanup();}
 const allowed=await fixture(configured);try{
  const version=allowed.row('versions','version-current');allowed.put('versions','version-current',{...version,kind:'file'});
  assert.equal((await allowed.model((await allowed.get()).data.checklist)).status,409);
 }finally{allowed.cleanup();}
});

test('#101: minimal scrubbed model payload, chat/Pro/global quotas, quote verification and snapshot-bound results',async()=>{
 const h=await fixture(configured);try{
  let calls=0,payload;
  globalThis.__fqaiModelHook=async(cfg,body)=>{
   calls++;assert.equal(cfg.tier,'pro');assert.ok(body.messages.reduce((sum,m)=>sum+m.content.length,0)<=6000);
   payload=JSON.parse(body.messages[1].content);
   const wire=JSON.stringify(body);for(const secret of ['李晓明','Li Xiaoming','13800001234','138.','0000.','PRIVATE_ADDRESS','E12345678','PRIVATE_UNRELATED_TAIL'])assert.ok(!wire.includes(secret),secret);
   assert.equal(payload.items.length,2);assert.ok(!wire.includes('Vibrato was difficult.'));
   return answer(payload.items.map((item,index)=>({hash:item.hash,status:'handled',reason:'Reason about Li Xiaoming 13800001234',quote:index===0?'Community concerts made me proud.':'Invented quote not in essay'})));
  };
  const initial=(await h.get()).data.checklist,previousText=h.row('versions','version-current').text;
  const response=await h.model(initial,{mode:'pro',text:'FORGED CLIENT CONTENT',lines:['forged']});assert.equal(response.status,200,response.text);assert.equal(calls,1);
  const list=response.data.checklist;assert.equal(list.lines[1].model.status,'handled');assert.equal(list.lines[1].model.quote,'Community concerts made me proud.');assert.equal(list.lines[2].model.status,'uncertain');assert.equal(list.lines[2].model.quote,'');assert.ok(!list.lines[1].model.reason.includes('Li Xiaoming'));
  assert.equal(h.row('versions','version-current').text,previousText);
  const usage=Object.fromEntries(h.db.raw.prepare('SELECT kind,n FROM fq_ai_usage WHERE user_id=?').all(h.writer.id).map(row=>[row.kind,row.n]));assert.deepEqual(usage,{chat:1,pro:1});assert.equal(h.db.raw.prepare("SELECT n FROM fq_ai_usage WHERE user_id='__global__'").get().n,1);
  const logs=h.db.raw.prepare("SELECT question,detail FROM fq_ai_log WHERE kind='essay:review-checks'").all();assert.equal(logs.length,1);assert.match(logs[0].question,/^len=\d+ sha256=/);assert.ok(!JSON.stringify(logs).includes('Reason'));
  // New version invalidates all old model claims without destroying manual marks.
  const doc=h.row('documents','doc-one');h.put('versions','version-next',{...h.row('versions','version-current'),id:'version-next',no:3,text:'A new text.'});h.put('documents','doc-one',{...doc,currentVersionId:'version-next',updatedAt:new Date(Date.parse(doc.updatedAt)+1).toISOString()});
  assert.ok((await h.get()).data.checklist.lines.every(line=>!line.model));
 }finally{h.cleanup();}
});

test('#101: failure/malformed output refunds quota; logs cannot echo provider text',async()=>{
 const h=await fixture(configured);try{
  const list=(await h.get()).data.checklist;
  for(const error of ['throw','malformed']){
   globalThis.__fqaiModelHook=async()=>{if(error==='throw')throw Error('PRIVATE PROVIDER Li Xiaoming');return {choices:[{message:{content:'not JSON'}}]};};
   assert.equal((await h.model(list,{mode:'pro'})).status,502);
   assert.equal(h.db.raw.prepare('SELECT SUM(n) n FROM fq_ai_usage').get().n,0);
   assert.equal(h.row('documents','doc-one').reviewCheckResults,undefined);
  }
  assert.ok(!JSON.stringify(h.db.raw.prepare('SELECT * FROM fq_ai_log').all()).includes('Li Xiaoming'));
 }finally{h.cleanup();}
});

test('#101: denial, stale versions and all-manual zero-call do not consume quotas; mid-call edits are CAS rejected/refunded',async()=>{
 const h=await fixture(configured);try{
  let called=0;globalThis.__fqaiModelHook=async()=>{called++;throw Error('must not run');};
  const list=(await h.get()).data.checklist;
  for(const cookie of [h.otherWriter.cookie,h.foreign.cookie,h.student.cookie])assert.equal((await h.model(list,{},cookie)).status,403);
  assert.equal((await h.model({...list,base:'stale'})).status,409);
  const origin=await h.call('/api/ai/review-checks',{method:'POST',cookie:h.writer.cookie,headers:{Origin:'https://evil.example'},body:{docId:'doc-one'}});assert.equal(origin.status,403);
  let current=list;for(const line of list.lines)current=(await h.mark(current,line.hash,true)).data.checklist;
  assert.equal((await h.model(current)).data.checked,0);assert.equal(called,0);
  current=(await h.mark(current,list.lines[1].hash,false)).data.checklist;
  globalThis.__fqaiModelHook=async(cfg,body)=>{
   assert.equal(JSON.parse(body.messages[1].content).items.length,1);
   const document=h.row('documents','doc-one');h.put('documents','doc-one',{...document,title:'Changed during call',updatedAt:new Date(Date.parse(document.updatedAt)+1).toISOString()});
   return answer(JSON.parse(body.messages[1].content).items.map(item=>({hash:item.hash,status:'handled',reason:'ok',quote:'Community concerts made me proud.'})));
  };
  assert.equal((await h.model(current)).status,409);assert.equal(h.db.raw.prepare('SELECT SUM(n) n FROM fq_ai_usage').get().n,0);assert.equal(h.row('documents','doc-one').reviewCheckResults,undefined);
 }finally{h.cleanup();}
});

test('#101: worst-case outbound budget and quota rejection never send unbounded text',async()=>{
 const h=await fixture({...configured,AI_DAILY_CHAT:'1'});try{
  const text=Array.from({length:12},(_,index)=>'Career paragraph '+index+' '+('musical aspiration '.repeat(60))+'.').join('\n');
  for(const id of ['version-old','version-current'])h.put('versions',id,{...h.row('versions',id),text});
  h.put('reviews','review-current',{...h.row('reviews','review-current'),comment:Array.from({length:12},(_,index)=>`${index+1}. Explain career ${index} `+'"\\'.repeat(80)).join('\n')});
  let calls=0;globalThis.__fqaiModelHook=async(cfg,body)=>{
   calls++;assert.ok(body.messages.reduce((sum,message)=>sum+message.content.length,0)<=6000);
   const payload=JSON.parse(body.messages[1].content);assert.equal(payload.items.length,12);
   return answer(payload.items.map(item=>({hash:item.hash,status:'unhandled',reason:'not enough evidence',quote:item.passages[0]?.slice(0,30)||''})));
  };
  let list=(await h.get()).data.checklist;
  assert.equal((await h.model(list)).status,200);list=(await h.get()).data.checklist;
  assert.equal((await h.model(list)).status,429);assert.equal(calls,1);
  assert.equal(h.db.raw.prepare("SELECT n FROM fq_ai_usage WHERE user_id=? AND kind='chat'").get(h.writer.id).n,1);
 }finally{h.cleanup();}
});

test('#101: model result cannot survive a concurrently replaced version or changed student scope',async()=>{
 for(const change of ['version','scope','review']){
  const h=await fixture(configured);try{
   const list=(await h.get(h.advisor.cookie)).data.checklist;
   globalThis.__fqaiModelHook=async(cfg,body)=>{
    if(change==='version')h.put('versions','version-current',{...h.row('versions','version-current'),text:'Replaced version text.'});
    else if(change==='review')h.put('reviews','review-newest',{...h.row('reviews','review-current'),id:'review-newest',comment:'A new return opinion',createdAt:'2026-12-01T00:00:00.000Z'});
    else h.put('students','student-one',{...h.row('students','student-one'),advisorId:h.foreign.id});
    return answer(JSON.parse(body.messages[1].content).items.map(item=>({hash:item.hash,status:'handled',reason:'ok',quote:'Community concerts made me proud.'})));
   };
   assert.equal((await h.model(list,{},h.advisor.cookie)).status,409);assert.equal(h.row('documents','doc-one').reviewCheckResults,undefined);
   assert.equal(h.db.raw.prepare('SELECT SUM(n) n FROM fq_ai_usage').get().n,0);
  }finally{h.cleanup();}
 }
});
