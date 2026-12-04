// Review checklists are document metadata, independent of AI configuration.
function fqReviewSplit(comment) {
  const parts=String(comment||'').slice(0,4000)
    .replace(/(?:^|(?<=[\s\u4e00-\u9fff;；]))(?:\d{1,2}[.、)）](?!\d)|[（(]\d{1,2}[)）]|[①-⑳]|[一二三四五六七八九十]+、)/gu,'\n')
    .split(/[\r\n;；]+/u).map(line=>line.replace(/^\s*[-*•]\s*/u,'').trim()).filter(Boolean);
  const chunks=[];
  for(const part of parts){const chars=Array.from(part);for(let at=0;at<chars.length;at+=200)chunks.push(chars.slice(at,at+200).join(''));}
  const distinct=[...new Set(chunks)];return {lines:distinct.slice(0,12),omitted:Math.max(0,distinct.length-12)};
}
const fqReviewNormal=text=>String(text||'').normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
function fqReviewKeywords(line) {
  const text=fqReviewNormal(line).replace(/请|修改|增加|补充|删去|删除|文书|内容|表达|这段|句子|建议|需要|一下|具体|说明/g,' ');
  const stop=new Set(['the','and','for','with','please','change','remove','delete','add','sentence','paragraph','more','this','that','your']);
  const words=(text.match(/[a-z][a-z'-]{2,}/g)||[]).filter(word=>!stop.has(word));
  for(const run of text.match(/[\u3400-\u9fff]{2,}/gu)||[]){if(run.length<=8)words.push(run);for(let i=0;i<run.length-1;i++)words.push(run.slice(i,i+2));}
  return [...new Set(words)].slice(0,80);
}
function fqReviewUnits(text) {
  return String(text||'').slice(0,100000).split(/(?<=[。！？.!?])\s*|\n+/u).map(text=>text.trim()).filter(Boolean);
}
function fqReviewMatch(text,line) {
  const normalized=fqReviewNormal(text),keywords=fqReviewKeywords(line);
  const quotes=[...String(line).matchAll(/[“「『"]([^”」』"]{2,200})[”」』"]/gu)].map(match=>fqReviewNormal(match[1]));
  const exact=quotes.some(quote=>normalized.includes(quote));
  const found=keywords.filter(word=>normalized.includes(word));
  return exact?100:found.reduce((score,word)=>score+(word.length>2?2:1),0);
}
function fqReviewProgram(line,previous,current) {
  const counts=new Map();for(const sentence of fqReviewUnits(current)){const key=fqReviewNormal(sentence);counts.set(key,(counts.get(key)||0)+1);}
  let changed=false;
  for(const sentence of fqReviewUnits(previous)){
    const key=fqReviewNormal(sentence),remaining=counts.get(key)||0;
    if(remaining)counts.set(key,remaining-1);
    else if(fqReviewMatch(sentence,line)>=2)changed=true;
  }
  return changed?'found':'missing';
}
async function fqReviewHash(text) {
  const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes),value=>value.toString(16).padStart(2,'0')).join('').slice(0,32);
}
async function fqReviewSnapshot(env,user,id) {
  if(!['supervisor','advisor','writer'].includes(user.role))throw new I(403,'只有负责文书的老师、顾问或主管可核对退回意见');
  const documentRow=await env.DB.prepare("SELECT data FROM records WHERE tbl='documents' AND id=?").bind(id).first();
  if(!documentRow)throw new I(404,'文书不存在');
  const doc=JSON.parse(documentRow.data),context=await de(env,user);
  if(!(user.role==='supervisor'||(user.role==='advisor'&&De(context,doc.studentId))||(user.role==='writer'&&doc.writerId===user.id)))throw new I(403,'没有这份文书的核对权限');
  const studentRow=await env.DB.prepare("SELECT data FROM records WHERE tbl='students' AND id=?").bind(doc.studentId).first();
  if(!studentRow)throw new I(404,'学生不存在');
  if(doc.archived||doc.status!=='revising')throw new I(409,'仅修改中的未归档文书可核对退回意见');
  const reviewRow=await env.DB.prepare("SELECT id,data FROM records WHERE tbl='reviews' AND json_extract(data,'$.documentId')=? AND json_extract(data,'$.decision')='changes' AND json_extract(data,'$.stage') IN ('advisor','supervisor') ORDER BY json_extract(data,'$.createdAt') DESC,id DESC LIMIT 1").bind(id).first();
  const review=reviewRow?JSON.parse(reviewRow.data):null;
  const readVersion=async key=>key?await env.DB.prepare("SELECT id,data FROM records WHERE tbl='versions' AND id=?").bind(key).first():null;
  const currentRow=await readVersion(doc.currentVersionId),previousRow=await readVersion(review?.versionId);
  const current=currentRow?JSON.parse(currentRow.data):null,previous=previousRow?JSON.parse(previousRow.data):null;
  if((current&&current.documentId!==id)||(previous&&previous.documentId!==id))throw new I(409,'文书版本关联异常');
  const currentText=current?.kind==='text'?String(current.text||'').slice(0,100000):null;
  const previousText=previous?.kind==='text'?String(previous.text||'').slice(0,100000):null;
  const textHash=await fqReviewHash(currentText??''),split=fqReviewSplit(review?.comment);
  const stored=doc.reviewCheckResults;
  const saved=stored?.reviewId===review?.id&&stored?.versionId===doc.currentVersionId&&stored?.textHash===textHash?stored.lines:{};
  const manual=review&&Object.hasOwn(doc.reviewChecks||{},review.id)?doc.reviewChecks[review.id]:{};
  const lines=[];
  for(const text of split.lines){const hash=await fqReviewHash(text);lines.push({hash,text,manual:manual?.[hash]===true,program:currentText===null?null:fqReviewProgram(text,previousText||'',currentText),model:Object.hasOwn(saved||{},hash)?saved[hash]:null});}
  return {doc,review,student:JSON.parse(studentRow.data),documentRow,studentRow,reviewRow,currentRow,previousRow,currentText,previousText,textHash,
    checklist:{documentId:id,base:doc.updatedAt||null,reviewId:review?.id||null,versionId:doc.currentVersionId||null,textHash,readable:currentText!==null,comparisonAvailable:previousText!==null,omitted:split.omitted,lines}};
}
function fqReviewBase(snapshot,body) {
  if(!body||typeof body!=='object'||Array.isArray(body))throw new I(400,'请求格式无效');
  if(body.base!==snapshot.checklist.base||body.reviewId!==snapshot.review?.id||body.versionId!==snapshot.doc.currentVersionId)throw new I(409,'文书或退回意见已更新，请刷新清单后重试');
}
async function fqReviewPersist(env,snapshot,next,user,action) {
  const doc=snapshot.doc;
  next.updatedAt=new Date(Math.max(Date.now(),(Date.parse(doc.updatedAt)||0)+1)).toISOString();
  let sql="UPDATE records SET data=?,updated_at=? WHERE tbl='documents' AND id=? AND data=? AND EXISTS(SELECT 1 FROM records WHERE tbl='students' AND id=? AND data=?)";
  const values=[JSON.stringify(next),next.updatedAt,doc.id,snapshot.documentRow.data,doc.studentId,snapshot.studentRow.data];
  for(const [tbl,row] of [['reviews',snapshot.reviewRow],['versions',snapshot.currentRow],['versions',snapshot.previousRow]])if(row){sql+=' AND EXISTS(SELECT 1 FROM records WHERE tbl=? AND id=? AND data=?)';values.push(tbl,row.id,row.data);}
  sql+=" AND (SELECT id FROM records WHERE tbl='reviews' AND json_extract(data,'$.documentId')=? AND json_extract(data,'$.decision')='changes' AND json_extract(data,'$.stage') IN ('advisor','supervisor') ORDER BY json_extract(data,'$.createdAt') DESC,id DESC LIMIT 1)=?";
  values.push(doc.id,snapshot.review.id);
  if(!(await env.DB.prepare(sql).bind(...values).run()).meta.changes)throw new I(409,'文书、版本或负责人已变化，请刷新后重试');
  await N(env,user.id,action,'documents',doc.id);
  return next;
}
async function fqReviewChecks(request,env,user,id) {
  const snapshot=await fqReviewSnapshot(env,user,id);
  if(request.method==='GET')return D({checklist:snapshot.checklist});
  if(request.method!=='POST')throw new I(405,'不支持的操作');
  const body=await X(request);fqReviewBase(snapshot,body);
  if(typeof body.checked!=='boolean'||!snapshot.checklist.lines.some(line=>line.hash===body.lineHash))throw new I(400,'清单条目无效');
  const previous=Object.hasOwn(snapshot.doc.reviewChecks||{},snapshot.review.id)?snapshot.doc.reviewChecks[snapshot.review.id]:{};
  const checks={...(snapshot.doc.reviewChecks||{}),[snapshot.review.id]:{...previous,[body.lineHash]:body.checked}};
  const document=await fqReviewPersist(env,snapshot,{...snapshot.doc,reviewChecks:checks},user,'document-review-check');
  return D({document,checklist:(await fqReviewSnapshot(env,user,id)).checklist});
}
